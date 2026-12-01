(function (root) {
  var AOT = root.AOT = root.AOT || {};
  var state = {
    screen: "boot",
    save: null,
    board: null,
    notice: "",
    celebrate: null,
    confirm: null,
    challenge: null,
    outcome: null,
    capstoneTier: null,
    pendingLevels: [],
    pendingArmor: [],
    pendingFoundation: false,
    selectedArmor: "",
    draft: { name: "", presentation: "", cloakStyle: "cape", cloakColor: "royal-blue" },
    previewArmor: { helmet: false, sabatons: false },
    handles: []
  };

  function el(tag, attrs, kids) { return AOT.dom.el(tag, attrs, kids); }
  function rules() { return AOT.rules; }
  function bank() { return AOT.content; }
  function map() { return bank().mapping; }
  function save() { return state.save; }

  function persist() { if (state.save) AOT.storage.write(state.save); }
  function partOf(number) {
    return (bank().parts || []).find(function (part) { return part.number === number; }) || { title: "Part " + number, number: number };
  }
  function statName(id) {
    var found = (bank().stats || []).find(function (stat) { return stat.id === id; });
    return found ? found.name : id;
  }
  function maxDifficulty() {
    var tier = rules().tierForLevel(rules().effectiveLevel(save(), map()), map());
    if (tier.id <= 1) return 2;
    if (tier.id === 2) return 3;
    return 4;
  }
  function rooms() {
    return map().rooms.map(function (rule) {
      var copy = (bank().rooms || []).find(function (room) { return room.id === rule.id; }) || { name: rule.id, summary: "", provisional: rule.provisional };
      return { rule: rule, copy: copy, view: rules().roomView(save(), rule, map()) };
    });
  }

  function go(screen, notice) {
    state.notice = notice || "";
    state.screen = screen;
    render();
  }

  function render() {
    state.handles.forEach(function (handle) { if (handle && handle.destroy) handle.destroy(); });
    state.handles = [];
    var app = document.getElementById("app");
    var previous = app.getAttribute("data-screen");
    app.setAttribute("data-screen", state.screen);
    app.replaceChildren(shell());
    if (previous !== state.screen) {
      var heading = app.querySelector("main h1, main h2");
      if (heading) heading.setAttribute("tabindex", "-1");
    }
  }

  function shell() {
    var level = save() ? rules().effectiveLevel(save(), map()) : 1;
    var links = save() ? [
      nav("hub", "Watch"),
      nav("castle", "Castle"),
      nav("defense", "Gate"),
      nav("profile", "You"),
      nav("ledger", "Ledger")
    ] : [];
    return el("div", { class: "shell" }, [
      el("a", { class: "skip", href: "#main", text: "Skip to content" }),
      el("header", { class: "wrap topbar" }, [
        el("button", { class: "brand", type: "button", onClick: function () { go(save() ? "hub" : "title"); } }, [
          save() ? portraitOf(save(), "avatar") : AOT.sprites.crest(),
          el("span", {}, [
            el("strong", { text: "Armor of Truth" }),
            el("span", { text: save() ? save().castleName + " · level " + level : "Youth study game" })
          ])
        ]),
        el("nav", { class: "top-links", "aria-label": "Game" }, links)
      ]),
      el("main", { class: "wrap main", id: "main" }, [screen()]),
      el("footer", { class: "wrap colophon" }, [
        el("span", { text: libraryLine() }),
        el("span", { text: "For Dallas Bryant · Apostolic Apologetics: Youth Study Guide · Contending for Truth Ministries" })
      ]),
      save() ? el("nav", { class: "dock", "aria-label": "Game" }, [
        nav("hub", "Watch"), nav("castle", "Castle"), nav("defense", "Gate"), nav("profile", "You")
      ]) : null
    ]);
  }

  function nav(screenName, label) {
    return el("button", {
      class: "nav-btn",
      type: "button",
      text: label,
      "aria-current": state.screen === screenName ? "page" : null,
      onClick: function () { go(screenName); }
    });
  }

  function libraryLine() {
    var source = AOT.libraryState && AOT.libraryState.source;
    if (source && source !== "none") return "Canonical library loaded from " + source;
    return "Study edition · content unverified · verse text pending the canonical library";
  }

  function screen() {
    if (state.screen === "title") return screenTitle();
    if (state.screen === "create") return screenCreate();
    if (state.screen === "hub") return screenHub();
    if (state.screen === "challenge") return screenChallenge();
    if (state.screen === "castle") return screenCastle();
    if (state.screen === "room") return screenRoom();
    if (state.screen === "defense") return screenDefense();
    if (state.screen === "profile") return screenProfile();
    if (state.screen === "ledger") return screenLedger();
    return screenTitle();
  }

  function screenTitle() {
    return el("section", { class: "hero" }, [
      el("div", { class: "stack" }, [
        el("p", { class: "kicker", text: "Contending for Truth Ministries · November 2026" }),
        el("h1", { text: "Armor of Truth" }),
        el("p", { class: "lede", text: "A study game for youth working through Apostolic Apologetics. Answer the watch, put on the armor of Ephesians 6, and open the rooms of Truth Castle." }),
        el("div", { class: "row" }, [
          save() ? el("button", { class: "btn", type: "button", text: "Continue as " + save().name, onClick: function () { go("hub"); } }) : null,
          el("button", { class: save() ? "btn secondary" : "btn", type: "button", text: save() ? "New contender" : "Create your contender", onClick: function () { go("create"); } }),
          el("a", { class: "btn secondary", href: "standalone-quiz.html", text: "Standalone quiz" })
        ]),
        el("div", { class: "panel" }, [
          el("h2", { text: "How a watch works" }),
          el("p", { text: "Choose a challenge. Correct answers earn experience. Levels stay inside your tier until you pass that tier's trial. Five correct challenges in a part equip the matching armor. At level 2, Truth Castle opens." })
        ])
      ]),
      el("div", { class: "crest-wrap" }, [AOT.sprites.crest()])
    ]);
  }

  function screenCreate() {
    var presentation = state.draft.presentation;
    var look = presentation ? rules().normalizeLook(state.draft.look, presentation) : "";
    return el("section", { class: "create-layout" }, [
      el("div", { class: "stage" }, [
        el("p", { class: "kicker", text: "Preview" }),
        presentation ? portraitOf({
          look: look,
          presentation: presentation,
          cloakStyle: state.draft.cloakStyle,
          cloakColor: state.draft.cloakColor
        }, "hero", true) : el("p", { class: "muted", text: "Choose Male or Female, then a painted look." })
      ]),
      el("div", { class: "stack" }, [
        el("p", { class: "kicker", text: "Character" }),
        el("h1", { text: "Who will guard the truth?" }),
        el("p", { class: "lede", text: "The two contenders train the same stats. The armor fits either of them." }),
        baseToggle(presentation, function (next) {
          state.draft.presentation = next;
          state.draft.look = rules().normalizeLook(state.draft.look, next);
          render();
        }),
        presentation ? el("div", { class: "picker-row" }, [
          lookPicker(presentation, look, state.draft, function (id) {
            state.draft.look = id;
            render();
          }, true),
          cloakPanel(state.draft.cloakStyle, state.draft.cloakColor, function (next) {
            state.draft.cloakStyle = next;
            render();
          }, function (next) {
            state.draft.cloakColor = next;
            render();
          })
        ]) : cloakPanel(state.draft.cloakStyle, state.draft.cloakColor, function (next) {
          state.draft.cloakStyle = next;
          render();
        }, function (next) {
          state.draft.cloakColor = next;
          render();
        }),
        el("button", { class: "btn secondary", type: "button", text: "Randomize", onClick: function () {
          var base = state.draft.presentation || (Math.random() < 0.5 ? "female" : "male");
          var cloak = rules().randomCloak();
          state.draft.presentation = base;
          state.draft.look = rules().randomLook(base);
          state.draft.cloakStyle = cloak.cloakStyle;
          state.draft.cloakColor = cloak.cloakColor;
          render();
        } }),
        el("label", { class: "field" }, [
          el("span", { text: "Name" }),
          el("input", {
            type: "text",
            maxlength: "18",
            value: state.draft.name,
            "aria-describedby": "name-help",
            onInput: function (event) { state.draft.name = event.target.value; }
          })
        ]),
        el("p", { id: "name-help", class: "muted", text: "Up to 18 letters, with spaces, apostrophes, or hyphens." }),
        state.notice ? el("p", { class: "draft-banner", text: state.notice }) : null,
        el("div", { class: "row" }, [
          el("button", { class: "btn", type: "button", text: "Begin at level 1", onClick: begin }),
          el("button", { class: "btn secondary", type: "button", text: "Back", onClick: function () { state.notice = ""; go("title"); } })
        ])
      ])
    ]);
  }

  function wornLayers(forDraft) {
    var preview = state.previewArmor || { helmet: false, sabatons: false };
    if (forDraft || !save()) return rules().portraitEquip({}, preview);
    return rules().portraitEquip(rules().earnedMap(save(), map()), preview);
  }

  function portraitOf(source, size, forDraft) {
    var equip = wornLayers(forDraft);
    var presentation = source.presentation;
    var look = rules().normalizeLook(source.look, presentation);
    var plan = rules().portraitPlan({
      look: look,
      cloakStyle: source.cloakStyle,
      cloakColor: source.cloakColor,
      helmet: equip.helmet,
      sabatons: equip.sabatons
    });
    var preset = rules().presetById(look);
    var alt = rules().presetLabel(preset) + ", " + rules().presentationLabel(presentation)
      + ", " + rules().cloakStyleLabel(plan.cloakStyle) + ", " + rules().cloakColorLabel(plan.cloakColor);
    return AOT.portrait.mount(plan, { size: size, alt: alt, decorative: size === "avatar" || size === "thumb" });
  }

  function lookPicker(presentation, lookId, cloak, onPick, forDraft) {
    return el("div", {
      class: "look-grid",
      role: "radiogroup",
      "aria-label": "Painted looks",
      onKeydown: moveRadio
    }, rules().characterPresets(presentation).map(function (preset) {
      var selected = preset.id === lookId;
      return el("button", {
        type: "button",
        class: "look-thumb" + (selected ? " is-on" : ""),
        role: "radio",
        "aria-checked": selected ? "true" : "false",
        "aria-label": rules().presetLabel(preset),
        onClick: function () { onPick(preset.id); }
      }, [
        portraitOf({
          look: preset.id,
          presentation: presentation,
          cloakStyle: cloak.cloakStyle,
          cloakColor: cloak.cloakColor
        }, "thumb", forDraft)
      ]);
    }));
  }

  function cloakPanel(style, color, onStyle, onColor) {
    return el("div", { class: "cloak-panel stack" }, [
      el("p", { class: "kicker", text: "Cloak" }),
      el("div", { class: "row", role: "radiogroup", "aria-label": "Cloak style", onKeydown: moveRadio }, [
        baseButton("cape", rules().cloakStyleLabel("cape"), style, onStyle),
        baseButton("hooded", rules().cloakStyleLabel("hooded"), style, onStyle)
      ]),
      el("div", { class: "swatches", role: "radiogroup", "aria-label": "Cloak color", onKeydown: moveRadio },
        rules().cloakColors().map(function (id) {
          var on = id === color;
          return el("button", {
            type: "button",
            class: "swatch" + (on ? " is-on" : ""),
            role: "radio",
            "aria-checked": on ? "true" : "false",
            "aria-label": rules().cloakColorLabel(id),
            style: "--swatch:" + rules().cloakSwatch(id),
            onClick: function () { onColor(id); }
          });
        })
      )
    ]);
  }

  function baseToggle(current, onPick) {
    return el("div", { class: "row", role: "radiogroup", "aria-label": "Gender", onKeydown: moveRadio }, [
      baseButton("male", rules().presentationLabel("male"), current, onPick),
      baseButton("female", rules().presentationLabel("female"), current, onPick)
    ]);
  }

  function baseButton(id, label, current, onPick) {
    return el("button", {
      type: "button",
      class: "btn " + (current === id ? "" : "secondary"),
      role: "radio",
      "aria-checked": current === id ? "true" : "false",
      "aria-label": label,
      onClick: function () { onPick(id); }
    }, [label]);
  }

  function moveRadio(event) {
    var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!keys[event.key]) return;
    var buttons = event.currentTarget.querySelectorAll("[role=radio]");
    if (!buttons.length) return;
    event.preventDefault();
    var index = 0;
    for (var i = 0; i < buttons.length; i++) if (buttons[i].getAttribute("aria-checked") === "true") index = i;
    var next = index + keys[event.key];
    if (next < 0) next = buttons.length - 1;
    if (next >= buttons.length) next = 0;
    buttons[next].click();
    buttons[next].focus();
  }

  function armorSlots(armor) {
    return el("div", { class: "armor-panel" }, [
      el("h3", { class: "armor-heading", text: "Armor" }),
      el("div", { class: "armor-row", role: "group", "aria-label": "Armor slots" }, armor.map(function (piece) {
        var status = piece.earned ? "equipped" : "locked, " + piece.correct + " of " + piece.threshold;
        return el("button", {
          class: "pip" + (piece.earned ? " is-on" : " is-locked"),
          type: "button",
          "aria-pressed": piece.earned ? "true" : "false",
          "aria-label": piece.name + ", " + status,
          onClick: function () { state.selectedArmor = piece.id; render(); }
        }, [
          el("strong", { text: piece.name }),
          el("em", { text: piece.earned ? "Equipped" : "Locked · " + piece.correct + "/" + piece.threshold })
        ]);
      }))
    ]);
  }

  function begin() {
    var name = state.draft.name;
    if (!state.draft.presentation) {
      state.notice = "Choose a contender.";
      render();
      return;
    }
    if (!rules().validName(name)) {
      state.notice = "Use a name of 1 to 18 letters.";
      render();
      return;
    }
    if (save()) {
      state.confirm = {
        text: "Starting over replaces the contender saved on this browser.",
        yes: "Replace the save",
        onYes: function () { actuallyBegin(name); }
      };
      render();
      return;
    }
    actuallyBegin(name);
  }

  function actuallyBegin(name) {
    state.save = rules().createSave({
      name: name.trim(),
      presentation: state.draft.presentation,
      look: state.draft.look,
      cloakStyle: state.draft.cloakStyle,
      cloakColor: state.draft.cloakColor,
      seed: (Date.now() ^ (Math.floor(Math.random() * 1000000))) >>> 0
    });
    state.notice = "";
    state.board = null;
    state.confirm = null;
    persist();
    go("hub");
  }

  function screenHub() {
    if (!save()) return screenTitle();
    if (!state.board) {
      state.board = buildBoard();
      persist();
    }
    var level = rules().effectiveLevel(save(), map());
    var tier = rules().tierForLevel(level, map());
    var info = rules().levelFromXp(save().xp, map());
    var atGate = save().xp >= rules().xpRequiredForLevel(rules().levelCap(save(), map()), map()) && rules().levelCap(save(), map()) < 20;
    var need = atGate ? 1 : (rules().xpToAdvance(level, map()) || 1);
    var into = atGate ? 1 : info.xpIntoLevel;
    var trial = rules().capstoneStatus(save(), tier.id, map(), bank().parts.length);
    var armor = rules().armorProgress(save(), map());
    return el("section", { class: "stack" }, [
      state.confirm ? confirmBox() : null,
      state.celebrate ? celebrateBox() : null,
      !save().seenIntro ? introCard() : null,
      state.notice ? el("p", { class: "panel", text: state.notice }) : null,
      el("div", { class: "hub" }, [
        el("aside", { class: "panel stack" }, [
          el("p", { class: "kicker", text: tier.name + " · tier " + tier.id }),
          el("h2", { text: save().name }),
          el("div", { class: "hero-card" }, [
            el("div", { class: "sprite-frame", "data-pieces": armor.filter(function (piece) { return piece.earned; }).map(function (piece) { return piece.id; }).join(" ") }, [
              portraitOf(save(), "hero")
            ]),
            armorSlots(armor)
          ])
        ]),
        el("div", { class: "stack" }, [
          el("div", { class: "row" }, [
            el("h2", { text: "The watch" }),
            el("button", { class: "btn secondary", type: "button", text: "New draw", onClick: function () { state.board = null; render(); } })
          ]),
          el("div", { class: "stack" }, state.board.map(function (card, cardIndex) {
            return el("button", { class: "quest", type: "button", onClick: function () { launchBoard(cardIndex); } }, [
              el("span", { class: "tag", text: shortType(card.type) }),
              el("b", { text: card.title }),
              el("span", { text: card.detail })
            ]);
          })),
          drillForm(),
          trial.state === "ready" ? el("button", { class: "btn", type: "button", text: "Enter " + trialName(tier.id), onClick: function () { launchCapstone(tier.id); } }) : el("p", { class: "muted", text: trialLine(trial, tier) })
        ]),
        el("aside", { class: "panel stack" }, [
          el("h3", { text: "Level " + level }),
          el("div", { class: "meter", role: "meter", "aria-valuemin": "0", "aria-valuemax": String(need), "aria-valuenow": String(into), "aria-label": atGate ? "Experience held at the tier gate" : "Experience toward the next level" }, [
            el("span", { style: "width:" + Math.min(100, (into / need) * 100) + "%" })
          ]),
          el("p", { class: "muted", text: atGate ? "Experience is held at the tier gate." : into + " / " + need + " XP to the next level" }),
          el("p", { text: "Stones of truth: " + (save().stones || 0) }),
          el("p", { text: "Skill points waiting: " + (save().unspent || 0) }),
          el("div", {}, ["faith", "wisdom", "courage", "knowledge"].map(function (id) {
            return el("div", { class: "stat" }, [
              el("span", { text: statName(id) + " " + save().stats[id] }),
              save().unspent > 0 ? el("button", {
                class: "plus",
                type: "button",
                "aria-label": "Add a point to " + statName(id),
                text: "+",
                onClick: function () {
                  rules().allocateStat(save(), id, map());
                  persist();
                  render();
                }
              }) : null
            ]);
          })),
          state.selectedArmor ? armorDetail(armor) : null
        ])
      ])
    ]);
  }

  function armorDetail(armor) {
    var piece = armor.find(function (item) { return item.id === state.selectedArmor; });
    if (!piece) return null;
    return el("div", { class: "parchment" }, [
      el("h3", { text: piece.name }),
      el("p", { text: piece.bonusSummary || "" }),
      el("p", { class: "muted", text: (piece.verseRef || "") + " · " + (piece.correct || 0) + " of " + piece.threshold + " correct challenges." })
    ]);
  }

  function introCard() {
    return el("div", { class: "panel stack" }, [
      el("h2", { text: "Your first watch" }),
      el("p", { text: "Take any card on the watch. Two or three solid answers will open level 2, and Truth Castle with it. The belt of truth is the first piece: five correct challenges from Truth and Logic." }),
      el("button", { class: "btn", type: "button", text: "I have it", onClick: function () { save().seenIntro = true; persist(); render(); } })
    ]);
  }

  function trialName(tierId) {
    var found = (bank().capstones || []).find(function (trial) { return trial.tier === tierId; });
    return found ? found.name : "Tier trial";
  }

  function trialLine(trial, tier) {
    if (trial.state === "passed") return trialName(tier.id) + " is already passed.";
    if (trial.reason === "level") return "Reach level " + trial.needLevel + " to attempt " + trialName(tier.id) + ".";
    if (trial.reason === "challenges") return "Challenges this tier: " + trial.have + " of " + trial.need + " before the trial.";
    if (trial.reason === "mastery") return "The final trial wants at least " + trial.mastery.required + " correct challenges in every part. Still open: " + trial.mastery.missing.map(function (n) { return partOf(n).title; }).join(", ") + ".";
    return "Keep the watch. The tier trial opens at the gate.";
  }

  function drillForm() {
    var partSelect = el("select", { "aria-label": "Part to study" });
    bank().parts.forEach(function (part) {
      partSelect.append(el("option", { value: String(part.number), text: "Part " + part.number + " · " + part.title }));
    });
    var typeSelect = el("select", { "aria-label": "Challenge type" });
    [["quiz", "Quiz"], ["truefalse", "True or false"], ["comeback", "Comeback"], ["logic", "Logic"], ["design", "Design detective"], ["match", "Matching"], ["verse", "Verse completion"]].forEach(function (entry) {
      typeSelect.append(el("option", { value: entry[0], text: entry[1] }));
    });
    return el("form", { class: "panel row", onSubmit: function (event) {
      event.preventDefault();
      launchDrill(Number(partSelect.value), typeSelect.value, false);
    } }, [
      partSelect,
      typeSelect,
      el("button", { class: "btn", type: "submit", text: "Study this part" })
    ]);
  }

  function buildBoard() {
    var rng = rules().rngForSave(save());
    var types = rules().shuffle(["quiz", "comeback", "logic", "design", "truefalse", "match"], rng);
    var board = [];
    var maxD = maxDifficulty();
    types.forEach(function (type) {
      if (board.length >= 3) return;
      if (type === "match") {
        var pairs = rules().selectItems(bank().items, { count: 4, types: ["match"], maxDifficulty: maxD, rng: rng, recentIds: save().recentIds });
        if (pairs.length >= 3) board.push({ type: type, title: "Memory matching", detail: partOf(pairs[0].part).title, rounds: [{ kind: "board", items: pairs }] });
        return;
      }
      var picked = rules().selectItems(bank().items, { count: 3, types: [type], maxDifficulty: maxD, rng: rng, recentIds: save().recentIds });
      if (!picked.length) return;
      board.push({
        type: type,
        title: labelFor(type),
        detail: partOf(picked[0].part).title,
        rounds: picked.map(function (item) { return { kind: "card", item: item }; })
      });
    });
    return board;
  }

  function shortType(type) {
    return { quiz: "Quiz", truefalse: "True / false", comeback: "Comeback", logic: "Logic", design: "Design", match: "Matching", verse: "Verse" }[type] || type;
  }

  function labelFor(type) {
    return {
      quiz: "Randomized quiz",
      truefalse: "True or false",
      comeback: "Comeback practice",
      logic: "Logic puzzle",
      design: "Design detective",
      match: "Memory matching",
      verse: "Verse completion"
    }[type] || type;
  }

  function launchBoard(index) {
    var card = state.board[index];
    openChallenge(card.rounds, { title: card.title, eyebrow: card.detail, replay: false });
  }

  function launchDrill(part, type, replay) {
    var rng = rules().rngForSave(save());
    var maxD = maxDifficulty();
    if (type === "match") {
      var pairs = rules().selectItems(bank().items, { count: 4, types: ["match"], part: part, maxDifficulty: maxD, rng: rng, recentIds: replay ? [] : save().recentIds });
      if (pairs.length < 2) { state.notice = "Not enough matching cards in that part yet."; render(); return; }
      openChallenge([{ kind: "board", items: pairs }], { title: "Memory matching", eyebrow: partOf(part).title, replay: replay });
      return;
    }
    var picked = rules().selectItems(bank().items, { count: type === "verse" ? 1 : 3, types: [type], part: part, maxDifficulty: maxD, rng: rng, recentIds: replay ? [] : save().recentIds });
    openChallenge(picked.map(function (item) { return { kind: "card", item: item }; }), { title: labelFor(type), eyebrow: partOf(part).title, replay: replay });
  }

  function launchCapstone(tierId) {
    var tier = rules().tierById(tierId, map());
    var flavor = (bank().capstones || []).find(function (trial) { return trial.tier === tierId; });
    var rng = rules().rngForSave(save());
    var picked = rules().selectItems(bank().items, {
      count: tier.questionCount,
      parts: flavor ? flavor.parts : null,
      maxDifficulty: Math.min(4, tierId + 1),
      rng: rng,
      recentIds: []
    });
    openChallenge(picked.map(function (item) { return { kind: "card", item: item }; }), {
      title: flavor ? flavor.name : "Tier trial",
      eyebrow: "Tier trial",
      replay: false,
      capstoneTier: tierId
    });
  }

  function openChallenge(rounds, meta) {
    state.outcome = null;
    state.challenge = {
      rounds: rounds,
      title: meta.title,
      eyebrow: meta.eyebrow,
      replay: !!meta.replay,
      capstoneTier: meta.capstoneTier || null
    };
    go("challenge");
  }

  function screenChallenge() {
    var view = el("div", { class: "stack" });
    var handle = AOT.challenges.mount(view, {
      rounds: state.challenge.rounds,
      title: state.challenge.title,
      eyebrow: state.challenge.eyebrow,
      save: save(),
      mapping: map(),
      content: bank(),
      rng: rules().rngForSave(save()),
      onPersist: persist,
      onGrade: function (item, grading) {
        var copy = Object.assign({}, item, { replay: state.challenge.replay });
        var result = rules().scoreAnswer(save(), copy, grading, map());
        state.pendingLevels = state.pendingLevels.concat(result.levelsGained || []);
        state.pendingArmor = state.pendingArmor.concat(result.armorEarned || []);
        if (result.foundation) state.pendingFoundation = true;
        persist();
        return result;
      },
      onDone: function (summary) { state.outcome = summary; },
      onLeave: leaveChallenge
    });
    state.handles.push(handle);
    return view;
  }

  function leaveChallenge() {
    var outcome = state.outcome;
    var tierId = state.challenge && state.challenge.capstoneTier;
    state.challenge = null;
    state.board = null;
    if (tierId && outcome) {
      var tier = rules().tierById(tierId, map());
      if (outcome.correct >= tier.passCount) {
        var reward = rules().passCapstone(save(), tierId, map(), outcome);
        state.pendingLevels = state.pendingLevels.concat((reward.grant && reward.grant.levelsGained) || []);
        state.notice = trialName(tierId) + " passed.";
      } else {
        state.notice = trialName(tierId) + " holds. " + outcome.correct + " of " + outcome.total + " were sound. " + tier.passCount + " are required.";
      }
    }
    var notice = state.notice;
    if (state.pendingLevels.length || state.pendingArmor.length || state.pendingFoundation) {
      state.celebrate = {
        levels: state.pendingLevels.slice(),
        armor: state.pendingArmor.slice(),
        foundation: state.pendingFoundation
      };
    }
    state.pendingLevels = [];
    state.pendingArmor = [];
    state.pendingFoundation = false;
    persist();
    go("hub", notice);
  }

  function celebrateBox() {
    var data = state.celebrate;
    var names = data.armor.map(function (id) {
      var piece = map().armor.find(function (item) { return item.id === id; });
      return piece ? piece.name : id;
    });
    return el("div", { class: "modal-back" }, [
      el("div", { class: "modal parchment stack", role: "dialog", "aria-modal": "true", "aria-labelledby": "level-title" }, [
        el("p", { class: "kicker", text: "Advancement" }),
        el("h2", { id: "level-title", text: data.levels.length ? "Level " + data.levels[data.levels.length - 1] : "Armor fitted" }),
        data.foundation ? el("p", { text: "Truth Castle is no longer a rumor. The courtyard is open, and two foundation stones are in the store." }) : null,
        names.length ? el("p", { text: "Equipped: " + names.join(", ") + "." }) : null,
        data.levels.length ? el("p", { text: "You have " + save().unspent + " skill points. You can spend them now or bank them." }) : null,
        data.levels.length ? el("div", { class: "row" }, ["faith", "wisdom", "courage", "knowledge"].map(function (id) {
          return el("button", { class: "btn secondary", type: "button", text: statName(id) + " " + save().stats[id], onClick: function () {
            rules().allocateStat(save(), id, map());
            persist();
            render();
          } });
        })) : null,
        el("button", { class: "btn", type: "button", text: "Onward", onClick: function () { state.celebrate = null; render(); } })
      ])
    ]);
  }

  function confirmBox() {
    return el("div", { class: "modal-back" }, [
      el("div", { class: "modal parchment stack", role: "dialog", "aria-modal": "true" }, [
        el("h2", { text: "Are you sure?" }),
        el("p", { text: state.confirm.text }),
        el("div", { class: "row" }, [
          el("button", { class: "btn", type: "button", text: state.confirm.yes, onClick: function () {
            var action = state.confirm.onYes;
            state.confirm = null;
            action();
          } }),
          el("button", { class: "btn secondary", type: "button", text: "Cancel", onClick: function () { state.confirm = null; render(); } })
        ])
      ])
    ]);
  }

  function screenCastle() {
    if (!save()) return screenTitle();
    var level = rules().effectiveLevel(save(), map());
    if (level < 2) {
      return el("section", { class: "stack" }, [
        el("p", { class: "kicker", text: "Coming soon" }),
        el("h1", { text: "Truth Castle" }),
        AOT.sprites.lockedCastle(),
        el("p", { class: "lede", text: "The keep is locked until level 2. Finish the watch in front of you. The gate opens as soon as you cross that line." })
      ]);
    }
    var view = el("section", { class: "stack" }, [
      el("p", { class: "kicker", text: save().castleName }),
      el("h1", { text: "The grounds" }),
      el("p", { text: "Open a room to replay a part, train a stat, or receive a visitor. Stones from the courtyard buy the upgrades." }),
      el("div", { id: "castle-map" }),
      el("div", { class: "row" }, [
        el("button", { class: "btn", type: "button", text: "Defend the gate", onClick: function () { go("defense"); } })
      ])
    ]);
    window.setTimeout(function () {
      var host = document.getElementById("castle-map");
      if (host) AOT.castle.mountMap(host, rooms(), function (room) { state.roomId = room.rule.id; go("room"); });
    }, 0);
    return view;
  }

  function currentRoom() {
    return rooms().find(function (room) { return room.rule.id === state.roomId; }) || rooms()[0];
  }

  function screenRoom() {
    if (!save()) return screenTitle();
    var room = currentRoom();
    if (!room) return screenCastle();
    var open = room.view.unlocked;
    var visitor = (bank().visitors || []).find(function (entry) { return entry.roomId === room.rule.id; });
    return el("section", { class: "stack" }, [
      el("p", { class: "kicker", text: "Part " + room.rule.part + (room.copy.provisional ? " · provisional room" : "") }),
      el("h1", { text: room.copy.name || "Room" }),
      el("p", { class: "lede", text: room.copy.summary || "" }),
      open ? openRoom(room, visitor) : lockedRoom(room),
      el("button", { class: "btn secondary", type: "button", text: "Back to the map", onClick: function () { go("castle"); } })
    ]);
  }

  function lockedRoom(room) {
    return el("div", { class: "panel" }, [
      el("h2", { text: "Still shut" }),
      el("p", { text: "Opens at level " + room.view.minLevel + " with " + room.view.minPartCorrect + " correct challenges in " + partOf(room.rule.part).title + ". You have " + room.view.correct + "." })
    ]);
  }

  function openRoom(room, visitor) {
    var level = room.view.level;
    var children = [
      el("p", { class: "panel", text: "Room level " + level + " of 3. " + (room.view.nextCost == null ? "Fully improved." : "Next improvement costs " + room.view.nextCost + " stones. You have " + (save().stones || 0) + ".") })
    ];
    if (level >= 3 && room.copy.counselNote) children.push(el("div", { class: "parchment" }, [el("h3", { text: "Counsel note" }), el("p", { text: room.copy.counselNote })]));
    children.push(el("div", { class: "row" }, [
      el("button", { class: "btn", type: "button", text: "Practice this part", onClick: function () { launchDrill(room.rule.part, room.rule.practiceType || "quiz", false); } }),
      el("button", { class: "btn secondary", type: "button", text: "Replay for bonus XP", onClick: function () { launchDrill(room.rule.part, room.rule.practiceType || "quiz", true); } }),
      level >= 2 ? el("button", { class: "btn secondary", type: "button", text: save().trainingDone && save().trainingDone[room.rule.id] ? statName(room.rule.trainStat) + " trained" : "Train " + statName(room.rule.trainStat), onClick: function () {
        var trained = rules().trainStat(save(), room.rule.id, room.rule.trainStat, map());
        persist();
        go("room", trained.ok ? statName(room.rule.trainStat) + " is now " + trained.value + "." : "This room's training is already spent or the stat is full.");
      } }) : null,
      room.view.nextCost != null ? el("button", { class: "btn", type: "button", text: "Improve to level " + (level + 1), onClick: function () {
        var upgraded = rules().upgradeRoom(save(), room.rule, map());
        persist();
        go("room", upgraded.ok ? "The room is now level " + upgraded.level + "." : (upgraded.reason === "stones" ? "You need " + upgraded.cost + " stones. Defend the gate to earn them." : "The room cannot be improved yet."));
      } }) : null
    ]));
    if (visitor && level >= 3) children.push(visitorBlock(visitor));
    if (state.notice) children.unshift(el("p", { class: "panel", text: state.notice }));
    return el("div", { class: "stack" }, children);
  }

  function visitorBlock(visitor) {
    if (save().visitorsDone && save().visitorsDone[visitor.id]) {
      return el("div", { class: "parchment" }, [el("h3", { text: visitor.name + " has gone." }), el("p", { text: "This visit is already complete." })]);
    }
    return el("div", { class: "parchment stack" }, [
      el("div", { class: "draft-banner", text: "DRAFT visitor — not canonical wording." }),
      el("h3", { text: visitor.name + ", " + visitor.role }),
      el("div", {}, visitor.lines.map(function (line) { return el("p", { text: line }); })),
      el("div", { class: "stack" }, visitor.options.map(function (option) {
        return el("button", { class: "choice", type: "button", text: option.text, onClick: function () {
          var scene = Object.assign({}, visitor, { xp: option.xp, stones: option.stones });
          var result = rules().completeVisitor(save(), scene, map());
          persist();
          go("room", result.ok ? visitor.name + " leaves you " + result.stones + " stones and " + result.xp + " XP." : "That visit is already finished.");
        } });
      }))
    ]);
  }

  function screenDefense() {
    if (!save()) return screenTitle();
    if (rules().effectiveLevel(save(), map()) < 2) {
      return el("section", { class: "stack" }, [
        el("p", { class: "kicker", text: "Coming soon" }),
        el("h1", { text: "The gate is quiet" }),
        el("p", { class: "lede", text: "Defense opens with the castle, at level 2. Until then the courtyard does not need you." })
      ]);
    }
    var view = el("div");
    var handle = AOT.castle.mountDefense(view, {
      save: save(),
      mapping: map(),
      content: bank(),
      onPersist: persist,
      onExit: function (result) {
        if (result && result.grant && result.grant.levelsGained && result.grant.levelsGained.length) {
          state.celebrate = { levels: result.grant.levelsGained, armor: [], foundation: !!result.grant.foundation };
        }
        go("castle");
      }
    });
    state.handles.push(handle);
    return view;
  }

  function screenProfile() {
    if (!save()) return screenTitle();
    var castleInput = el("input", { type: "text", value: save().castleName, maxlength: "28", "aria-label": "Castle name" });
    return el("section", { class: "stack" }, [
      state.confirm ? confirmBox() : null,
      el("p", { class: "kicker", text: "Contender" }),
      el("h1", { text: save().name }),
      el("div", { class: "hero-card" }, [
        el("div", { class: "sprite-frame", "data-pieces": rules().armorProgress(save(), map()).filter(function (piece) { return piece.earned; }).map(function (piece) { return piece.id; }).join(" ") }, [
          portraitOf(save(), "hero")
        ]),
        armorSlots(rules().armorProgress(save(), map()))
      ]),
      el("div", { class: "panel stack" }, [
        el("h2", { text: "Appearance" }),
        baseToggle(save().presentation, function (next) {
          save().presentation = next;
          save().look = rules().normalizeLook(save().look, next);
          persist();
          render();
        }),
        el("div", { class: "picker-row" }, [
          lookPicker(save().presentation, rules().normalizeLook(save().look, save().presentation), save(), function (id) {
            save().look = id;
            persist();
            render();
          }),
          cloakPanel(save().cloakStyle, save().cloakColor, function (next) {
            save().cloakStyle = next;
            persist();
            render();
          }, function (next) {
            save().cloakColor = next;
            persist();
            render();
          })
        ]),
        el("button", { class: "btn secondary", type: "button", text: "Randomize", onClick: function () {
          var cloak = rules().randomCloak();
          save().look = rules().randomLook(save().presentation);
          save().cloakStyle = cloak.cloakStyle;
          save().cloakColor = cloak.cloakColor;
          persist();
          render();
        } })
      ]),
      el("label", { class: "field" }, [el("span", { text: "Castle name" }), castleInput]),
      el("div", { class: "row" }, [
        el("button", { class: "btn", type: "button", text: "Rename the castle", onClick: function () {
          var next = castleInput.value.trim();
          save().castleName = next || "Truth Castle";
          persist();
          state.notice = "The grounds answer to " + save().castleName + ".";
          render();
        } }),
        el("button", { class: "btn secondary", type: "button", text: "Export save", onClick: function () { download("armor-of-truth-save.json", save()); } }),
        el("button", { class: "btn secondary", type: "button", text: "Reset", onClick: function () {
          state.confirm = { text: "This clears the contender on this browser. An imported canonical library is kept.", yes: "Reset the game", onYes: function () { AOT.storage.clear(); state.save = null; state.board = null; go("title"); } };
          render();
        } })
      ]),
      el("label", { class: "field" }, [
        el("span", { text: "Import a save file" }),
        el("input", { type: "file", accept: "application/json", onChange: importSave })
      ]),
      state.notice ? el("p", { class: "panel", text: state.notice }) : null,
      el("div", { class: "panel" }, [
        el("h2", { text: "Field notes" }),
        el("ul", {}, fieldNotes().map(function (note) { return el("li", { text: note }); }))
      ]),
      el("div", { class: "row" }, [
        el("a", { class: "btn secondary", href: "standalone-quiz.html", text: "Quiz standalone" }),
        el("a", { class: "btn secondary", href: "standalone-comeback.html", text: "Comeback standalone" }),
        el("a", { class: "btn secondary", href: "standalone-matching.html", text: "Matching standalone" })
      ])
    ]);
  }

  function fieldNotes() {
    var seen = {};
    var notes = [];
    (save().history || []).forEach(function (entry) {
      if (!entry.correct || !entry.sourceConcept || seen[entry.sourceConcept]) return;
      seen[entry.sourceConcept] = true;
      notes.push(entry.sourceConcept);
    });
    return notes.length ? notes : ["Correct challenges will collect their source concepts here."];
  }

  function screenLedger() {
    var counts = {};
    (bank().items || []).forEach(function (item) { counts[item.type] = (counts[item.type] || 0) + 1; });
    var verified = (bank().items || []).filter(function (item) { return item.verified; }).length;
    var pending = (bank().items || []).filter(function (item) { return item.type === "verse"; });
    var hits = rules().scanProhibited(bank());
    return el("section", { class: "stack" }, [
      el("p", { class: "kicker", text: "Author ledger" }),
      el("h1", { text: "Content bank" }),
      el("p", { text: (bank().items || []).length + " challenge items. " + verified + " marked verified. Library source: " + ((AOT.libraryState && AOT.libraryState.source) || "none") + "." }),
      el("ul", {}, Object.keys(counts).sort().map(function (type) { return el("li", { text: type + ": " + counts[type] }); })),
      el("h2", { text: "Provisional part titles" }),
      el("ul", {}, bank().parts.filter(function (part) { return part.provisional; }).map(function (part) {
        return el("li", { text: "Part " + part.number + ": " + part.title + " — " + part.titleSource });
      })),
      el("h2", { text: "Verse cards awaiting wording" }),
      el("ul", {}, pending.map(function (item) { return el("li", { text: item.id + " · " + item.ref + (item.provisionalRef ? " · provisional reference" : "") }); })),
      hits.length ? el("div", { class: "draft-banner", text: "Prohibited-wording scan found " + hits.length + " hits. Review before release." }) : el("p", { class: "panel", text: "Theology and KJV-sentence scans are clear on the loaded text." }),
      el("label", { class: "field" }, [
        el("span", { text: "Import canonical library JSON" }),
        el("input", { type: "file", accept: "application/json", onChange: importLibrary })
      ]),
      el("button", { class: "btn secondary", type: "button", text: "Remove imported library", onClick: function () {
        AOT.storage.clearLibrary();
        window.location.reload();
      } }),
      state.notice ? el("p", { class: "panel", text: state.notice }) : null
    ]);
  }

  function importLibrary(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var doc = JSON.parse(String(reader.result));
        var applied = rules().applyLibrary(bank(), doc);
        if (!applied.ok) { state.notice = applied.error; render(); return; }
        AOT.storage.writeLibrary(doc);
        window.location.reload();
      } catch (error) {
        state.notice = "That file is not readable JSON.";
        render();
      }
    };
    reader.readAsText(file);
  }

  function importSave(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        var error = rules().validateSave(data);
        if (error) { state.notice = error; render(); return; }
        rules().migrateSave(data);
        state.save = data;
        state.board = null;
        persist();
        state.notice = "Save imported for " + data.name + ".";
        go("hub");
      } catch (error) {
        state.notice = "That file is not a usable save.";
        render();
      }
    };
    reader.readAsText(file);
  }

  function download(filename, data) {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var link = el("a", { href: url, download: filename });
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function readPreviewArmor() {
    var params = new URLSearchParams(window.location.search);
    var parts = String(params.get("previewArmor") || "").split(/[\s,]+/);
    return {
      helmet: parts.indexOf("helmet") !== -1,
      sabatons: parts.indexOf("sabatons") !== -1 || parts.indexOf("feet") !== -1
    };
  }

  async function start() {
    var app = document.getElementById("app");
    state.previewArmor = readPreviewArmor();
    try {
      await AOT.bootContent();
      var loaded = AOT.storage.load();
      if (loaded && !rules().validateSave(loaded)) {
        rules().migrateSave(loaded);
        AOT.storage.write(loaded);
        state.save = loaded;
      } else state.save = null;
      state.screen = state.save ? "hub" : "title";
      render();
    } catch (error) {
      app.textContent = "The study could not open. " + (error && error.message ? error.message : "Unknown error");
    }
  }

  AOT.game = { start: start };
})(typeof globalThis !== "undefined" ? globalThis : this);

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { AOT.game.start(); });
else AOT.game.start();
