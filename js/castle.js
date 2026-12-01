(function (root) {
  var AOT = root.AOT = root.AOT || {};
  var PLOTS = {
    "room-prayer": { left: "40%", top: "5%" },
    "room-observatory": { left: "4%", top: "18%" },
    "room-throne": { left: "39%", top: "20%" },
    "room-scriptorium": { left: "73%", top: "18%" },
    "room-library": { left: "4%", top: "36%" },
    "room-hall": { left: "37%", top: "38%" },
    "room-dawn": { left: "73%", top: "36%" },
    "room-garden": { left: "4%", top: "54%" },
    "room-yard": { left: "39%", top: "54%" },
    "room-law": { left: "73%", top: "54%" },
    "room-council": { left: "4%", top: "72%" },
    "room-counsel": { left: "39%", top: "74%" },
    "room-mercy": { left: "73%", top: "72%" },
    "room-peace": { left: "28%", top: "86%", wide: true }
  };

  function mountMap(container, model, onPick) {
    var el = AOT.dom.el;
    var stage = el("div", { class: "map-stage" });
    stage.append(backdrop());
    stage.append(el("p", { class: "wing-note", text: "Hard Questions wing · parts 11–14" }));
    model.forEach(function (room) {
      var spot = PLOTS[room.rule.id] || { left: "8%", top: "8%" };
      var open = room.view.unlocked;
      var button = el("button", {
        class: "plot " + (open ? "is-open" : "is-locked"),
        type: "button",
        style: "left:" + spot.left + ";top:" + spot.top + ";width:" + (spot.wide ? "44%" : "22%"),
        onClick: function () { onPick(room); }
      }, [
        el("small", { text: "Part " + room.rule.part + (room.copy.provisional ? " · provisional" : "") }),
        el("strong", { text: room.copy.name || room.rule.id }),
        el("small", { text: open ? "Room level " + room.view.level : "Locked" })
      ]);
      stage.append(button);
    });
    var list = el("div", { class: "room-list" }, model.map(function (room) {
      var open = room.view.unlocked;
      return el("button", {
        class: "btn secondary",
        type: "button",
        text: (open ? "Open " : "View ") + (room.copy.name || room.rule.id),
        onClick: function () { onPick(room); }
      });
    }));
    container.replaceChildren(el("div", { class: "map-scroll" }, [stage]), list);
  }

  function backdrop() {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 1000 680");
    svg.setAttribute("class", "map-art");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = [
      '<rect width="1000" height="680" fill="#10243d"/>',
      '<rect x="24" y="24" width="952" height="632" fill="none" stroke="#E6C98A" stroke-width="8"/>',
      '<path d="M24 24h952" stroke="#0A1628" stroke-width="18"/>',
      '<g fill="#E6C98A">',
      blocks(40, 18),
      "</g>",
      '<rect x="70" y="150" width="860" height="430" rx="18" fill="#163154" opacity=".35"/>',
      '<path d="M500 80v520M80 360h840M180 180h640" stroke="#c9a36a" stroke-width="10" opacity=".35"/>',
      '<circle cx="500" cy="360" r="28" fill="#0A1628" stroke="#FF5C1C" stroke-width="4"/>',
      '<path d="M500 346c6 0 8 8 2 14c-2 6-2 8-2 8s0-2-2-8c-6-6-4-14 2-14z" fill="#FF5C1C"/>',
      '<rect x="430" y="600" width="140" height="56" fill="#0A1628" stroke="#E6C98A"/>'
    ].join("");
    return svg;
  }

  function blocks(start, y) {
    var out = "";
    for (var x = start; x < 960; x += 36) out += '<rect x="' + x + '" y="' + y + '" width="18" height="16"/>';
    return out;
  }

  function mountDefense(container, spec) {
    var el = AOT.dom.el;
    var rules = AOT.rules;
    var earned = rules.earnedMap(spec.save, spec.mapping);
    var pacing = rules.pacingOf(spec.mapping);
    var gate = pacing.defenseGateHp;
    var breast = (spec.mapping.armor || []).find(function (piece) { return piece.id === "breastplate"; });
    if (earned.breastplate && breast && breast.bonus) gate += breast.bonus.value;
    var names = (spec.content.defenseEnemies || []).map(function (enemy) { return enemy.name; });
    var battle = rules.createDefense({
      rng: rules.rngForSave(spec.save),
      gateHp: gate,
      pathLength: pacing.defensePath,
      leakDamage: pacing.defenseLeakDamage,
      names: names
    });
    var selected = "";
    var timer = 0;
    var rewarded = false;
    var log = "Strike the doubt closest to the gate.";
    var catalog = rules.abilityCatalog();
    var owned = ["truth"].concat(["belt", "breastplate", "feet", "shield", "helmet", "sword"].filter(function (id) { return earned[id]; }));

    function delay() { return AOT.dom.prefersReducedMotion() ? 1400 : 900; }

    function stop() { window.clearInterval(timer); timer = 0; }

    function arm() {
      stop();
      if (battle.status !== "ongoing") return;
      timer = window.setInterval(function () { tick(null); }, delay());
    }

    function tick(action) {
      var step = rules.stepDefense(battle, action);
      if (step.rejected) {
        log = action && action.ability ? "Not ready: " + step.events[0].reason + "." : log;
        paint();
        return;
      }
      var last = step.events[step.events.length - 1];
      if (last && last.type === "leak") log = last.name + " reached the gate.";
      if (last && last.type === "down") log = last.name + " fell back.";
      if (last && last.type === "wave-cleared") log = "Wave " + last.wave + " cleared.";
      if (battle.status !== "ongoing") finish();
      paint();
    }

    function finish() {
      stop();
      if (rewarded) return;
      rewarded = true;
      var reward = rules.defenseReward(battle.clearedWaves, battle.status === "won");
      spec.save.stones = (spec.save.stones || 0) + reward.stones;
      var grant = rules.grantXp(spec.save, reward.xp, spec.mapping);
      spec.save.bestDefenseWave = Math.max(spec.save.bestDefenseWave || 0, battle.clearedWaves);
      if (battle.status === "won") spec.save.defenseClears = (spec.save.defenseClears || 0) + 1;
      if (spec.onPersist) spec.onPersist();
      log = (battle.status === "won" ? "The gate holds." : "The gate was breached.") + " " + reward.stones + " stones, " + grant.xp + " XP.";
      spec.result = { status: battle.status, reward: reward, grant: grant };
    }

    function paint() {
      var lanes = [0, 1, 2].map(function (lane) {
        var column = el("div", {
          class: "lane" + (selected && catalog[selected] && catalog[selected].lane ? " is-target" : ""),
          role: "button",
          tabindex: "0",
          "aria-label": "Lane " + (lane + 1)
        });
        column.addEventListener("click", function () {
          if (!selected || !catalog[selected] || !catalog[selected].lane || battle.status !== "ongoing") return;
          tick({ ability: selected, lane: lane });
          arm();
        });
        column.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            column.click();
          }
        });
        battle.enemies.filter(function (enemy) { return enemy.lane === lane; }).forEach(function (enemy, index) {
          var foe = el("div", { class: "foe", style: "top:" + Math.min(78, (enemy.pos / battle.pathLength) * 72 + index * 8) + "%" }, [
            el("b", { text: enemy.name }),
            el("div", { class: "hp" }, [el("span", { style: "width:" + Math.max(0, enemy.hp / enemy.maxHp) * 100 + "%" })])
          ]);
          column.append(foe);
        });
        return column;
      });
      var ratio = Math.max(0, battle.gateHp / battle.gateMax) * 100;
      container.replaceChildren(el("section", { class: "defense" }, [
        el("div", {}, [
          el("p", { class: "kicker", text: "Courtyard defense · wave " + battle.wave + " of " + battle.waveCount }),
          el("h2", { text: battle.status === "won" ? "The gate holds" : battle.status === "lost" ? "Fall back" : "Hold the gate" }),
          el("p", { text: log })
        ]),
        el("div", {}, [
          el("div", { class: "gatebar", role: "meter", "aria-valuemin": "0", "aria-valuemax": String(battle.gateMax), "aria-valuenow": String(Math.max(0, battle.gateHp)), "aria-label": "Gate integrity" }, [
            el("span", { style: "width:" + ratio + "%" })
          ]),
          el("p", { class: "muted", text: "Gate integrity " + Math.max(0, battle.gateHp) + " / " + battle.gateMax })
        ]),
        el("div", { class: "lanes" }, lanes),
        el("div", { class: "row" }, owned.map(function (id) {
          var specAbility = catalog[id];
          var cool = battle.cooldowns[id] > 0;
          return el("button", {
            class: "btn ability" + (selected === id ? "" : " secondary"),
            type: "button",
            disabled: battle.status !== "ongoing" || cool ? "disabled" : null,
            text: specAbility.name + (cool ? " (" + battle.cooldowns[id] + ")" : ""),
            onClick: function () {
              selected = id;
              if (!specAbility.lane) {
                tick({ ability: id });
                arm();
              } else {
                log = "Choose a lane for " + specAbility.name + ".";
                paint();
              }
            }
          });
        })),
        el("div", { class: "row" }, [
          el("button", { class: "btn secondary", type: "button", text: "Retreat", onClick: function () {
            if (battle.status === "ongoing") {
              battle.status = "lost";
              finish();
              log = "You retreated with the waves you had already cleared. " + log;
              paint();
            }
          } }),
          el("button", { class: "btn", type: "button", text: "Return to the castle", onClick: function () { stop(); spec.onExit(spec.result); } })
        ])
      ]));
    }

    paint();
    arm();
    return { destroy: stop };
  }

  AOT.castle = { mountMap: mountMap, mountDefense: mountDefense };
})(typeof globalThis !== "undefined" ? globalThis : this);
