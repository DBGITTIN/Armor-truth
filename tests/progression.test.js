const test = require("node:test");
const assert = require("node:assert/strict");
const rules = require("../js/rules.js");

function mapping() {
  return {
    pacing: {
      tiers: rules.defaultTiers(),
      masteryPerPart: 2,
      foundationStones: 2,
      skillPointsPerLevel: 2,
      statCap: 8
    },
    armor: [
      { id: "belt", name: "Belt of Truth", parts: [1], threshold: 5, bonus: { type: "xp-mult", value: 1.15 } },
      { id: "breastplate", name: "Breastplate of Righteousness", parts: [4], threshold: 5, bonus: { type: "defense-gate", value: 2 } },
      { id: "feet", name: "Feet of the Gospel of Peace", parts: [10], threshold: 5, bonus: { type: "visitor-mult", value: 1.5 } },
      { id: "shield", name: "Shield of Faith", parts: [5, 11], threshold: 5, bonus: { type: "retry-part", parts: [5, 11] } },
      { id: "helmet", name: "Helmet of Salvation", parts: [7, 8], threshold: 5, bonus: { type: "hint-parts", parts: [7, 8] } },
      { id: "sword", name: "Sword of the Spirit", parts: [6], threshold: 5, bonus: { type: "trim-choices", count: 2 } }
    ]
  };
}

function answer(save, part, id, correct) {
  return rules.scoreAnswer(save, {
    id: id,
    part: part,
    type: "quiz",
    difficulty: 1,
    stat: "wisdom",
    sourceConcept: "test"
  }, { correct: !!correct, ratio: correct ? 1 : 0 }, mapping());
}

test("xp curve reaches level 2 at 60 and level 5 at 360", () => {
  assert.equal(rules.levelFromXp(0).level, 1);
  assert.equal(rules.levelFromXp(59).level, 1);
  assert.equal(rules.levelFromXp(60).level, 2);
  assert.equal(rules.xpRequiredForLevel(5), 360);
  assert.equal(rules.levelFromXp(360).level, 5);
  assert.equal(rules.levelFromXp(359).level, 4);
});

test("tier gate clamps xp and then releases the next tier", () => {
  const save = rules.createSave({ name: "Ada", presentation: "female", seed: 3 });
  const map = mapping();
  const first = rules.grantXp(save, 5000, map);
  assert.equal(save.xp, 360);
  assert.equal(rules.effectiveLevel(save, map), 5);
  assert.equal(first.clamped, true);
  assert.equal(save.foundationGranted, true);
  assert.equal(save.stones, 2);
  assert.equal(save.unspent, 8);
  assert.equal(rules.capstoneStatus(save, 1, map, 14).state, "locked");
  for (let i = 0; i < 4; i++) answer(save, 1, "gate-" + i, true);
  assert.equal(rules.capstoneStatus(save, 1, map, 14).state, "ready");
  rules.passCapstone(save, 1, map, { correct: 4, total: 5 });
  assert.equal(rules.levelCap(save, map), 10);
  assert.ok(rules.effectiveLevel(save, map) >= 5);
  assert.ok(rules.effectiveLevel(save, map) < 10);
});

test("cannot reach level 20 without the final capstone", () => {
  const save = rules.createSave({ name: "Bo", presentation: "male", seed: 1 });
  const map = mapping();
  save.capstones = {
    "1": { passed: true, at: 1 },
    "2": { passed: true, at: 2 },
    "3": { passed: true, at: 3 }
  };
  rules.grantXp(save, 99999, map);
  assert.equal(rules.effectiveLevel(save, map), 19);
  assert.equal(rules.levelCap(save, map), 19);
  rules.passCapstone(save, 4, map, { correct: 7, total: 8 });
  assert.equal(rules.effectiveLevel(save, map), 20);
});

