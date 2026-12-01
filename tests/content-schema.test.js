const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const rules = require("../js/rules.js");

const rootDir = path.join(__dirname, "..");
const contentDir = path.join(rootDir, "content");

function loadContent() {
  const context = { console };
  context.globalThis = context;
  vm.createContext(context);
  const files = fs.readdirSync(contentDir).filter((name) => name.endsWith(".js")).sort();
  const ordered = ["prelude.js"].concat(files.filter((name) => name !== "prelude.js"));
  ordered.forEach((name) => {
    const code = fs.readFileSync(path.join(contentDir, name), "utf8");
    try {
      vm.runInContext(code, context, { filename: name });
    } catch (error) {
      throw new Error(name + ": " + error.message);
    }
  });
  return context.AOT_DATA;
}

const data = loadContent();
const items = data.items;

test("content files load and cover every part", () => {
  assert.equal(data.parts.length, 14);
  assert.ok(items.length >= 250, "expected at least 250 challenge items, got " + items.length);
  for (let part = 1; part <= 14; part++) {
    const count = items.filter((item) => item.part === part && item.type !== "verse").length;
    assert.ok(count >= 8, "part " + part + " has only " + count + " non-verse items");
  }
});

test("source items are unverified, keyed, and free of prohibited wording", () => {
  const ids = new Set();
  const typeCounts = {};
  items.forEach((item) => {
    assert.equal(typeof item.id, "string");
    assert.equal(ids.has(item.id), false, "duplicate " + item.id);
    ids.add(item.id);
    assert.equal(item.libraryId, null, item.id);
    assert.equal(item.verified, false, item.id);
    assert.equal(typeof item.part, "number", item.id);
    assert.ok(item.part >= 1 && item.part <= 14, item.id);
    assert.equal(typeof item.sourceConcept, "string", item.id);
    assert.ok(item.sourceConcept.length > 1, item.id);
    typeCounts[item.type] = (typeCounts[item.type] || 0) + 1;
    if (item.type === "verse") {
      assert.equal(item.text, "PENDING_LIBRARY", item.id);
      assert.equal(item.answers.length, 0);
      assert.equal(rules.isPlayable(item), false);
    }
    if (item.type === "comeback") {
      assert.equal(item.draft, true, item.id);
      assert.match(item.explanation, /DRAFT/);
    }
    if (item.type === "match" && /^(emet|aletheia|katartizo|syneidesis|yatsar)$/i.test(item.term)) {
      assert.equal(item.draft, true, item.id);
      assert.match(item.definition, /^DRAFT GLOSS/);
    }
  });
  assert.ok(typeCounts.quiz >= 70);
  assert.ok(typeCounts.truefalse >= 28);
  assert.ok(typeCounts.comeback >= 24);
  assert.ok(typeCounts.match >= 32);
  assert.ok(typeCounts.logic >= 20);
  assert.ok(typeCounts.verse >= 16);
  assert.ok(typeCounts.design >= 20);
  const hits = rules.scanProhibited(data);
  assert.deepEqual(hits, [], JSON.stringify(hits.slice(0, 5), null, 2));
});

test("part titles and armor mapping are explicit and provisional where required", () => {
  const byNumber = Object.fromEntries(data.parts.map((part) => [part.number, part]));
  assert.equal(byNumber[1].title, "Truth and Logic");
  assert.equal(byNumber[12].provisional, true);
  assert.equal(byNumber[13].provisional, true);
  assert.match(byNumber[12].titleSource, /ASSUMPTION/);
  assert.match(byNumber[13].titleSource, /ASSUMPTION/);
  assert.equal(data.mapping.verified, false);
  assert.equal(data.mapping.libraryId, null);
  assert.equal(data.mapping.armor.length, 6);
  assert.equal(JSON.stringify(data.mapping.armor.map((piece) => piece.parts)), JSON.stringify([[1], [4], [10], [5, 11], [8, 7], [6]]));
  assert.equal(data.mapping.rooms.length, 14);
  data.parts.forEach((part) => {
    assert.equal(part.verified, false);
    assert.equal(part.libraryId, null);
  });
});

test("playable pool is large enough for fresh rounds", () => {
  const playable = items.filter(rules.isPlayable);
  assert.ok(playable.length >= 200, "playable " + playable.length);
  const rng = rules.makeRng(42);
  const first = rules.selectItems(playable, { count: 8, rng, maxDifficulty: 2, recentIds: [] }).map((item) => item.id);
  const second = rules.selectItems(playable, { count: 8, rng: rules.makeRng(42), maxDifficulty: 2, recentIds: first });
  const overlap = second.filter((id) => first.includes(id));
  assert.ok(overlap.length < 8);
});
