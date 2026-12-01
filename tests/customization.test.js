const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const rules = require("../js/rules.js");

const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, "../assets/characters/presets/presets.json"), "utf8"));

test("gender labels read Male and Female while save ids stay male and female", () => {
  assert.equal(rules.presentationLabel("male"), "Male");
  assert.equal(rules.presentationLabel("female"), "Female");
  assert.equal(rules.presentationLabel("other"), "");
  const male = rules.createSave({ name: "Ada", presentation: "male", look: "male-01" });
  const female = rules.createSave({ name: "Bo", presentation: "female", look: "female-01" });
  assert.equal(male.presentation, "male");
  assert.equal(female.presentation, "female");
  assert.equal(male.look, "male-01");
  assert.equal(female.look, "female-01");

  const root = path.join(__dirname, "..");
  const hits = [];
  function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      if (name === "node_modules" || name === ".git") continue;
      const full = path.join(dir, name);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (/\.(js|md|html|css|json)$/.test(name)) {
        const text = fs.readFileSync(full, "utf8").toLowerCase();
        const banned = ["young " + "man", "young " + "woman"];
        if (banned.some((phrase) => text.includes(phrase))) hits.push(path.relative(root, full));
      }
    }
  }
  walk(root);
  assert.deepEqual(hits, []);
  const game = fs.readFileSync(path.join(root, "js/game.js"), "utf8");
  assert.match(game, /aria-label": "Gender"/);
  assert.match(game, /presentationLabel\("male"\)/);
  assert.match(game, /presentationLabel\("female"\)/);
  assert.match(game, /"aria-label": label/);
});

test("painted presets match the approved catalog", () => {
  const shipped = rules.characterPresets();
  assert.equal(shipped.length, 14);
  assert.equal(shipped.filter((item) => item.gender === "male").length, 7);
  assert.equal(shipped.filter((item) => item.gender === "female").length, 7);
  catalog.presets.forEach((item) => {
    const found = rules.presetById(item.id);
    assert.ok(found, item.id);
    assert.equal(found.gender, item.gender);
    assert.equal(found.skin, item.skin);
    assert.equal(found.hair, item.hair);
    assert.equal(fs.existsSync(path.join(__dirname, "../assets/characters/layers/bodies", item.id + ".webp")), true);
  });
});

test("new saves store a preset id", () => {
  const save = rules.createSave({ name: "Ada", presentation: "female", look: "female-04" });
  assert.equal(save.look, "female-04");
  assert.equal(rules.presetLabel(rules.presetById(save.look)), "Olive skin, black hair");
});

test("old svg looks migrate to the closest painting", () => {
  const legacy = {
    version: 1,
    name: "Jordan",
    presentation: "male",
    xp: 360,
    stats: { faith: 1, wisdom: 1, courage: 1, knowledge: 1 },
    history: [{ id: "old", part: 1, correct: true, replay: false, ts: 1 }],
    look: { skin: "olive", hair: "dark-brown", hairStyle: "short", eyes: "brown", cape: "navy" }
  };
  assert.equal(rules.validateSave(legacy), "");
  rules.migrateSave(legacy);
  assert.equal(legacy.xp, 360);
  assert.equal(legacy.history.length, 1);
  assert.equal(legacy.look, "male-04");
  assert.equal(rules.presetLabel(rules.presetById(legacy.look)), "Olive skin, dark brown hair");
});

test("a missing or mismatched look falls back without dropping the save", () => {
  const bare = { version: 1, name: "Cy", presentation: "female", stats: { faith: 1, wisdom: 1, courage: 1, knowledge: 1 } };
  rules.migrateSave(bare);
  assert.equal(bare.look, "female-01");
  assert.equal(rules.normalizeLook("male-06", "female"), "female-06");
  assert.equal(rules.normalizeLook({ skin: "deep", hair: "gray" }, "male"), "male-06");
});

test("random looks stay inside the chosen gender", () => {
  const rng = rules.makeRng(11);
  for (let i = 0; i < 20; i++) {
    ["male", "female"].forEach((presentation) => {
      const id = rules.randomLook(presentation, rng);
      const preset = rules.presetById(id);
      assert.equal(preset.gender, presentation);
    });
  }
});

test("new saves default the cloak and keep the gender ids", () => {
  const save = rules.createSave({ name: "Ada", presentation: "female", look: "female-02" });
  assert.equal(save.presentation, "female");
  assert.equal(save.cloakStyle, "cape");
  assert.equal(save.cloakColor, "royal-blue");
  const chosen = rules.createSave({
    name: "Bo",
    presentation: "male",
    look: "male-03",
    cloakStyle: "hooded",
    cloakColor: "forest-green"
  });
  assert.equal(chosen.presentation, "male");
  assert.equal(chosen.look, "male-03");
  assert.equal(chosen.cloakStyle, "hooded");
  assert.equal(chosen.cloakColor, "forest-green");
  const junk = rules.createSave({ name: "Cy", presentation: "male", cloakStyle: "navy", cloakColor: "orange" });
  assert.equal(junk.cloakStyle, "cape");
  assert.equal(junk.cloakColor, "royal-blue");
});

