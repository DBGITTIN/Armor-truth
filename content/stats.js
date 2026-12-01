/**
 * STAT NAMES — provisional game language, not book headings.
 * Safe to rename the display name. Do not change id values without updating items' stat fields.
 */
(function (root) {
  var item = root.AOT_ITEM;
  root.AOT_DATA.stats = [
    item({
      id: "faith",
      name: "Faith",
      provisional: true,
      titleSource: "Suggested in the game brief. Confirm or rename.",
      summary: "Holding a true hope when explanations run out. Raises XP on faith challenges and strengthens the faith barrier."
    }),
    item({
      id: "wisdom",
      name: "Wisdom",
      provisional: true,
      titleSource: "Suggested in the game brief. Confirm or rename.",
      summary: "Telling a sound claim from a self-defeating one. At 5, a challenge can set aside one false option."
    }),
    item({
      id: "courage",
      name: "Courage",
      provisional: true,
      titleSource: "Suggested in the game brief. Confirm or rename.",
      summary: "Speaking with a steady voice. At 5, a reckless comeback is set aside once."
    }),
    item({
      id: "knowledge",
      name: "Knowledge",
      provisional: true,
      titleSource: "Suggested in the game brief. Confirm or rename.",
      summary: "Remembering what the study actually claims. At 5, the source concept is shown before you answer."
    })
  ];
})(typeof globalThis !== "undefined" ? globalThis : this);
