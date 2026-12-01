/**
 * Doubt-enemies are ideas, not people. Names are game language for the courtyard.
 */
(function (root) {
  var item = root.AOT_ITEM;
  root.AOT_DATA.defenseEnemies = [
    item({ id: "enemy-relativism", name: "Relativism", part: 1, sourceConcept: "taste vs. fact truth", summary: "A doubt that treats every claim as a private taste." }),
    item({ id: "enemy-scoff", name: "Scoff", part: 9, sourceConcept: "common objections", summary: "A doubt that mocks instead of testing." }),
    item({ id: "enemy-despair", name: "Despair", part: 5, sourceConcept: "meaning and suffering", summary: "A doubt that says pain has erased meaning." }),
    item({ id: "enemy-confusion", name: "Confusion", part: 12, sourceConcept: "worldviews", summary: "A doubt that calls contradictory claims the same claim." }),
    item({ id: "enemy-counterfeit", name: "Counterfeit", part: 6, sourceConcept: "testing claims", summary: "A doubt that asks you to inherit a claim without testing it." }),
    item({ id: "enemy-apathy", name: "Apathy", part: 11, sourceConcept: "prayer and doubt", summary: "A doubt that says questions are not worth bringing to God." }),
    item({ id: "enemy-pride", name: "Pride", part: 10, sourceConcept: "sharing your faith", summary: "A doubt that would rather win the room than love the person." })
  ];
})(typeof globalThis !== "undefined" ? globalThis : this);
