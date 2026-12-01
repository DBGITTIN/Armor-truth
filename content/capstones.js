/**
 * TIER TRIAL FLAVOR — names are game inventions. Numbers live in mapping.pacing.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var list = [
    item({
      id: "capstone-tier-1",
      tier: 1,
      name: "Trial of the First Watch",
      provisional: true,
      sourceConcept: "tier gate",
      parts: [1, 2, 3, 4],
      summary: "A mixed trial on truth, beginnings, design, and the moral law. Four of five must be sound to open the next tier."
    }),
    item({
      id: "capstone-tier-2",
      tier: 2,
      name: "Trial of the Open Case",
      provisional: true,
      sourceConcept: "tier gate",
      parts: [1, 2, 3, 4, 5, 6, 7, 8],
      summary: "Suffering, Scripture, the resurrection, and the identity of Jesus join the earlier parts. Four of five must be sound."
    }),
    item({
      id: "capstone-tier-3",
      tier: 3,
      name: "Trial of the Peace Gate",
      provisional: true,
      sourceConcept: "tier gate",
      parts: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      summary: "Objections and a gentle witness are added. Five of six must be sound."
    }),
    item({
      id: "capstone-final",
      tier: 4,
      name: "Trial of the Whole Armor",
      provisional: true,
      sourceConcept: "mastery across all book parts",
      parts: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
      summary: "The last gate asks for the whole study, including the Hard Questions wing. Seven of eight must be sound, and every part must already have been answered correctly at least twice."
    })
  ];
  root.AOT_DATA.capstones = list;
})(typeof globalThis !== "undefined" ? globalThis : this);
