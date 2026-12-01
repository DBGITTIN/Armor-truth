(function (root) {
  var AOT = root.AOT = root.AOT || {};

  function mount(container, spec) {
    var el = AOT.dom.el;
    var rules = AOT.rules;
    var rng = spec.rng || Math.random;
    var rounds = spec.rounds || [];
    var index = 0;
    var correct = 0;
    var total = 0;
    var xp = 0;
    var orderCache = {};
    var finished = false;

    function choiceOrder(item, key) {
      if (orderCache[key]) return orderCache[key];
      var source = item.type === "comeback" ? item.options : item.choices;
      var list = source.map(function (entry, i) {
        return { index: i, text: item.type === "comeback" ? entry.text : entry, quality: entry.quality };
      });
      if (item.type !== "truefalse") list = rules.shuffle(list, rng);
      orderCache[key] = list;
      return list;
    }

    function armorMap() {
      if (!spec.save) return {};
      return rules.earnedMap(spec.save, spec.mapping);
    }

    function showConcept(item) {
      if (!spec.save) return false;
      if ((spec.save.stats.knowledge || 1) >= 5) return true;
      var earned = armorMap();
      var helmet = (spec.mapping.armor || []).find(function (piece) { return piece.id === "helmet"; });
      if (earned.helmet && helmet && helmet.bonus && helmet.bonus.parts && helmet.bonus.parts.indexOf(item.part) !== -1) return true;
      return false;
    }

    function render() {
      container.replaceChildren();
      container.append(el("button", { class: "btn ghost", type: "button", text: "Leave this watch", onClick: spec.onLeave }));
      if (!rounds.length) {
        container.append(emptyVerse());
        return;
      }
      if (index >= rounds.length) {
        container.append(summary());
        return;
      }
      var round = rounds[index];
      if (round.kind === "board") container.append(matchBoard(round.items));
      else container.append(card(round.item));
    }

    function emptyVerse() {
      var el = AOT.dom.el;
      var pending = (spec.content.items || []).filter(function (item) { return item.type === "verse"; });
      return el("section", { class: "stack" }, [
        el("p", { class: "kicker", text: "Verse completion" }),
        el("div", { class: "pending-banner", text: pending.length + " passages are reserved for the canonical library. No KJV wording is stored in this game, so the fill-in-the-blank drill stays closed until a library file supplies it." }),
        el("ul", {}, pending.map(function (item) {
          return el("li", { text: item.ref + " · " + item.sourceConcept + (item.provisionalRef ? " · provisional reference" : "") });
        })),
        el("button", { class: "btn", type: "button", text: "Back", onClick: spec.onLeave })
      ]);
    }

    function frame(title, body, extra) {
      var el = AOT.dom.el;
      return el("section", { class: "stack" }, [
        el("div", {}, [
          el("p", { class: "kicker", text: (spec.eyebrow || "Challenge") + " · " + (index + 1) + " of " + rounds.length }),
          el("h2", { text: title, tabindex: "-1" })
        ])
      ].concat(extra || []).concat(body));
    }

    function card(item) {
      var el = AOT.dom.el;
      var hidden = {};
      var usedSword = false;
      var usedWisdom = false;
      var usedShield = false;
      var answered = false;
      var rootNode = el("div", { class: "stack" });

      function paint() {
        rootNode.replaceChildren();
        var bits = [];
        if (item.draft) bits.push(el("div", { class: "draft-banner", text: "DRAFT — wording not from the canonical library. The engine is ready; the words are waiting on review." }));
        if (showConcept(item)) bits.push(el("p", { class: "panel", text: "Source concept: " + item.sourceConcept }));
        if (item.type === "comeback") bits.push(comebackBody());
        else if (item.type === "logic") bits.push(logicBody());
        else if (item.type === "design") bits.push(designBody());
        else if (item.type === "verse") bits.push(verseBody());
        else bits.push(quizBody());
        bits.forEach(function (bit) { rootNode.append(bit); });
      }

      function tools() {
        var buttons = [];
        var earned = armorMap();
        if (spec.save && earned.sword && !usedSword && item.type !== "verse" && item.type !== "comeback") {
          buttons.push(el("button", { class: "btn secondary", type: "button", text: "Word Strike", onClick: function () {
            usedSword = true;
            hideWrong(2);
            paint();
          } }));
        }
        if (spec.save && (spec.save.stats.wisdom || 1) >= 5 && !usedWisdom && item.choices) {
          buttons.push(el("button", { class: "btn secondary", type: "button", text: "Weigh one option", onClick: function () {
            usedWisdom = true;
            hideWrong(1);
            paint();
          } }));
        }
        if (spec.save && spec.save.hints > 0 && !answered) {
          buttons.push(el("button", { class: "btn secondary", type: "button", text: "Spend a counsel note", onClick: function () {
            spec.save.hints -= 1;
            hideWrong(1);
            var note = el("p", { class: "panel", text: "Counsel: " + item.sourceConcept });
            rootNode.prepend(note);
            if (spec.onPersist) spec.onPersist();
          } }));
        }
        return buttons.length ? el("div", { class: "row" }, buttons) : null;
      }

      function hideWrong(count) {
        var order = choiceOrder(item, item.id);
        var wrong = order.filter(function (entry) { return entry.index !== item.answerIndex && !hidden[entry.index]; });
        rules.shuffle(wrong, rng).slice(0, count).forEach(function (entry) { hidden[entry.index] = true; });
      }

      function grade(picked) {
        if (answered) return;
        answered = true;
        var grading = rules.gradeItem(item, picked);
        total += 1;
        if (grading.correct) correct += 1;
        var result = spec.onGrade ? spec.onGrade(item, grading) : { xp: 0 };
        xp += result && result.xp ? result.xp : 0;
        paint();
        showFeedback(grading, result, picked);
      }

      function showFeedback(grading, result, picked) {
        var good = grading.correct || grading.ratio > 0;
        var title = grading.correct ? "Sound." : (grading.ratio > 0 ? "Partly there." : "Not that one.");
        var box = el("div", { class: "feedback " + (grading.correct ? "is-good" : "is-bad"), role: "status" }, [
          el("strong", { text: title }),
          el("p", { text: item.explanation || "" })
        ]);
        if (result && result.clamped) box.append(el("p", { text: "XP is held at the tier gate. Pass the trial to keep earning." }));
        else if (result && result.xp) box.append(el("p", { text: "+" + result.xp + " XP" }));
        if (result && result.armorEarned && result.armorEarned.length) {
          box.append(el("p", { text: "Armor equipped: " + result.armorEarned.join(", ") + "." }));
        }
        var earned = armorMap();
        var shield = (spec.mapping.armor || []).find(function (piece) { return piece.id === "shield"; });
        if (!grading.correct && !usedShield && earned.shield && shield && shield.bonus && shield.bonus.parts && shield.bonus.parts.indexOf(item.part) !== -1) {
          box.append(el("button", { class: "btn", type: "button", text: "Raise the shield and answer once more", onClick: function () {
            usedShield = true;
            answered = false;
            box.remove();
            paint();
          } }));
        }
        box.append(el("button", { class: "btn", type: "button", id: "continue", text: index + 1 === rounds.length ? "See the results" : "Continue", onClick: function () {
          index += 1;
          render();
        } }));
        rootNode.append(box);
        AOT.dom.announce(title + " " + (item.explanation || ""));
        var next = box.querySelector("#continue");
        if (next) next.focus();
      }

      function quizBody() {
        var order = choiceOrder(item, item.id).filter(function (entry) { return !hidden[entry.index]; });
        return el("div", { class: "parchment stack" }, [
          el("h2", { text: item.prompt }),
          tools(),
          el("div", { class: "stack", role: "group", "aria-label": "Answers" }, order.map(function (entry, visibleIndex) {
            return el("button", {
              class: "choice",
              type: "button",
              disabled: answered ? "disabled" : null,
              onClick: function () { grade(entry.index); }
            }, [el("kbd", { text: String(visibleIndex + 1) }), entry.text]);
          }))
        ]);
      }

      function logicBody() {
        var block = quizBody();
        block.classList.add("logic-card");
        block.prepend(el("p", { class: "kicker", text: item.subtype === "turnaround" ? "Turn it around" : "Claim on the table" }));
        return block;
      }

      function designBody() {
        var block = quizBody();
        block.prepend(el("p", { class: "kicker", text: item.subtype === "first" ? "F.I.R.S.T. detective" : "Pattern or gap?" }));
        return block;
      }

      function comebackBody() {
        var order = choiceOrder(item, item.id).filter(function (entry) { return !hidden[entry.index]; });
        if (spec.save && (spec.save.stats.courage || 1) >= 5) {
          var poor = order.find(function (entry) { return entry.quality === "poor"; });
          if (poor && order.length > 2) order = order.filter(function (entry) { return entry !== poor; });
        }
        return el("div", { class: "stack" }, [
          el("div", { class: "they-say" }, [
            el("p", { class: "kicker", text: "They say" }),
            el("p", { text: item.theySay })
          ]),
          el("div", { class: "parchment stack" }, [
            el("h3", { text: "You say" }),
            (spec.save && (spec.save.stats.courage || 1) >= 5) ? el("p", { class: "muted", text: "Steady voice set a reckless reply aside." }) : null,
            tools(),
            el("div", { class: "stack" }, order.map(function (entry, visibleIndex) {
              return el("button", {
                class: "choice",
                type: "button",
                onClick: function () { grade(entry.index); }
              }, [el("kbd", { text: String(visibleIndex + 1) }), entry.text]);
            }))
          ])
        ]);
      }

      function verseBody() {
        if (!item.text || item.text === "PENDING_LIBRARY") {
          return el("div", { class: "pending-banner", text: item.ref + " is waiting on the canonical library." });
        }
        var parts = String(item.text).split("____");
        var inputs = [];
        var children = [];
        parts.forEach(function (part, i) {
          children.push(document.createTextNode(part));
          if (i < parts.length - 1) {
            var input = el("input", { class: "blank", type: "text", "aria-label": "Blank " + (i + 1) });
            inputs.push(input);
            children.push(input);
          }
        });
        return el("div", { class: "parchment stack" }, [
          el("p", { class: "kicker", text: item.ref }),
          el("p", { class: "lede" }, children),
          el("button", { class: "btn", type: "button", text: "Check the line", onClick: function () {
            grade(inputs.map(function (input) { return input.value; }));
          } })
        ]);
      }

      paint();
      rootNode.addEventListener("keydown", function (event) {
        if (answered) {
          if (event.key === "Enter") {
            var button = rootNode.querySelector("#continue");
            if (button) button.click();
          }
          return;
        }
        var n = Number(event.key);
        if (!n) return;
        var buttons = rootNode.querySelectorAll(".choice");
        if (buttons[n - 1]) buttons[n - 1].click();
      });
      return rootNode;
    }

    function matchBoard(items) {
      var el = AOT.dom.el;
      var faces = [];
      items.forEach(function (item) {
        faces.push({ id: item.id + "-t", pair: item.id, text: item.term, item: item });
        faces.push({ id: item.id + "-d", pair: item.id, text: item.definition, item: item });
      });
      faces = rules.shuffle(faces, rng);
      var open = [];
      var matched = {};
      var lockTimer = 0;
      var resolving = false;
      var rootNode = el("div", { class: "stack" });
      var draft = items.some(function (item) { return item.draft; });

      function paint() {
        rootNode.replaceChildren();
        if (draft) rootNode.append(el("div", { class: "draft-banner", text: "DRAFT word cards are in this set. Gloss text is not the book's wording." }));
        rootNode.append(el("h2", { text: "Match the pair" }));
        rootNode.append(el("p", { class: "muted", text: "Turn two cards. A match stays open. Keyboard: tab to a card and press Enter." }));
        rootNode.append(el("div", { class: "board" }, faces.map(function (face) {
          var isOpen = matched[face.pair] || open.indexOf(face) !== -1;
          return el("button", {
            class: (isOpen ? "card-face" : "card-back") + (matched[face.pair] ? " is-matched" : ""),
            type: "button",
            "aria-label": isOpen ? face.text : "Face-down card",
            onClick: function () { flip(face); }
          }, [isOpen ? face.text : ""]);
        })));
      }

      function flip(face) {
        if (resolving || matched[face.pair] || open.indexOf(face) !== -1) return;
        open.push(face);
        if (open.length < 2) { paint(); return; }
        var a = open[0];
        var b = open[1];
        if (a.pair === b.pair) {
          matched[a.pair] = true;
          open = [];
          total += 1;
          correct += 1;
          var result = spec.onGrade ? spec.onGrade(a.item, { correct: true, ratio: 1 }) : { xp: 0 };
          xp += result && result.xp ? result.xp : 0;
          AOT.dom.announce("Match. " + a.item.term);
          paint();
          if (Object.keys(matched).length === items.length) {
            rootNode.append(el("button", { class: "btn", type: "button", text: "Continue", onClick: function () {
              index += 1;
              render();
            } }));
          }
          return;
        }
        resolving = true;
        paint();
        window.clearTimeout(lockTimer);
        var delay = AOT.dom.prefersReducedMotion() ? 0 : 700;
        lockTimer = window.setTimeout(function () {
          open = [];
          resolving = false;
          paint();
        }, delay);
      }

      paint();
      return rootNode;
    }

    function summary() {
      if (!finished) {
        finished = true;
        if (spec.onDone) spec.onDone({ correct: correct, total: total, xp: xp });
      }
      var el = AOT.dom.el;
      return el("section", { class: "parchment stack" }, [
        el("p", { class: "kicker", text: "Watch complete" }),
        el("h2", { text: correct + " of " + total + " were sound" }),
        el("p", { text: xp ? xp + " XP earned this watch." : "No new XP this watch. If you are at a tier gate, pass the trial to keep earning." }),
        el("button", { class: "btn", type: "button", text: "Return", onClick: spec.onLeave })
      ]);
    }

    render();
    return { destroy: function () { container.replaceChildren(); } };
  }

  AOT.challenges = { mount: mount };
})(typeof globalThis !== "undefined" ? globalThis : this);
