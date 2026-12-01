/**
 * ARMOR AND CASTLE MAPPING — single file on purpose.
 * -------------------------------------------------
 * STATUS: provisional, verified false, libraryId null.
 * This is the Ephesians 6 table the game plays by. When the book's table
 * arrives, replace this object from content/library.json under "mapping"
 * (armor and rooms merge by id; pacing keys overlay).
 *
 * Verse references are citations only. No KJV wording is stored here.
 * Bonuses, thresholds, room unlocks, and tier names are game assumptions.
 */
(function (root) {
  root.AOT_DATA.mapping = {
    id: "mapping-ephesians-6",
    libraryId: null,
    verified: false,
    provisional: true,
    sourceConcept: "Ephesians 6:10-18 armor table",
    note: "Built from the game brief's one-to-one armor list. Confirm against the book's table before calling it canonical.",
    armor: [
      {
        id: "belt",
        libraryId: null,
        verified: false,
        provisional: true,
        name: "Belt of Truth",
        piece: "belt",
        parts: [1],
        threshold: 5,
        verseRef: "Ephesians 6:14",
        sourceConcept: "Part 1: Truth and Logic",
        bonus: { type: "xp-mult", value: 1.15 },
        bonusSummary: "All challenge XP is increased by 15%.",
        defenseAbility: "belt",
        defenseSummary: "Truth Pulse holds every wave of doubt in place for two beats."
      },
      {
        id: "breastplate",
        libraryId: null,
        verified: false,
        provisional: true,
        name: "Breastplate of Righteousness",
        piece: "breastplate",
        parts: [4],
        threshold: 5,
        verseRef: "Ephesians 6:14",
        sourceConcept: "Part 4: The Moral Law",
        bonus: { type: "defense-gate", value: 4 },
        bonusSummary: "The courtyard gate starts with 4 extra integrity in a defense.",
        defenseAbility: "breastplate",
        defenseSummary: "Hold the Wall stops every lane for two beats."
      },
      {
        id: "feet",
        libraryId: null,
        verified: false,
        provisional: true,
        name: "Feet Shod with the Gospel of Peace",
        piece: "feet",
        parts: [10],
        threshold: 5,
        verseRef: "Ephesians 6:15",
        sourceConcept: "Part 10: Sharing Your Faith",
        bonus: { type: "visitor-mult", value: 1.5 },
        bonusSummary: "Visitor rewards are increased by 50%.",
        defenseAbility: "feet",
        defenseSummary: "Gospel Beacon sends the weakest doubt in a lane away."
      },
      {
        id: "shield",
        libraryId: null,
        verified: false,
        provisional: true,
        name: "Shield of Faith",
        piece: "shield",
        parts: [5, 11],
        threshold: 5,
        verseRef: "Ephesians 6:16",
        sourceConcept: "Part 5: Meaning and Suffering / Part 11: Prayer and Doubt",
        bonus: { type: "retry-part", parts: [5, 11] },
        bonusSummary: "Once on a Part 5 or Part 11 challenge, a miss can be answered again.",
        defenseAbility: "shield",
        defenseSummary: "Faith Barrier absorbs the next doubt that reaches the gate."
      },
      {
        id: "helmet",
        libraryId: null,
        verified: false,
        provisional: true,
        name: "Helmet of Salvation",
        piece: "helmet",
        parts: [8, 7],
        threshold: 5,
        verseRef: "Ephesians 6:17",
        sourceConcept: "Part 8: Who Is Jesus, Really? / Part 7: The Resurrection",
        bonus: { type: "hint-parts", parts: [7, 8] },
        bonusSummary: "Part 7 and Part 8 challenges show their source concept before you answer.",
        defenseAbility: "helmet",
        defenseSummary: "Saving Light weakens every doubt on the field."
      },
      {
        id: "sword",
        libraryId: null,
        verified: false,
        provisional: true,
        name: "Sword of the Spirit",
        piece: "sword",
        parts: [6],
        threshold: 5,
        verseRef: "Ephesians 6:17",
        sourceConcept: "Part 6: Can We Trust the Bible?",
        bonus: { type: "trim-choices", count: 2 },
        bonusSummary: "Once per challenge, Word Strike sets aside two wrong options.",
        defenseAbility: "sword",
        defenseSummary: "Word Strike deals a heavy blow to the lead doubt in one lane."
      }
    ],
    rooms: [
      { id: "room-hall", libraryId: null, verified: false, provisional: false, part: 1, wing: "keep", minLevel: 2, minPartCorrect: 0, upgradeCosts: [0, 2, 6], practiceType: "logic", trainStat: "wisdom" },
      { id: "room-observatory", libraryId: null, verified: false, provisional: false, part: 2, wing: "keep", minLevel: 3, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "quiz", trainStat: "knowledge" },
      { id: "room-library", libraryId: null, verified: false, provisional: false, part: 3, wing: "keep", minLevel: 3, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "design", trainStat: "knowledge" },
      { id: "room-law", libraryId: null, verified: false, provisional: false, part: 4, wing: "keep", minLevel: 4, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "quiz", trainStat: "wisdom" },
      { id: "room-garden", libraryId: null, verified: false, provisional: false, part: 5, wing: "keep", minLevel: 5, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "quiz", trainStat: "faith" },
      { id: "room-scriptorium", libraryId: null, verified: false, provisional: false, part: 6, wing: "keep", minLevel: 6, minPartCorrect: 3, upgradeCosts: [0, 2, 6], practiceType: "quiz", trainStat: "knowledge" },
      { id: "room-dawn", libraryId: null, verified: false, provisional: false, part: 7, wing: "keep", minLevel: 7, minPartCorrect: 3, upgradeCosts: [0, 2, 6], practiceType: "logic", trainStat: "faith" },
      { id: "room-throne", libraryId: null, verified: false, provisional: false, part: 8, wing: "keep", minLevel: 8, minPartCorrect: 3, upgradeCosts: [0, 2, 6], practiceType: "quiz", trainStat: "faith" },
      { id: "room-yard", libraryId: null, verified: false, provisional: false, part: 9, wing: "yard", minLevel: 8, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "comeback", trainStat: "courage" },
      { id: "room-peace", libraryId: null, verified: false, provisional: false, part: 10, wing: "gate", minLevel: 9, minPartCorrect: 3, upgradeCosts: [0, 2, 6], practiceType: "comeback", trainStat: "courage" },
      { id: "room-prayer", libraryId: null, verified: false, provisional: false, part: 11, wing: "hard-questions", minLevel: 10, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "quiz", trainStat: "faith" },
      { id: "room-council", libraryId: null, verified: false, provisional: true, part: 12, wing: "hard-questions", minLevel: 12, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "logic", trainStat: "wisdom" },
      { id: "room-mercy", libraryId: null, verified: false, provisional: true, part: 13, wing: "hard-questions", minLevel: 13, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "quiz", trainStat: "faith" },
      { id: "room-counsel", libraryId: null, verified: false, provisional: false, part: 14, wing: "hard-questions", minLevel: 14, minPartCorrect: 2, upgradeCosts: [0, 2, 6], practiceType: "comeback", trainStat: "courage" }
    ],
    pacing: {
      id: "pacing-default",
      libraryId: null,
      verified: false,
      provisional: true,
      sourceConcept: "game pacing assumptions",
      maxLevel: 20,
      skillPointsPerLevel: 2,
      statCap: 8,
      foundationStones: 2,
      masteryPerPart: 2,
      replayXpRatio: 0.5,
      matchXpRatio: 0.45,
      statXpPerPoint: 0.02,
      xpByDifficulty: { 1: 30, 2: 40, 3: 52, 4: 66 },
      xpFormula: "XP to leave a level = 40 + 20 × level. Level 1 needs 60. Level 5 needs a cumulative 360. Set xpToNext to an object keyed by level to override.",
      defenseGateHp: 16,
      defenseLeakDamage: 2,
      defensePath: 8,
      tiers: [
        { id: 1, name: "Squire", minLevel: 1, maxLevel: 5, challengesRequired: 4, questionCount: 5, passCount: 4, capstoneId: "capstone-tier-1", provisionalName: true },
        { id: 2, name: "Defender", minLevel: 6, maxLevel: 10, challengesRequired: 6, questionCount: 5, passCount: 4, capstoneId: "capstone-tier-2", provisionalName: true },
        { id: 3, name: "Contender", minLevel: 11, maxLevel: 15, challengesRequired: 8, questionCount: 6, passCount: 5, capstoneId: "capstone-tier-3", provisionalName: true },
        { id: 4, name: "Armor-Bearer", minLevel: 16, maxLevel: 20, challengesRequired: 10, questionCount: 8, passCount: 7, capstoneId: "capstone-final", provisionalName: true }
      ]
    }
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