test("armor requires five unique correct answers and ignores replays", () => {
  const save = rules.createSave({ name: "Cy", presentation: "male", seed: 2 });
  const map = mapping();
  for (let i = 0; i < 4; i++) answer(save, 1, "belt-" + i, true);
  assert.equal(rules.armorProgress(save, map)[0].earned, false);
  answer(save, 1, "belt-0", true);
  assert.equal(rules.armorProgress(save, map)[0].correct, 4);
  rules.scoreAnswer(save, { id: "belt-replay", part: 1, type: "quiz", difficulty: 1, replay: true }, { correct: true, ratio: 1 }, map);
  assert.equal(rules.armorProgress(save, map)[0].correct, 4);
  answer(save, 1, "belt-4", false);
  assert.equal(rules.armorProgress(save, map)[0].correct, 4);
  const earned = answer(save, 1, "belt-5", true);
  assert.equal(rules.armorProgress(save, map)[0].earned, true);
  assert.deepEqual(earned.armorEarned, ["belt"]);
});

test("shield counts parts 5 and 11 together", () => {
  const save = rules.createSave({ name: "Di", presentation: "female", seed: 4 });
  const map = mapping();
  for (let i = 0; i < 3; i++) answer(save, 5, "s-" + i, true);
  for (let i = 0; i < 2; i++) answer(save, 11, "d-" + i, true);
  const shield = rules.armorProgress(save, map).find((p) => p.id === "shield");
  assert.equal(shield.correct, 5);
  assert.equal(shield.earned, true);
});

test("skill points respect the cap and the unspent pool", () => {
  const save = rules.createSave({ name: "Ed", presentation: "male", seed: 5 });
  const map = mapping();
  assert.equal(rules.allocateStat(save, "faith", map).ok, false);
  save.unspent = 2;
  assert.equal(rules.allocateStat(save, "faith", map).ok, true);
  save.stats.faith = 8;
  assert.equal(rules.allocateStat(save, "faith", map).reason, "cap");
  assert.equal(rules.allocateStat(save, "charm", map).reason, "stat");
});

test("names accept letters, spaces, apostrophes, and hyphens", () => {
  assert.equal(rules.validName("Ada"), true);
  assert.equal(rules.validName("O'Neil"), true);
  assert.equal(rules.validName("Ann-Marie"), true);
  assert.equal(rules.validName(" Li "), true);
  assert.equal(rules.validName(""), false);
  assert.equal(rules.validName("nope!"), false);
  assert.equal(rules.validName("this name is far too long"), false);
});

test("library overlay patches by id and can add entries", () => {
  const base = {
    items: [
      { id: "verse-eph-6-14", libraryId: null, verified: false, text: "PENDING_LIBRARY", part: 1, type: "verse", answers: [] }
    ],
    parts: [{ id: "part-12", title: "Worldviews and Other Faiths", provisional: true }],
    rooms: [],
    visitors: [],
    capstones: [],
    defenseEnemies: [],
    stats: [],
    mapping: { armor: [{ id: "belt", threshold: 5 }], rooms: [], pacing: { foundationStones: 2 } }
  };
  const applied = rules.applyLibrary(base, {
    schemaVersion: 1,
    entries: [
      { id: "verse-eph-6-14", libraryId: "LIB-14", verified: true, text: "LIBRARY TEXT", answers: ["truth"] },
      { id: "quiz-new", libraryId: "LIB-99", verified: true, part: 2, type: "quiz", prompt: "New", choices: ["a"], answerIndex: 0 }
    ],
    parts: [{ id: "part-12", title: "From the library", provisional: false, verified: true }]
  });
  assert.equal(applied.ok, true);
  assert.equal(applied.data.items[0].text, "LIBRARY TEXT");
  assert.equal(applied.data.items[0].libraryId, "LIB-14");
  assert.equal(applied.data.items[0].verified, true);
  assert.equal(applied.data.items.length, 2);
  assert.deepEqual(applied.report.added, ["quiz-new"]);
  assert.equal(applied.data.parts[0].title, "From the library");
  assert.equal(rules.applyLibrary(base, { schemaVersion: 2 }).ok, false);
});

