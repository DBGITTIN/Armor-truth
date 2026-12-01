(function () {
  var el = AOT.dom.el;
  var mode = document.body.getAttribute("data-standalone") || "quiz";
  var bestKey = "aot-standalone-" + mode;
  var session = { correct: 0, total: 0 };

  var titles = {
    quiz: ["Standalone quiz", "Multiple choice and true or false, drawn from the shared bank."],
    comeback: ["Comeback practice", "Draft scenario cards. The wording is not canonical yet."],
    matching: ["Memory matching", "Pair terms with short definitions. Word cards are marked as drafts."]
  };

  function best() {
    return Number(localStorage.getItem(bestKey) || 0);
  }

  function remember(correct, total) {
    if (!total) return;
    var ratio = Math.round((correct / total) * 100);
    if (ratio > best()) localStorage.setItem(bestKey, String(ratio));
  }

  async function start() {
    await AOT.bootContent();
    renderHome();
  }

  function renderHome() {
    var app = document.getElementById("app");
    var partSelect = el("select", { "aria-label": "Part" });
    partSelect.append(el("option", { value: "", text: "All parts" }));
    AOT.content.parts.forEach(function (part) {
      partSelect.append(el("option", { value: String(part.number), text: "Part " + part.number + " · " + part.title }));
    });
    app.replaceChildren(el("div", { class: "shell" }, [
      el("header", { class: "wrap topbar" }, [
        el("a", { class: "brand", href: "index.html" }, [
          AOT.sprites.crest(),
          el("span", {}, [el("strong", { text: "Armor of Truth" }), el("span", { text: "Standalone" })])
        ]),
        el("a", { class: "btn secondary", href: "index.html", text: "Full game" })
      ]),
      el("main", { class: "wrap main stack", id: "main" }, [
        el("p", { class: "kicker", text: "Study edition" }),
        el("h1", { text: titles[mode][0] }),
        el("p", { class: "lede", text: titles[mode][1] }),
        el("p", { class: "muted", text: "Best score on this browser: " + best() + "%." }),
        mode === "comeback" ? el("div", { class: "draft-banner", text: "Every comeback card currently in the bank is a draft." }) : null,
        el("div", { class: "row" }, [
          partSelect,
          el("button", { class: "btn", type: "button", text: "Start a set", onClick: function () {
            run(partSelect.value ? Number(partSelect.value) : null);
          } })
        ])
      ]),
      el("footer", { class: "wrap colophon" }, [el("span", { text: "Content unverified · shared bank with the main game" })])
    ]));
  }

  function run(part) {
    var rules = AOT.rules;
    var rng = rules.makeRng((Date.now() ^ (part || 1)) >>> 0);
    var rounds = [];
    if (mode === "matching") {
      var pairs = rules.selectItems(AOT.content.items, { count: 6, types: ["match"], part: part || undefined, rng: rng });
      rounds = [{ kind: "board", items: pairs.length ? pairs : rules.selectItems(AOT.content.items, { count: 6, types: ["match"], rng: rng }) }];
    } else if (mode === "comeback") {
      var cards = rules.selectItems(AOT.content.items, { count: 5, types: ["comeback"], part: part || undefined, rng: rng });
      rounds = cards.map(function (item) { return { kind: "card", item: item }; });
    } else {
      var items = rules.selectItems(AOT.content.items, { count: 8, types: ["quiz", "truefalse"], part: part || undefined, rng: rng });
      rounds = items.map(function (item) { return { kind: "card", item: item }; });
    }
    session = { correct: 0, total: 0 };
    var view = document.getElementById("app");
    view.replaceChildren(el("div", { class: "shell" }, [
      el("main", { class: "wrap main", id: "play" })
    ]));
    AOT.challenges.mount(document.getElementById("play"), {
      rounds: rounds,
      eyebrow: titles[mode][0],
      save: null,
      mapping: AOT.content.mapping,
      content: AOT.content,
      rng: rng,
      onGrade: function (item, grading) {
        session.total += 1;
        if (grading.correct) session.correct += 1;
        return { xp: 0 };
      },
      onDone: function () { remember(session.correct, session.total); },
      onLeave: renderHome
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