test("old saves gain a cape and royal blue without losing progress", () => {
  const legacy = {
    version: 1,
    name: "Ada",
    presentation: "male",
    look: "male-02",
    xp: 120,
    stats: { faith: 1, wisdom: 1, courage: 1, knowledge: 1 }
  };
  assert.equal(rules.validateSave(legacy), "");
  rules.migrateSave(legacy);
  assert.equal(legacy.xp, 120);
  assert.equal(legacy.look, "male-02");
  assert.equal(legacy.presentation, "male");
  assert.equal(legacy.cloakStyle, "cape");
  assert.equal(legacy.cloakColor, "royal-blue");

  const kept = {
    version: 1,
    name: "Bo",
    presentation: "female",
    look: "female-06",
    cloakStyle: "hooded",
    cloakColor: "burgundy",
    stats: { faith: 1, wisdom: 1, courage: 1, knowledge: 1 }
  };
  rules.migrateSave(kept);
  assert.equal(kept.cloakStyle, "hooded");
  assert.equal(kept.cloakColor, "burgundy");
  assert.equal(kept.look, "female-06");

  const unknown = Object.assign({}, kept, { cloakStyle: "scarf", cloakColor: "navy" });
  rules.migrateSave(unknown);
  assert.equal(unknown.cloakStyle, "cape");
  assert.equal(unknown.cloakColor, "royal-blue");
});

test("helmet and sabatons are equip-gated layers", () => {
  assert.deepEqual(rules.portraitEquip({}), { helmet: false, sabatons: false });
  assert.deepEqual(rules.portraitEquip({ belt: true, breastplate: true, shield: true, sword: true }), { helmet: false, sabatons: false });
  assert.deepEqual(rules.portraitEquip({ helmet: true }), { helmet: true, sabatons: false });
  assert.deepEqual(rules.portraitEquip({ feet: true }), { helmet: false, sabatons: true });
  assert.deepEqual(rules.portraitEquip({}, { helmet: true, sabatons: true }), { helmet: true, sabatons: true });

  const bare = rules.portraitPlan({ look: "female-03", cloakStyle: "hooded", cloakColor: "crimson" });
  assert.deepEqual(bare.layers.map((layer) => layer.role), ["cloak-back", "body", "cloak-front"]);
  assert.equal(bare.helmet, false);
  assert.equal(bare.sabatons, false);
  assert.equal(bare.layers[0].src, "assets/characters/layers/cloaks/hooded/crimson/female-03-back.webp");
  assert.equal(bare.layers[1].src, "assets/characters/layers/bodies/female-03.webp");
  assert.equal(bare.layers[2].src, "assets/characters/layers/cloaks/hooded/crimson/female-03-front.webp");

  const feetOnly = rules.portraitPlan({ look: "male-05", sabatons: true });
  assert.deepEqual(feetOnly.layers.map((layer) => layer.role), ["cloak-back", "body", "cloak-front", "sabatons"]);
  assert.equal(feetOnly.cloakStyle, "cape");
  assert.equal(feetOnly.cloakColor, "royal-blue");

  const armed = rules.portraitPlan({ look: "male-02", helmet: true, sabatons: true, cloakStyle: "cape", cloakColor: "charcoal" });
  assert.deepEqual(armed.layers.map((layer) => layer.role), ["cloak-back", "body", "hair-hide", "cloak-front", "sabatons", "helmet"]);
  assert.equal(armed.layers[2].src, "assets/characters/layers/masks/hair-hide/male-02.webp");
  assert.equal(armed.layers[4].src, "assets/characters/layers/sabatons/male-02.webp");
  assert.equal(armed.layers[5].src, "assets/characters/layers/helmets/male-02.webp");
  armed.layers.forEach((layer) => {
    assert.equal(layer.src.endsWith(".webp"), true);
    assert.equal(layer.src.includes(".png"), false);
    assert.equal(layer.src.includes("combined"), false);
  });
});

test("every approved look has body, cloak, helmet, sabaton, and hair-hide files", () => {
  const root = path.join(__dirname, "../assets/characters/layers");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "layers.json"), "utf8"));
  assert.deepEqual(catalog.cloak_styles, ["cape", "hooded"]);
  assert.deepEqual(catalog.cloak_colors, rules.cloakColors());
  catalog.presets.forEach((item) => {
    const plan = rules.portraitPlan({
      look: item.id,
      cloakStyle: "hooded",
      cloakColor: "burgundy",
      helmet: true,
      sabatons: true
    });
    plan.layers.forEach((layer) => {
      assert.equal(fs.existsSync(path.join(__dirname, "..", layer.src)), true, layer.src);
    });
    ["cape", "hooded"].forEach((style) => {
      rules.cloakColors().forEach((color) => {
        ["front", "back"].forEach((side) => {
          const png = item[style][color][side];
          assert.equal(typeof png, "string");
          assert.equal(png.endsWith(".png"), true);
          const webp = rules.layerFile(png);
          assert.equal(webp.endsWith(".webp"), true);
          assert.equal(fs.existsSync(path.join(__dirname, "..", webp)), true, webp);
        });
        assert.equal(fs.existsSync(path.join(root, "cloaks", style, color, item.id + ".webp")), false);
      });
    });
    [item.body, item.helmet, item.hair_hide, item.sabatons].forEach((png) => {
      assert.equal(fs.existsSync(path.join(__dirname, "..", rules.layerFile(png))), true, png);
    });
  });
});

test("a preset id survives a save round trip", () => {
  const save = rules.createSave({ name: "Bo", presentation: "female", seed: 4, look: "female-02" });
  const restored = JSON.parse(JSON.stringify(save));
  rules.migrateSave(restored);
  assert.equal(restored.look, "female-02");
  assert.equal(restored.presentation, "female");
});