test("verse placeholders are not playable and are not selected", () => {
  const items = [
    { id: "verse-1", type: "verse", text: "PENDING_LIBRARY", answers: [], part: 1, prompt: "x" },
    { id: "quiz-1", type: "quiz", prompt: "Q", choices: ["a", "b"], answerIndex: 0, part: 1, difficulty: 1 }
  ];
  assert.equal(rules.isPlayable(items[0]), false);
  assert.equal(rules.isPlayable(items[1]), true);
  const picked = rules.selectItems(items, { count: 3, rng: rules.makeRng(1), types: ["verse", "quiz"] });
  assert.deepEqual(picked.map((item) => item.id), ["quiz-1"]);
});

test("comeback grading gives partial credit only to a mixed reply", () => {
  const item = { type: "comeback", options: [{ quality: "best" }, { quality: "mixed" }, { quality: "poor" }] };
  assert.equal(rules.gradeItem(item, 0).correct, true);
  assert.equal(rules.gradeItem(item, 1).ratio, 0.5);
  assert.equal(rules.gradeItem(item, 1).correct, false);
  assert.equal(rules.gradeItem(item, 2).ratio, 0);
});

test("room upgrades spend stones and grant one hint at level 3", () => {
  const save = rules.createSave({ name: "Fay", presentation: "female", seed: 8 });
  const map = mapping();
  rules.grantXp(save, 60, map);
  const rule = { id: "room-hall", part: 1, minLevel: 2, minPartCorrect: 0, upgradeCosts: [0, 2, 6] };
  assert.equal(rules.roomView(save, rule, map).unlocked, true);
  assert.equal(rules.roomView(save, rule, map).level, 1);
  const up = rules.upgradeRoom(save, rule, map);
  assert.equal(up.ok, true);
  assert.equal(up.level, 2);
  assert.equal(save.stones, 0);
  save.stones = 6;
  const up2 = rules.upgradeRoom(save, rule, map);
  assert.equal(up2.hintGranted, 1);
  assert.equal(save.hints, 1);
  assert.equal(rules.trainStat(save, "room-hall", "wisdom", map).ok, true);
  assert.equal(rules.trainStat(save, "room-hall", "wisdom", map).reason, "already");
});

test("a careful defender holds the gate and idleness loses it", () => {
  const won = rules.createDefense({ rng: rules.makeRng(9), waveCount: 3 });
  let guard = 0;
  while (won.status === "ongoing" && guard < 500) {
    const action = rules.suggestDefenseAction(won, ["truth"]);
    const step = rules.stepDefense(won, action);
    if (step.rejected) rules.stepDefense(won, null);
    guard++;
  }
  assert.equal(won.status, "won");
  const lost = rules.createDefense({ rng: rules.makeRng(9), waveCount: 3 });
  guard = 0;
  while (lost.status === "ongoing" && guard < 200) {
    rules.stepDefense(lost, null);
    guard++;
  }
  assert.equal(lost.status, "lost");
});

test("rejected abilities do not advance the wave", () => {
  const state = rules.createDefense({ rng: rules.makeRng(1), waveCount: 1 });
  const step = rules.stepDefense(state, { ability: "truth", lane: 0 });
  assert.equal(step.rejected, true);
  assert.equal(state.tick, 0);
});

test("mastery requires every part", () => {
  const save = rules.createSave({ name: "Gil", presentation: "male", seed: 1 });
  const map = mapping();
  for (let part = 1; part <= 13; part++) {
    answer(save, part, "m-" + part + "-a", true);
    answer(save, part, "m-" + part + "-b", true);
  }
  const status = rules.masteryStatus(save, 14, map);
  assert.equal(status.met, false);
  assert.deepEqual(status.missing, [14]);
});
