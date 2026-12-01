/**
 * Pure game rules. No DOM. Safe to require() from Node tests.
 * Pacing numbers are read from mapping.pacing when provided, so the
 * author can retune the game from content/mapping.js.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.AOT = root.AOT || {};
  root.AOT.rules = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var THEOLOGY_BANS = [
    /\btrinity\b/i,
    /\btriune\b/i,
    /\bthree persons\b/i,
    /\bgod the son\b/i,
    /\bsecond person\b/i,
    /\bthird person\b/i,
    /\bfirst person of the godhead\b/i
  ];

  var KJV_SENTENCE_BANS = [
    /in the beginning god created the heaven/i,
    /for god so loved the world/i,
    /having your loins girt about/i,
    /faith is the substance of things hoped for/i,
    /all scripture is given by inspiration/i,
    /and the word was made flesh/i,
    /the lord is my shepherd/i,
    /thou shalt love the lord thy god/i,
    /dwelleth all the fulness of the godhead/i,
    /dwells all the fullness of the godhead/i
  ];

  function defaultPacing() {
    return {
      maxLevel: 20,
      skillPointsPerLevel: 2,
      statCap: 8,
      foundationStones: 2,
      xpByDifficulty: { 1: 30, 2: 40, 3: 52, 4: 66 },
      replayXpRatio: 0.5,
      matchXpRatio: 0.45,
      statXpPerPoint: 0.02,
      masteryPerPart: 2,
      defenseGateHp: 16,
      defenseLeakDamage: 2,
      defensePath: 8
    };
  }

  function defaultTiers() {
    return [
      { id: 1, name: "Squire", minLevel: 1, maxLevel: 5, challengesRequired: 4, questionCount: 5, passCount: 4 },
      { id: 2, name: "Defender", minLevel: 6, maxLevel: 10, challengesRequired: 6, questionCount: 5, passCount: 4 },
      { id: 3, name: "Contender", minLevel: 11, maxLevel: 15, challengesRequired: 8, questionCount: 6, passCount: 5 },
      { id: 4, name: "Armor-Bearer", minLevel: 16, maxLevel: 20, challengesRequired: 10, questionCount: 8, passCount: 7 }
    ];
  }

  function pacingOf(mapping) {
    var base = defaultPacing();
    var incoming = mapping && mapping.pacing ? mapping.pacing : {};
    var merged = Object.assign({}, base, incoming);
    if (incoming.xpByDifficulty) merged.xpByDifficulty = Object.assign({}, base.xpByDifficulty, incoming.xpByDifficulty);
    merged.tiers = (incoming.tiers && incoming.tiers.length) ? incoming.tiers : defaultTiers();
    return merged;
  }

  function xpToAdvance(level, mapping) {
    var pacing = pacingOf(mapping);
    if (level < 1 || level >= pacing.maxLevel) return 0;
    if (pacing.xpToNext && pacing.xpToNext[level] != null) return pacing.xpToNext[level];
    return 40 + 20 * level;
  }

  function xpRequiredForLevel(level, mapping) {
    var sum = 0;
    for (var l = 1; l < level; l++) sum += xpToAdvance(l, mapping);
    return sum;
  }

  function levelFromXp(xp, mapping) {
    var pacing = pacingOf(mapping);
    var level = 1;
    var pool = Math.max(0, xp || 0);
    while (level < pacing.maxLevel) {
      var need = xpToAdvance(level, mapping);
      if (pool < need) {
        return { level: level, xpIntoLevel: pool, xpForNext: need };
      }
      pool -= need;
      level += 1;
    }
    return { level: pacing.maxLevel, xpIntoLevel: pool, xpForNext: 0 };
  }

  function highestOpenTier(save) {
    var tier = 1;
    var caps = save.capstones || {};
    if (caps["1"] && caps["1"].passed) tier = 2;
    if (caps["2"] && caps["2"].passed) tier = 3;
    if (caps["3"] && caps["3"].passed) tier = 4;
    return tier;
  }

  function levelCap(save, mapping) {
    var pacing = pacingOf(mapping);
    var open = highestOpenTier(save);
    var tiers = pacing.tiers;
    var current = tiers[open - 1] || tiers[0];
    if (open < 4) return current.maxLevel;
    if (save.capstones && save.capstones["4"] && save.capstones["4"].passed) return pacing.maxLevel;
    return 19;
  }

  function effectiveLevel(save, mapping) {
    return Math.min(levelFromXp(save.xp || 0, mapping).level, levelCap(save, mapping));
  }

  function tierForLevel(level, mapping) {
    var tiers = pacingOf(mapping).tiers;
    for (var i = 0; i < tiers.length; i++) {
      if (level <= tiers[i].maxLevel) return tiers[i];
    }
    return tiers[tiers.length - 1];
  }

  function tierById(id, mapping) {
    var tiers = pacingOf(mapping).tiers;
    for (var i = 0; i < tiers.length; i++) if (tiers[i].id === id) return tiers[i];
    return null;
  }

  function syncLevel(save, mapping) {
    var pacing = pacingOf(mapping);
    var cap = levelCap(save, mapping);
    var reached = Math.min(levelFromXp(save.xp || 0, mapping).level, cap);
    if (save.levelAwarded == null) save.levelAwarded = 1;
    var gained = [];
    var per = pacing.skillPointsPerLevel;
    while (save.levelAwarded < reached) {
      save.levelAwarded += 1;
      save.unspent = (save.unspent || 0) + per;
      gained.push(save.levelAwarded);
    }
    var foundation = 0;
    if (save.levelAwarded >= 2 && !save.foundationGranted) {
      save.foundationGranted = true;
      save.stones = (save.stones || 0) + pacing.foundationStones;
      foundation = pacing.foundationStones;
    }
    return { gained: gained, foundation: foundation, level: save.levelAwarded };
  }

  function grantXp(save, amount, mapping) {
    var cap = levelCap(save, mapping);
    var ceiling = xpRequiredForLevel(cap, mapping);
    if ((save.xp || 0) >= ceiling) {
      save.xp = ceiling;
      var held = syncLevel(save, mapping);
      return { xp: 0, clamped: amount > 0, levelsGained: held.gained, foundation: held.foundation, level: held.level };
    }
    var room = ceiling - save.xp;
    var gainedXp = Math.max(0, Math.min(amount, room));
    save.xp += gainedXp;
    var synced = syncLevel(save, mapping);
    return {
      xp: gainedXp,
      clamped: gainedXp < amount,
      levelsGained: synced.gained,
      foundation: synced.foundation,
      level: synced.level
    };
  }

  var CHARACTER_PRESETS = [
    { id: "male-01", gender: "male", skin: "verylight", hair: "auburn" },
    { id: "male-02", gender: "male", skin: "light", hair: "chestnut" },
    { id: "male-03", gender: "male", skin: "medium", hair: "blonde" },
    { id: "male-04", gender: "male", skin: "olive", hair: "darkbrown" },
    { id: "male-05", gender: "male", skin: "brown", hair: "darkbrown" },
    { id: "male-06", gender: "male", skin: "deepbrown", hair: "black" },
    { id: "male-07", gender: "male", skin: "medium", hair: "black" },
    { id: "female-01", gender: "female", skin: "verylight", hair: "darkbrown" },
    { id: "female-02", gender: "female", skin: "light", hair: "blonde" },
    { id: "female-03", gender: "female", skin: "medium", hair: "auburn" },
    { id: "female-04", gender: "female", skin: "olive", hair: "black" },
    { id: "female-05", gender: "female", skin: "brown", hair: "black" },
    { id: "female-06", gender: "female", skin: "deepbrown", hair: "chestnut" },
    { id: "female-07", gender: "female", skin: "light", hair: "chestnut" }
  ];
  var SKIN_WORDS = {
    verylight: "Very light",
    light: "Light",
    medium: "Medium",
    olive: "Olive",
    brown: "Brown",
    deepbrown: "Deep brown"
  };
  var HAIR_WORDS = {
    black: "black",
    darkbrown: "dark brown",
    auburn: "auburn",
    blonde: "blonde",
    chestnut: "chestnut"
  };
  var OLD_SKIN = { porcelain: "verylight", fair: "light", olive: "olive", tan: "medium", brown: "brown", deep: "deepbrown" };
  var OLD_HAIR = { black: "black", "dark-brown": "darkbrown", brown: "chestnut", auburn: "auburn", blonde: "blonde", red: "auburn" };

  function characterPresets(presentation) {
    if (!presentation) return CHARACTER_PRESETS.slice();
    return CHARACTER_PRESETS.filter(function (preset) { return preset.gender === presentation; });
  }

  function presetById(id) {
    for (var i = 0; i < CHARACTER_PRESETS.length; i++) {
      if (CHARACTER_PRESETS[i].id === id) return CHARACTER_PRESETS[i];
    }
    return null;
  }

  function presetLabel(preset) {
    if (!preset) return "Knight";
    return (SKIN_WORDS[preset.skin] || preset.skin) + " skin, " + (HAIR_WORDS[preset.hair] || preset.hair) + " hair";
  }

  function presentationLabel(presentation) {
    if (presentation === "female") return "Female";
    if (presentation === "male") return "Male";
    return "";
  }

  var CLOAK_STYLES = ["cape", "hooded"];
  var CLOAK_COLORS = ["royal-blue", "crimson", "forest-green", "deep-purple", "charcoal", "burgundy"];
  var CLOAK_STYLE_LABELS = { cape: "Cape", hooded: "Hooded" };
  var CLOAK_COLOR_LABELS = {
    "royal-blue": "Royal blue",
    crimson: "Crimson",
    "forest-green": "Forest green",
    "deep-purple": "Deep purple",
    charcoal: "Charcoal",
    burgundy: "Burgundy"
  };
  var CLOAK_SWATCHES = {
    "royal-blue": "#2456b4",
    crimson: "#a3202a",
    "forest-green": "#1e7a3a",
    "deep-purple": "#5c2d86",
    charcoal: "#4a4e55",
    burgundy: "#7a2438"
  };
  var LAYER_ROOT = "assets/characters/layers/";

  function cloakStyles() { return CLOAK_STYLES.slice(); }
  function cloakColors() { return CLOAK_COLORS.slice(); }

  function cloakStyleOf(value) {
    return value === "hooded" ? "hooded" : "cape";
  }

  function cloakColorOf(value) {
    for (var i = 0; i < CLOAK_COLORS.length; i++) {
      if (CLOAK_COLORS[i] === value) return value;
    }
    return "royal-blue";
  }

  function cloakStyleLabel(style) { return CLOAK_STYLE_LABELS[cloakStyleOf(style)]; }
  function cloakColorLabel(color) { return CLOAK_COLOR_LABELS[cloakColorOf(color)]; }
  function cloakSwatch(color) { return CLOAK_SWATCHES[cloakColorOf(color)]; }

  function layerFile(relativePath) {
    return LAYER_ROOT + String(relativePath || "").replace(/^\//, "").replace(/\.png$/i, ".webp");
  }

  function portraitEquip(earned, preview) {
    earned = earned || {};
    preview = preview || {};
    return {
      helmet: !!(preview.helmet || earned.helmet),
      sabatons: !!(preview.sabatons || earned.sabatons || earned.feet)
    };
  }

  function portraitPlan(opts) {
    opts = opts || {};
    var id = opts.look;
    var style = cloakStyleOf(opts.cloakStyle);
    var color = cloakColorOf(opts.cloakColor);
    var helmet = !!opts.helmet;
    var sabatons = !!opts.sabatons;
    var layers = [
      { role: "cloak-back", src: layerFile("cloaks/" + style + "/" + color + "/" + id + "-back.webp") },
      { role: "body", src: layerFile("bodies/" + id + ".webp") }
    ];
    if (helmet) layers.push({ role: "hair-hide", src: layerFile("masks/hair-hide/" + id + ".webp") });
    layers.push({ role: "cloak-front", src: layerFile("cloaks/" + style + "/" + color + "/" + id + "-front.webp") });
    if (sabatons) layers.push({ role: "sabatons", src: layerFile("sabatons/" + id + ".webp") });
    if (helmet) layers.push({ role: "helmet", src: layerFile("helmets/" + id + ".webp") });
    return {
      look: id,
      cloakStyle: style,
      cloakColor: color,
      helmet: helmet,
      sabatons: sabatons,
      width: 864,
      height: 1152,
      layers: layers
    };
  }

  function randomCloak(rng) {
    var roll = rng || Math.random;
    return {
      cloakStyle: CLOAK_STYLES[Math.floor(roll() * CLOAK_STYLES.length) % CLOAK_STYLES.length],
      cloakColor: CLOAK_COLORS[Math.floor(roll() * CLOAK_COLORS.length) % CLOAK_COLORS.length]
    };
  }

  function defaultLook(presentation) {
    return presentation === "female" ? "female-01" : "male-01";
  }

  function normalizeLook(look, presentation) {
    var gender = presentation === "female" ? "female" : "male";
    var list = characterPresets(gender);
    if (typeof look === "string") {
      var named = presetById(look);
      if (named && named.gender === gender) return look;
      if (named) {
        for (var s = 0; s < list.length; s++) if (list[s].skin === named.skin) return list[s].id;
      }
      return list[0].id;
    }
    if (look && typeof look === "object") {
      var skin = OLD_SKIN[look.skin] || null;
      var hair = OLD_HAIR[look.hair] || null;
      var both = null;
      var skinOnly = null;
      var hairOnly = null;
      for (var i = 0; i < list.length; i++) {
        if (skin && hair && list[i].skin === skin && list[i].hair === hair) both = list[i];
        if (skin && list[i].skin === skin && !skinOnly) skinOnly = list[i];
        if (hair && list[i].hair === hair && !hairOnly) hairOnly = list[i];
      }
      if (both) return both.id;
      if (skinOnly) return skinOnly.id;
      if (hairOnly) return hairOnly.id;
    }
    return list[0].id;
  }

  function randomLook(presentation, rng) {
    var roll = rng || Math.random;
    var list = characterPresets(presentation === "female" ? "female" : "male");
    return list[Math.floor(roll() * list.length) % list.length].id;
  }

  function migrateSave(data) {
    if (!data || typeof data !== "object") return data;
    if (data.presentation === "female" || data.presentation === "male") {
      data.look = normalizeLook(data.look, data.presentation);
    }
    data.cloakStyle = cloakStyleOf(data.cloakStyle);
    data.cloakColor = cloakColorOf(data.cloakColor);
    return data;
  }

  function createSave(opts) {
    opts = opts || {};
    var presentation = opts.presentation === "female" ? "female" : "male";
    return {
      version: 1,
      name: String(opts.name || "").trim(),
      presentation: presentation,
      look: normalizeLook(opts.look, presentation),
      cloakStyle: cloakStyleOf(opts.cloakStyle),
      cloakColor: cloakColorOf(opts.cloakColor),
      castleName: "Truth Castle",
      xp: 0,
      levelAwarded: 1,
      unspent: 0,
      stats: { faith: 1, wisdom: 1, courage: 1, knowledge: 1 },
      capstones: {},
      history: [],
      stones: 0,
      foundationGranted: false,
      roomLevels: {},
      trainingDone: {},
      visitorsDone: {},
      hintRooms: {},
      hints: 0,
      recentIds: [],
      seed: opts.seed == null ? 1 : (opts.seed >>> 0),
      rngCount: 0,
      clock: 0,
      createdAt: new Date().toISOString(),
      seenIntro: false,
      defenseClears: 0,
      bestDefenseWave: 0
    };
  }

  function validName(name) {
    var t = String(name || "").trim();
    if (t.length < 1 || t.length > 18) return false;
    return /^[\p{L}][\p{L} '\-]{0,17}$/u.test(t);
  }

  function allocateStat(save, stat, mapping) {
    var pacing = pacingOf(mapping);
    var allowed = { faith: 1, wisdom: 1, courage: 1, knowledge: 1 };
    if (!allowed[stat]) return { ok: false, reason: "stat" };
    if ((save.unspent || 0) < 1) return { ok: false, reason: "points" };
    if ((save.stats[stat] || 1) >= pacing.statCap) return { ok: false, reason: "cap" };
    save.stats[stat] += 1;
    save.unspent -= 1;
    return { ok: true, value: save.stats[stat], unspent: save.unspent };
  }

  function uniqueCorrectCount(save, parts) {
    var set = {};
    (parts || []).forEach(function (p) { set[p] = true; });
    var seen = {};
    var n = 0;
    (save.history || []).forEach(function (h) {
      if (!h.correct || h.replay) return;
      if (!set[h.part]) return;
      if (seen[h.id]) return;
      seen[h.id] = true;
      n += 1;
    });
    return n;
  }

  function armorProgress(save, mapping) {
    var pieces = (mapping && mapping.armor) || [];
    return pieces.map(function (piece) {
      var correct = uniqueCorrectCount(save, piece.parts || []);
      return {
        id: piece.id,
        name: piece.name,
        parts: piece.parts,
        threshold: piece.threshold,
        correct: correct,
        earned: correct >= piece.threshold,
        bonus: piece.bonus,
        bonusSummary: piece.bonusSummary,
        defenseAbility: piece.defenseAbility,
        verseRef: piece.verseRef
      };
    });
  }

  function earnedMap(save, mapping) {
    var map = {};
    armorProgress(save, mapping).forEach(function (p) { map[p.id] = p.earned; });
    return map;
  }

  function xpFor(item, save, mapping) {
    var pacing = pacingOf(mapping);
    var diff = item.difficulty || 1;
    var xp = pacing.xpByDifficulty[diff] || pacing.xpByDifficulty[String(diff)] || 30;
    if (item.type === "match") xp = Math.round(xp * pacing.matchXpRatio);
    var stat = item.stat;
    if (stat && save.stats && save.stats[stat] > 1) {
      xp += Math.round(xp * pacing.statXpPerPoint * (save.stats[stat] - 1));
    }
    var earned = earnedMap(save, mapping);
    var pieces = (mapping && mapping.armor) || [];
    pieces.forEach(function (piece) {
      if (!earned[piece.id] || !piece.bonus) return;
      if (piece.bonus.type === "xp-mult") xp = Math.round(xp * piece.bonus.value);
    });
    if (item.replay) xp = Math.round(xp * pacing.replayXpRatio);
    return xp;
  }

  function scoreAnswer(save, item, grading, mapping) {
    grading = grading || { correct: false, ratio: 0 };
    var ratio = grading.ratio == null ? (grading.correct ? 1 : 0) : grading.ratio;
    var raw = 0;
    if (ratio > 0) raw = Math.round(xpFor(item, save, mapping) * ratio);
    save.clock = (save.clock || 0) + 1;
    var beforeArmor = earnedMap(save, mapping);
    var grant = grantXp(save, raw, mapping);
    var replay = !!item.replay;
    save.history = save.history || [];
    save.history.push({
      id: item.id,
      part: item.part,
      type: item.type,
      sourceConcept: item.sourceConcept || "",
      correct: !!grading.correct,
      replay: replay,
      ts: save.clock,
      xp: grant.xp
    });
    save.recentIds = [item.id].concat((save.recentIds || []).filter(function (id) { return id !== item.id; })).slice(0, 48);
    var afterArmor = earnedMap(save, mapping);
    var newly = [];
    Object.keys(afterArmor).forEach(function (id) {
      if (afterArmor[id] && !beforeArmor[id]) newly.push(id);
    });
    return {
      xp: grant.xp,
      raw: raw,
      clamped: grant.clamped,
      level: grant.level,
      levelsGained: grant.levelsGained,
      foundation: grant.foundation,
      armorEarned: newly
    };
  }

  function challengesThisTier(save, tierId) {
    var start = 0;
    if (tierId > 1) {
      var prev = save.capstones && save.capstones[String(tierId - 1)];
      start = prev && prev.at ? prev.at : 0;
    }
    return (save.history || []).filter(function (h) { return !h.replay && h.ts > start; }).length;
  }

  function masteryStatus(save, partCount, mapping) {
    var need = pacingOf(mapping).masteryPerPart;
    var missing = [];
    var total = partCount || 14;
    for (var p = 1; p <= total; p++) {
      if (uniqueCorrectCount(save, [p]) < need) missing.push(p);
    }
    return { met: missing.length === 0, missing: missing, required: need };
  }

  function capstoneStatus(save, tierId, mapping, partCount) {
    var tier = tierById(tierId, mapping);
    if (!tier) return { state: "locked", reason: "unknown" };
    if (save.capstones && save.capstones[String(tierId)] && save.capstones[String(tierId)].passed) {
      return { state: "passed", tier: tier };
    }
    if (tierId > highestOpenTier(save)) return { state: "locked", reason: "earlier-tier", tier: tier };
    var reached = levelFromXp(save.xp || 0, mapping).level;
    var needLevel = tierId === 4 ? 19 : tier.maxLevel;
    if (Math.min(reached, levelCap(save, mapping)) < needLevel && reached < needLevel) {
      return { state: "locked", reason: "level", needLevel: needLevel, tier: tier };
    }
    if (effectiveLevel(save, mapping) < needLevel) {
      return { state: "locked", reason: "level", needLevel: needLevel, tier: tier };
    }
    var done = challengesThisTier(save, tierId);
    if (done < tier.challengesRequired) {
      return { state: "locked", reason: "challenges", have: done, need: tier.challengesRequired, tier: tier };
    }
    if (tierId === 4) {
      var mastery = masteryStatus(save, partCount || 14, mapping);
      if (!mastery.met) return { state: "locked", reason: "mastery", mastery: mastery, tier: tier };
    }
    return { state: "ready", tier: tier, have: done, need: tier.challengesRequired };
  }

  function passCapstone(save, tierId, mapping, score) {
    save.capstones = save.capstones || {};
    save.capstones[String(tierId)] = { passed: true, at: save.clock || 0, score: score };
    var pacing = pacingOf(mapping);
    var stones = tierId === 4 ? 8 : 5;
    var bonus = tierId === 4 ? 120 : 80;
    save.stones = (save.stones || 0) + stones;
    var grant = grantXp(save, bonus, mapping);
    if (tierId === 4 && effectiveLevel(save, mapping) < pacing.maxLevel) {
      var need = xpRequiredForLevel(pacing.maxLevel, mapping) - save.xp;
      if (need > 0) grant = grantXp(save, need, mapping);
    }
    return { stones: stones, grant: grant, level: effectiveLevel(save, mapping) };
  }

  function isPlayable(item) {
    if (!item || !item.id || !item.type) return false;
    if (item.type === "verse") {
      if (!item.text || item.text === "PENDING_LIBRARY") return false;
      if (!item.answers || !item.answers.length) return false;
    }
    if (item.type === "match") {
      if (!item.term || !item.definition) return false;
    }
    if (item.type === "comeback") {
      if (!item.theySay || !item.options || item.options.length < 2) return false;
    }
    if (item.type === "quiz" || item.type === "truefalse" || item.type === "logic" || item.type === "design") {
      if (!item.prompt || !item.choices || !item.choices.length) return false;
      if (typeof item.answerIndex !== "number") return false;
    }
    return true;
  }

  function selectItems(items, opts) {
    opts = opts || {};
    var rng = opts.rng || Math.random;
    var count = opts.count || 1;
    var pool = (items || []).filter(isPlayable);
    if (opts.types && opts.types.length) {
      var typeSet = {};
      opts.types.forEach(function (t) { typeSet[t] = true; });
      pool = pool.filter(function (item) { return typeSet[item.type]; });
    }
    if (opts.part) pool = pool.filter(function (item) { return item.part === opts.part; });
    if (opts.parts && opts.parts.length) {
      var pset = {};
      opts.parts.forEach(function (p) { pset[p] = true; });
      pool = pool.filter(function (item) { return pset[item.part]; });
    }
    var maxD = opts.maxDifficulty || 4;
    var minD = opts.minDifficulty || 1;
    var band = pool.filter(function (item) {
      var d = item.difficulty || 1;
      return d >= minD && d <= maxD;
    });
    if (band.length < count) band = pool.filter(function (item) { return (item.difficulty || 1) <= maxD; });
    if (band.length < count) band = pool.slice();
    var exclude = {};
    (opts.excludeIds || []).forEach(function (id) { exclude[id] = true; });
    band = band.filter(function (item) { return !exclude[item.id]; });
    var recent = {};
    (opts.recentIds || []).forEach(function (id) { recent[id] = true; });
    var bag = band.map(function (item) {
      var w = recent[item.id] ? 0.12 : 1;
      if ((item.difficulty || 1) === maxD) w *= 1.35;
      return { item: item, w: w };
    });
    var picked = [];
    while (picked.length < count && bag.length) {
      var total = 0;
      bag.forEach(function (entry) { total += entry.w; });
      var roll = rng() * total;
      var idx = bag.length - 1;
      for (var i = 0; i < bag.length; i++) {
        roll -= bag[i].w;
        if (roll <= 0) { idx = i; break; }
      }
      picked.push(bag[idx].item);
      bag.splice(idx, 1);
    }
    return picked;
  }

  function shuffle(list, rng) {
    var arr = list.slice();
    var random = rng || Math.random;
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function makeRng(seed) {
    var a = seed >>> 0;
    return function rng() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rngForSave(save) {
    var rng = makeRng(save.seed || 1);
    var n = save.rngCount || 0;
    for (var i = 0; i < n; i++) rng();
    return function next() {
      save.rngCount = (save.rngCount || 0) + 1;
      return rng();
    };
  }

  function mergeById(baseList, incoming) {
    if (!incoming) return (baseList || []).map(function (x) { return Object.assign({}, x); });
    var list = (baseList || []).map(function (x) { return Object.assign({}, x); });
    var index = {};
    list.forEach(function (entry, i) { index[entry.id] = i; });
    incoming.forEach(function (entry) {
      if (!entry || typeof entry.id !== "string") return;
      if (index[entry.id] != null) list[index[entry.id]] = Object.assign({}, list[index[entry.id]], entry);
      else {
        index[entry.id] = list.length;
        list.push(Object.assign({}, entry));
      }
    });
    return list;
  }

  function mergeMapping(base, incoming) {
    var next = JSON.parse(JSON.stringify(base || {}));
    if (!incoming) return next;
    if (incoming.armor) next.armor = mergeById(next.armor, incoming.armor);
    if (incoming.rooms) next.rooms = mergeById(next.rooms, incoming.rooms);
    if (incoming.stats) next.stats = mergeById(next.stats, incoming.stats);
    if (incoming.pacing) {
      next.pacing = Object.assign({}, next.pacing || {}, incoming.pacing);
      if (incoming.pacing.tiers) next.pacing.tiers = incoming.pacing.tiers;
      if (incoming.pacing.xpByDifficulty) {
        next.pacing.xpByDifficulty = Object.assign({}, (base.pacing && base.pacing.xpByDifficulty) || {}, incoming.pacing.xpByDifficulty);
      }
    }
    return next;
  }

  function applyLibrary(data, doc) {
    if (!doc || typeof doc !== "object" || Array.isArray(doc)) {
      return { ok: false, error: "Library must be a JSON object." };
    }
    if (doc.schemaVersion !== 1) {
      return { ok: false, error: "Unsupported schemaVersion. Expected 1." };
    }
    var report = { updated: [], added: [], skipped: [] };
    var items = (data.items || []).map(function (item) { return Object.assign({}, item); });
    var index = {};
    items.forEach(function (item, i) { index[item.id] = i; });
    (doc.entries || []).forEach(function (entry) {
      if (!entry || typeof entry.id !== "string" || !entry.id) {
        report.skipped.push("missing id");
        return;
      }
      if (index[entry.id] != null) {
        items[index[entry.id]] = Object.assign({}, items[index[entry.id]], entry);
        report.updated.push(entry.id);
      } else {
        var created = Object.assign({ libraryId: null, verified: false, draft: false }, entry);
        index[entry.id] = items.length;
        items.push(created);
        report.added.push(entry.id);
      }
    });
    return {
      ok: true,
      report: report,
      data: {
        parts: mergeById(data.parts, doc.parts),
        rooms: mergeById(data.rooms, doc.rooms),
        visitors: mergeById(data.visitors, doc.visitors),
        capstones: mergeById(data.capstones, doc.capstones),
        defenseEnemies: mergeById(data.defenseEnemies, doc.defenseEnemies),
        items: items,
        mapping: mergeMapping(data.mapping, doc.mapping),
        stats: doc.stats ? mergeById(data.stats, doc.stats) : (data.stats || [])
      }
    };
  }

  function walkStrings(value, visit) {
    if (typeof value === "string") visit(value);
    else if (Array.isArray(value)) value.forEach(function (v) { walkStrings(v, visit); });
    else if (value && typeof value === "object") {
      Object.keys(value).forEach(function (k) { walkStrings(value[k], visit); });
    }
  }

  function scanProhibited(value) {
    var hits = [];
    walkStrings(value, function (text) {
      THEOLOGY_BANS.forEach(function (re) {
        if (re.test(text)) hits.push({ kind: "theology", pattern: re.source, sample: text.slice(0, 180) });
      });
      KJV_SENTENCE_BANS.forEach(function (re) {
        if (re.test(text)) hits.push({ kind: "scripture-wording", pattern: re.source, sample: text.slice(0, 180) });
      });
    });
    return hits;
  }

  function partCorrectMap(save, partCount) {
    var map = {};
    for (var p = 1; p <= (partCount || 14); p++) map[p] = uniqueCorrectCount(save, [p]);
    return map;
  }

  function roomView(save, rule, mapping) {
    var level = effectiveLevel(save, mapping);
    var correct = uniqueCorrectCount(save, [rule.part]);
    var castleOpen = level >= 2;
    var unlocked = castleOpen && level >= rule.minLevel && correct >= (rule.minPartCorrect || 0);
    var roomLevel = unlocked ? (save.roomLevels[rule.id] || 1) : 0;
    var nextCost = null;
    if (unlocked && roomLevel < 3) nextCost = (rule.upgradeCosts || [0, 2, 6])[roomLevel];
    return {
      id: rule.id,
      part: rule.part,
      unlocked: unlocked,
      castleOpen: castleOpen,
      level: roomLevel,
      correct: correct,
      minLevel: rule.minLevel,
      minPartCorrect: rule.minPartCorrect || 0,
      nextCost: nextCost,
      practiceType: rule.practiceType,
      trainStat: rule.trainStat
    };
  }

  function upgradeRoom(save, rule, mapping) {
    var view = roomView(save, rule, mapping);
    if (!view.unlocked) return { ok: false, reason: "locked" };
    if (view.level >= 3) return { ok: false, reason: "max" };
    var cost = view.nextCost || 0;
    if ((save.stones || 0) < cost) return { ok: false, reason: "stones", cost: cost };
    save.stones -= cost;
    var next = view.level + 1;
    save.roomLevels[rule.id] = next;
    var hintGranted = 0;
    if (next === 3 && !(save.hintRooms && save.hintRooms[rule.id])) {
      save.hintRooms = save.hintRooms || {};
      save.hintRooms[rule.id] = true;
      save.hints = (save.hints || 0) + 1;
      hintGranted = 1;
    }
    return { ok: true, level: next, cost: cost, hintGranted: hintGranted };
  }

  function trainStat(save, roomId, stat, mapping) {
    var pacing = pacingOf(mapping);
    if (save.trainingDone && save.trainingDone[roomId]) return { ok: false, reason: "already" };
    if ((save.roomLevels[roomId] || 1) < 2) return { ok: false, reason: "upgrade" };
    if (!save.stats[stat]) return { ok: false, reason: "stat" };
    if (save.stats[stat] >= pacing.statCap) return { ok: false, reason: "cap" };
    save.stats[stat] += 1;
    save.trainingDone = save.trainingDone || {};
    save.trainingDone[roomId] = true;
    return { ok: true, value: save.stats[stat] };
  }

  function completeVisitor(save, visitor, mapping) {
    if (save.visitorsDone && save.visitorsDone[visitor.id]) return { ok: false, reason: "already" };
    save.visitorsDone = save.visitorsDone || {};
    save.visitorsDone[visitor.id] = true;
    var earned = earnedMap(save, mapping);
    var mult = 1;
    ((mapping && mapping.armor) || []).forEach(function (piece) {
      if (earned[piece.id] && piece.bonus && piece.bonus.type === "visitor-mult") mult = piece.bonus.value;
    });
    var stones = Math.round((visitor.stones || 1) * mult);
    var xp = Math.round((visitor.xp || 20) * mult);
    save.stones = (save.stones || 0) + stones;
    var grant = grantXp(save, xp, mapping);
    return { ok: true, stones: stones, xp: grant.xp, clamped: grant.clamped, levelsGained: grant.levelsGained };
  }

  function defenseReward(clearedWaves, won) {
    return {
      stones: clearedWaves * 2 + (won ? 2 : 0),
      xp: clearedWaves * 15 + (won ? 25 : 0)
    };
  }

  function abilityCatalog() {
    return {
      truth: { id: "truth", name: "Speak Truth", lane: true, cd: 2, damage: 3, always: true },
      belt: { id: "belt", name: "Truth Pulse", lane: false, cd: 5, armor: "belt" },
      breastplate: { id: "breastplate", name: "Hold the Wall", lane: false, cd: 6, armor: "breastplate" },
      feet: { id: "feet", name: "Gospel Beacon", lane: true, cd: 5, armor: "feet" },
      shield: { id: "shield", name: "Faith Barrier", lane: false, cd: 4, armor: "shield" },
      helmet: { id: "helmet", name: "Saving Light", lane: false, cd: 7, armor: "helmet" },
      sword: { id: "sword", name: "Word Strike", lane: true, cd: 3, armor: "sword", damage: 6 }
    };
  }

  function createDefense(config) {
    config = config || {};
    var rng = config.rng || Math.random;
    var names = config.names && config.names.length ? config.names : ["Relativism", "Scoff", "Despair", "Confusion", "Counterfeit", "Apathy", "Pride"];
    var waveCount = config.waveCount || 3;
    var queue = [];
    for (var wave = 1; wave <= waveCount; wave++) {
      var count = wave === 3 ? 5 : 3 + wave;
      for (var i = 0; i < count; i++) {
        var hp = wave >= 3 ? 4 : 3;
        queue.push({
          wave: wave,
          delay: i * 3,
          lane: Math.floor(rng() * 3),
          hp: hp,
          maxHp: hp,
          name: names[(i + wave) % names.length]
        });
      }
    }
    var gate = config.gateHp != null ? config.gateHp : 16;
    return {
      gateHp: gate,
      gateMax: gate,
      wave: 1,
      waveCount: waveCount,
      pathLength: config.pathLength || 8,
      tick: 0,
      enemies: [],
      queue: queue,
      cooldowns: { truth: 0, belt: 0, breastplate: 0, feet: 0, shield: 0, helmet: 0, sword: 0 },
      blocked: [0, 0, 0],
      skipMoves: 0,
      absorb: 0,
      nextId: 1,
      status: "ongoing",
      clearedWaves: 0,
      rest: 0,
      leakDamage: config.leakDamage || 2
    };
  }

  function laneEnemies(state, lane) {
    return state.enemies.filter(function (e) { return e.lane === lane && e.hp > 0; });
  }

  function canUse(state, action) {
    var spec = abilityCatalog()[action && action.ability];
    if (!spec) return { ok: false, reason: "unknown" };
    if (state.cooldowns[spec.id] > 0) return { ok: false, reason: "cooldown" };
    if (spec.lane) {
      if (action.lane == null || action.lane < 0 || action.lane > 2) return { ok: false, reason: "lane" };
      if (!laneEnemies(state, action.lane).length) return { ok: false, reason: "empty" };
    }
    return { ok: true, spec: spec };
  }

  function applyAbility(state, action) {
    var spec = abilityCatalog()[action.ability];
    state.cooldowns[spec.id] = spec.cd;
    if (spec.id === "truth" || spec.id === "sword") {
      var foes = laneEnemies(state, action.lane).sort(function (a, b) { return b.pos - a.pos; });
      foes[0].hp -= spec.damage;
    } else if (spec.id === "feet") {
      var weak = laneEnemies(state, action.lane).sort(function (a, b) {
        return a.hp - b.hp || b.pos - a.pos;
      })[0];
      weak.hp = 0;
    } else if (spec.id === "belt") {
      state.skipMoves = 2;
    } else if (spec.id === "breastplate") {
      state.blocked = [2, 2, 2];
    } else if (spec.id === "shield") {
      state.absorb += 1;
    } else if (spec.id === "helmet") {
      state.enemies.forEach(function (e) { e.hp -= 2; });
    }
  }

  function resolveBodies(state, events) {
    var remaining = [];
    state.enemies.forEach(function (enemy) {
      if (enemy.hp <= 0) {
        events.push({ type: "down", name: enemy.name, lane: enemy.lane });
        return;
      }
      if (enemy.pos >= state.pathLength) {
        if (state.absorb > 0) {
          state.absorb -= 1;
          events.push({ type: "absorbed", name: enemy.name });
        } else {
          state.gateHp -= state.leakDamage;
          events.push({ type: "leak", name: enemy.name, lane: enemy.lane });
        }
        return;
      }
      remaining.push(enemy);
    });
    state.enemies = remaining;
  }

  function stepDefense(state, action) {
    if (state.status !== "ongoing") return { state: state, events: [], status: state.status };
    if (action) {
      var check = canUse(state, action);
      if (!check.ok) {
        return {
          state: state,
          events: [{ type: "rejected", ability: action.ability, reason: check.reason }],
          status: state.status,
          rejected: true
        };
      }
    }
    var events = [];
    state.tick += 1;
    Object.keys(state.cooldowns).forEach(function (key) {
      if (state.cooldowns[key] > 0) state.cooldowns[key] -= 1;
    });
    if (action) {
      applyAbility(state, action);
      events.push({ type: "ability", ability: action.ability, lane: action.lane });
      resolveBodies(state, events);
    }
    if (state.rest > 0) {
      state.rest -= 1;
      if (state.gateHp <= 0) state.status = "lost";
      return { state: state, events: events, status: state.status };
    }
    var current = state.queue.filter(function (e) { return e.wave === state.wave; });
    current.forEach(function (e) { e.delay -= 1; });
    var ready = current.filter(function (e) { return e.delay <= 0; });
    ready.forEach(function (e) {
      state.enemies.push({
        id: state.nextId++,
        lane: e.lane,
        pos: 0,
        hp: e.hp,
        maxHp: e.maxHp,
        name: e.name,
        wave: e.wave,
        justSpawned: true
      });
    });
    if (ready.length) {
      var readySet = new Set(ready);
      state.queue = state.queue.filter(function (e) { return !readySet.has(e); });
    }
    if (state.skipMoves > 0) state.skipMoves -= 1;
    else {
      state.enemies.forEach(function (enemy) {
        if (enemy.justSpawned || enemy.hp <= 0) return;
        if (state.blocked[enemy.lane] > 0) return;
        enemy.pos += 1;
      });
    }
    state.enemies.forEach(function (enemy) { enemy.justSpawned = false; });
    state.blocked = state.blocked.map(function (n) { return n > 0 ? n - 1 : 0; });
    resolveBodies(state, events);
    if (state.gateHp <= 0) {
      state.gateHp = 0;
      state.status = "lost";
      return { state: state, events: events, status: "lost" };
    }
    var waveLeft = state.enemies.some(function (e) { return e.wave === state.wave; }) ||
      state.queue.some(function (e) { return e.wave === state.wave; });
    if (!waveLeft) {
      state.clearedWaves += 1;
      events.push({ type: "wave-cleared", wave: state.wave });
      if (state.wave >= state.waveCount) {
        state.status = "won";
        return { state: state, events: events, status: "won" };
      }
      state.wave += 1;
      state.rest = 2;
    }
    return { state: state, events: events, status: state.status };
  }

  function suggestDefenseAction(state, available) {
    if (state.status !== "ongoing" || state.rest > 0) return null;
    var allow = {};
    (available || ["truth"]).forEach(function (id) { allow[id] = true; });
    var catalog = abilityCatalog();
    var order = ["sword", "truth", "feet", "helmet", "shield", "belt", "breastplate"];
    var closest = null;
    state.enemies.forEach(function (e) {
      if (e.hp <= 0) return;
      if (!closest || e.pos > closest.pos) closest = e;
    });
    if (!closest) return null;
    for (var i = 0; i < order.length; i++) {
      var id = order[i];
      if (!allow[id] || state.cooldowns[id] > 0) continue;
      var spec = catalog[id];
      if (spec.lane) {
        if (!laneEnemies(state, closest.lane).length) continue;
        return { ability: id, lane: closest.lane };
      }
      if (id === "helmet" && state.enemies.length >= 3) return { ability: id };
      if (id === "shield" && closest.pos >= state.pathLength - 2) return { ability: id };
      if (id === "belt" && closest.pos >= state.pathLength - 3) return { ability: id };
      if (id === "breastplate" && closest.pos >= state.pathLength - 2) return { ability: id };
    }
    return null;
  }

  function normAnswer(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9 ']/g, "").replace(/\s+/g, " ").trim();
  }

  function gradeItem(item, picked) {
    if (!item) return { correct: false, ratio: 0 };
    if (item.type === "comeback") {
      var opt = item.options && item.options[picked];
      if (!opt) return { correct: false, ratio: 0 };
      if (opt.quality === "best") return { correct: true, ratio: 1 };
      if (opt.quality === "mixed") return { correct: false, ratio: 0.5 };
      return { correct: false, ratio: 0 };
    }
    if (item.type === "verse") return gradeVerse(item, picked);
    var correct = picked === item.answerIndex;
    return { correct: correct, ratio: correct ? 1 : 0 };
  }

  function gradeVerse(item, typed) {
    if (!item || item.text === "PENDING_LIBRARY" || !(item.answers || []).length) {
      return { correct: false, ratio: 0, pending: true };
    }
    var given = Array.isArray(typed) ? typed : [typed];
    var ok = item.answers.every(function (ans, i) {
      var accepts = [ans].concat((item.accepted && item.accepted[i]) || []);
      return accepts.some(function (candidate) { return normAnswer(candidate) === normAnswer(given[i]); });
    });
    return { correct: ok, ratio: ok ? 1 : 0 };
  }

  function validateSave(data) {
    if (!data || data.version !== 1) return "This file is not an Armor of Truth save.";
    if (!validName(data.name)) return "The save has an unusable name.";
    if (data.presentation !== "male" && data.presentation !== "female") return "The save is missing a character.";
    if (!data.stats || typeof data.stats.faith !== "number") return "The save is missing stats.";
    return "";
  }

  return {
    THEOLOGY_BANS: THEOLOGY_BANS,
    defaultPacing: defaultPacing,
    defaultTiers: defaultTiers,
    pacingOf: pacingOf,
    xpToAdvance: xpToAdvance,
    xpRequiredForLevel: xpRequiredForLevel,
    levelFromXp: levelFromXp,
    highestOpenTier: highestOpenTier,
    levelCap: levelCap,
    effectiveLevel: effectiveLevel,
    tierForLevel: tierForLevel,
    tierById: tierById,
    syncLevel: syncLevel,
    grantXp: grantXp,
    createSave: createSave,
    characterPresets: characterPresets,
    presetById: presetById,
    presetLabel: presetLabel,
    presentationLabel: presentationLabel,
    cloakStyles: cloakStyles,
    cloakColors: cloakColors,
    cloakStyleOf: cloakStyleOf,
    cloakColorOf: cloakColorOf,
    cloakStyleLabel: cloakStyleLabel,
    cloakColorLabel: cloakColorLabel,
    cloakSwatch: cloakSwatch,
    layerFile: layerFile,
    portraitEquip: portraitEquip,
    portraitPlan: portraitPlan,
    randomCloak: randomCloak,
    defaultLook: defaultLook,
    normalizeLook: normalizeLook,
    randomLook: randomLook,
    migrateSave: migrateSave,
    validName: validName,
    allocateStat: allocateStat,
    uniqueCorrectCount: uniqueCorrectCount,
    armorProgress: armorProgress,
    earnedMap: earnedMap,
    xpFor: xpFor,
    scoreAnswer: scoreAnswer,
    challengesThisTier: challengesThisTier,
    masteryStatus: masteryStatus,
    capstoneStatus: capstoneStatus,
    passCapstone: passCapstone,
    isPlayable: isPlayable,
    selectItems: selectItems,
    shuffle: shuffle,
    makeRng: makeRng,
    rngForSave: rngForSave,
    mergeById: mergeById,
    applyLibrary: applyLibrary,
    walkStrings: walkStrings,
    scanProhibited: scanProhibited,
    partCorrectMap: partCorrectMap,
    roomView: roomView,
    upgradeRoom: upgradeRoom,
    trainStat: trainStat,
    completeVisitor: completeVisitor,
    defenseReward: defenseReward,
    abilityCatalog: abilityCatalog,
    createDefense: createDefense,
    stepDefense: stepDefense,
    suggestDefenseAction: suggestDefenseAction,
    validateSave: validateSave,
    normAnswer: normAnswer,
    gradeItem: gradeItem,
    gradeVerse: gradeVerse
  };
});
