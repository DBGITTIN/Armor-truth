/**
 * CASTLE ROOM COPY
 * ----------------
 * Names and descriptions are original game writing for the author to edit.
 * Unlock numbers live in content/mapping.js, not here.
 * Rooms for parts 12 and 13 are provisional because those part titles are assumptions.
 */
(function (root) {
  var item = root.AOT_ITEM;
  root.AOT_DATA.rooms = [
    item({
      id: "room-hall",
      part: 1,
      name: "Hall of Truth",
      provisional: false,
      sourceConcept: "Truth and Logic",
      summary: "The first room of the castle. Claims are laid on the table and tested for contradiction, taste, and fact.",
      counselNote: "A claim and its denial cannot both be true in the same way at the same time.",
      upgrades: [
        "Replay logic drills from Part 1.",
        "Train Wisdom once.",
        "A visitor asks whether truth is only personal, and the counsel note unlocks."
      ]
    }),
    item({
      id: "room-observatory",
      part: 2,
      name: "Observatory",
      provisional: false,
      sourceConcept: "The Beginning",
      summary: "A tower for the question of beginnings. The glass looks past an eternal cosmos to a universe that started.",
      counselNote: "Whatever begins to exist has a cause. That is the first step of the Kalam argument.",
      upgrades: [
        "Replay Beginning challenges.",
        "Train Knowledge once.",
        "A visitor wonders whether a beginning even needs a cause."
      ]
    }),
    item({
      id: "room-library",
      part: 3,
      name: "Library and DNA Exhibit",
      provisional: false,
      sourceConcept: "Design and Fine-Tuning",
      summary: "Shelves for the F.I.R.S.T. clues and a case for specified complexity. The exhibit asks what kind of pattern points to a mind.",
      counselNote: "Specified complexity argues from the kind of pattern we know minds produce, not from a gap in our knowledge.",
      upgrades: [
        "Replay design challenges.",
        "Train Knowledge once.",
        "A visitor confuses a gap in knowledge with a design argument."
      ]
    }),
    item({
      id: "room-law",
      part: 4,
      name: "Hall of the Law",
      provisional: false,
      sourceConcept: "The Moral Law",
      summary: "A quiet court. Orders from a state, and private tastes, are measured against a moral law people already appeal to when they are wronged.",
      counselNote: "Calling something crooked only works if you already have an idea of straight.",
      upgrades: [
        "Replay moral-law challenges.",
        "Train Wisdom once.",
        "A visitor says the winners write the only real rules."
      ]
    }),
    item({
      id: "room-garden",
      part: 5,
      name: "Garden of Hope",
      provisional: false,
      sourceConcept: "Meaning and Suffering",
      summary: "A walled garden for hard days. The room does not offer a slogan in place of grief. It practices holding meaning while telling the truth about pain.",
      counselNote: "Moral outrage at suffering already assumes a standard. Pain is real, and it is not the whole story.",
      upgrades: [
        "Replay suffering challenges.",
        "Train Faith once.",
        "A visitor is sure that suffering has closed the case against God."
      ]
    }),
    item({
      id: "room-scriptorium",
      part: 6,
      name: "Scriptorium",
      provisional: false,
      sourceConcept: "Can We Trust the Bible?",
      summary: "Copying desks and open questions. The room treats Scripture the way a Berean would: test it, rather than only inherit it or only dismiss it.",
      counselNote: "A tester asks what the witnesses actually claimed and how early those claims show up. Verse wording itself waits on the canonical library.",
      upgrades: [
        "Replay Bible-trust challenges.",
        "Train Knowledge once.",
        "A visitor says an old book cannot be tested at all."
      ]
    }),
    item({
      id: "room-dawn",
      part: 7,
      name: "Dawn Court",
      provisional: false,
      sourceConcept: "The Resurrection",
      summary: "An east-facing court for the resurrection claim. Rival stories — legend, theft, hallucination — have to cover the witnesses, not only the mood of the story.",
      counselNote: "The apostolic claim is a bodily resurrection announced by people who said they were witnesses.",
      upgrades: [
        "Replay resurrection challenges.",
        "Train Faith once.",
        "A visitor treats the resurrection as a late symbol with no witnesses."
      ]
    }),
    item({
      id: "room-throne",
      part: 8,
      name: "Throne Room",
      provisional: false,
      sourceConcept: "Who Is Jesus, Really?",
      summary: "The center of the keep. The study's apostolic position is posted here without a rival creed: God is one, and Jesus is the one true God.",
      counselNote: "God is one. Jesus is not a second god and not a teacher only. Colossians 2:9 is cited; its wording is pending the library.",
      upgrades: [
        "Replay the identity challenges.",
        "Train Faith once.",
        "A visitor says Jesus was a good master and nothing more."
      ]
    }),
    item({
      id: "room-yard",
      part: 9,
      name: "Training Yard",
      provisional: false,
      sourceConcept: "Common Objections",
      summary: "Comeback cards are sparred here. The aim is a clear answer, not a cutting one.",
      counselNote: "An objection is a claim. Claims can be tested. People are not targets.",
      upgrades: [
        "Spar draft comeback cards from Part 9.",
        "Train Courage once.",
        "A visitor arrives with a stacked objection and a little embarrassment."
      ]
    }),
    item({
      id: "room-peace",
      part: 10,
      name: "Peace Gate",
      provisional: false,
      sourceConcept: "Sharing Your Faith",
      summary: "The gate where the castle faces the road. Readiness to explain hope lives here, with shoes meant for walking toward people rather than over them.",
      counselNote: "Gentleness and a reason belong together. A witness can listen and still say that a claim is true.",
      upgrades: [
        "Practice sharing-faith scenarios.",
        "Train Courage once.",
        "A visitor at the gate is willing to talk if you are willing to listen."
      ]
    }),
    item({
      id: "room-prayer",
      part: 11,
      name: "Prayer Tower",
      provisional: false,
      sourceConcept: "Prayer and Doubt",
      summary: "The Hard Questions wing starts up these stairs. Doubt is not dumped at the door. It is carried into prayer.",
      counselNote: "Unanswered timing is not the same as absence. An honest question can be an act of faith.",
      upgrades: [
        "Replay prayer and doubt challenges.",
        "Train Faith once.",
        "A visitor thinks doubt disqualifies them from praying."
      ]
    }),
    item({
      id: "room-council",
      part: 12,
      name: "Council Chamber",
      provisional: true,
      sourceConcept: "Worldviews and Other Faiths",
      summary: "PROVISIONAL ROOM. Built for the assumed Part 12. Worldviews are compared for consistency and for what they actually say, without pretending that respect requires every claim to be true.",
      counselNote: "Two faiths that contradict each other are not the same faith wearing different clothes.",
      upgrades: [
        "Practice worldview challenges.",
        "Train Wisdom once.",
        "A visitor says all religions are the same path."
      ]
    }),
    item({
      id: "room-mercy",
      part: 13,
      name: "Mercy Court",
      provisional: true,
      sourceConcept: "Judgment, Mercy, and the Life to Come",
      summary: "PROVISIONAL ROOM. Built for the assumed Part 13. Justice and mercy are held together so that evil is not shrugged off and fear is not used as a witness.",
      counselNote: "If victims matter, evil is not a small thing. Mercy does not call evil good.",
      upgrades: [
        "Replay mercy and judgment challenges.",
        "Train Faith once.",
        "A visitor thinks a loving God would never name anything evil."
      ]
    }),
    item({
      id: "room-counsel",
      part: 14,
      name: "Counselor's Chamber",
      provisional: false,
      sourceConcept: "Sex and Identity",
      summary: "A small room with two chairs. Identity, the body, and how to speak are practiced here with care. Nothing in this room is graphic.",
      counselNote: "Feelings are real. They are not, by themselves, the highest fact about who a person is.",
      upgrades: [
        "Practice identity conversations.",
        "Train Courage once.",
        "A visitor needs a truthful friend, not a speech."
      ]
    })
  ];
})(typeof globalThis !== "undefined" ? globalThis : this);
