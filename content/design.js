/**
 * DESIGN DETECTIVE
 * ----------------
 * Identify a F.I.R.S.T. clue, or sort specified complexity from god-of-the-gaps.
 * Original scenarios. Unverified.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var data = root.AOT_DATA;
  var FIRST = ["Fine-tuned", "Intelligible", "Running down", "Stretched-out heavens", "Time had a beginning"];
  function add(fields) {
    fields.type = "design";
    fields.stat = "knowledge";
    fields.part = 3;
    data.items.push(item(fields));
  }

  add({
    id: "design-first-01", difficulty: 1, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Which F.I.R.S.T. clue? The strengths of nature's forces sit in a narrow band. Move them and stable atoms do not form.",
    choices: FIRST, answerIndex: 0,
    explanation: "That narrow life-permitting band is the fine-tuning clue."
  });
  add({
    id: "design-first-02", difficulty: 1, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Which F.I.R.S.T. clue? Physicists write equations that actually describe how the world moves, and students can learn them.",
    choices: FIRST, answerIndex: 1,
    explanation: "A world that yields to math is the intelligibility clue. Lennox presses why that should be so."
  });
  add({
    id: "design-first-03", difficulty: 1, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Which F.I.R.S.T. clue? Usable energy is being spent. The cosmos is not an engine that has always been mid-burn with no start.",
    choices: FIRST, answerIndex: 2,
    explanation: "Running down is the spending of usable energy. It fits a story that began better than a story that never started."
  });
  add({
    id: "design-first-04", difficulty: 1, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Which F.I.R.S.T. clue? Galaxies sit in a vast, expanding space. The heavens are not a small fixed ceiling.",
    choices: FIRST, answerIndex: 3,
    explanation: "Stretched-out heavens is the study's name for that vast, expanded cosmos. Any verse line is pending the library."
  });
  add({
    id: "design-first-05", difficulty: 1, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Which F.I.R.S.T. clue? The past is not an endless completed series. There was a first moment to the universe's story.",
    choices: FIRST, answerIndex: 4,
    explanation: "Time had a beginning is the T. It is also the heart of the Kalam conversation in Part 2."
  });
  add({
    id: "design-first-06", difficulty: 2, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "A friend says, \"Change one cosmic dial and chemistry falls apart.\" Which clue did they just describe?",
    choices: FIRST, answerIndex: 0,
    explanation: "Dials and narrow ranges are fine-tuning language, even when the word is not used."
  });
  add({
    id: "design-first-07", difficulty: 2, subtype: "first", sourceConcept: "Lennox on rational intelligibility",
    prompt: "\"Why can a human mind map the laws of a galaxy?\" Which F.I.R.S.T. clue is the question hugging?",
    choices: FIRST, answerIndex: 1,
    explanation: "The surprise is intelligibility: mind and cosmos fit well enough for science to work."
  });
  add({
    id: "design-first-08", difficulty: 2, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "A battery analogy: the universe has less usable order available as time passes. Which clue?",
    choices: FIRST, answerIndex: 2,
    explanation: "A battery that is running down has a story. That is the R clue, not a claim that every battery is designed text."
  });
  add({
    id: "design-first-09", difficulty: 2, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Astronomy photos keep showing a larger, expanding cosmos. Which clue name from the brief fits?",
    choices: FIRST, answerIndex: 3,
    explanation: "The brief's phrase is stretched-out heavens. Do not invent a verse line to go with the photo."
  });
  add({
    id: "design-first-10", difficulty: 3, subtype: "first", sourceConcept: "Time had a beginning",
    prompt: "\"If every moment had an earlier moment forever, today would never have been reached.\" Which clue?",
    choices: FIRST, answerIndex: 4,
    explanation: "That is a plain-language argument that time had a beginning."
  });
  add({
    id: "design-first-11", difficulty: 3, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Someone is talking only about carbon-friendly constants. A partner answers with the clue \"usable energy is being spent.\" What did the partner do?",
    choices: [
      "Named Running down, which is a different F.I.R.S.T. clue from Fine-tuned",
      "Restated Fine-tuned in other words",
      "Gave the definition of Intelligible",
      "Quoted a verse that is not in the library yet"
    ],
    answerIndex: 0,
    explanation: "Carbon-friendly constants are the fine-tuning clue. Spent energy is Running down. Close clues still need to be kept apart."
  });
  add({
    id: "design-gap-01", difficulty: 1, subtype: "complexity", sourceConcept: "specified complexity",
    prompt: "Sort this move: \"A sentence-like string of parts matches a working message. Minds are known to produce that kind of pattern.\"",
    choices: [
      "Specified complexity — an argument from the kind of pattern",
      "God-of-the-gaps — an argument from ignorance",
      "A taste claim about fonts",
      "A suicide claim about language"
    ],
    answerIndex: 0,
    explanation: "The move cites what we know messages are like. It does not rest on a blank chapter."
  });
  add({
    id: "design-gap-02", difficulty: 1, subtype: "complexity", sourceConcept: "specified complexity",
    prompt: "Sort this move: \"Nobody has published the full mechanism this year, so that absence is my proof.\"",
    choices: [
      "God-of-the-gaps — ignorance used as the proof",
      "Specified complexity",
      "Irreducible complexity stated carefully",
      "A Berean test of a manuscript"
    ],
    answerIndex: 0,
    explanation: "A missing paper is a reason to study, not a finished argument."
  });
  add({
    id: "design-gap-03", difficulty: 2, subtype: "complexity", sourceConcept: "irreducible complexity (Behe, bacterial flagellum)",
    prompt: "Sort this move: \"This motor needs a set of coordinated parts. Remove a core part and the rotary function does not remain.\"",
    choices: [
      "Irreducible complexity, in the sense Behe's flagellum example uses",
      "God-of-the-gaps",
      "A taste about microscopes",
      "Running down"
    ],
    answerIndex: 0,
    explanation: "The clue is the coordinated function, not a confession that the parts were never observed."
  });
  add({
    id: "design-gap-04", difficulty: 2, subtype: "complexity", sourceConcept: "specified complexity",
    prompt: "A student points at a blank spot in a diagram and says, \"God goes there because the arrow is missing.\" Sort it.",
    choices: [
      "God-of-the-gaps",
      "Specified complexity",
      "Fine-tuned",
      "Intelligible"
    ],
    answerIndex: 0,
    explanation: "A missing arrow is ignorance. The study does not want God used as a sticker for blank boxes."
  });
  add({
    id: "design-gap-05", difficulty: 2, subtype: "complexity", sourceConcept: "specified complexity",
    prompt: "Someone compares DNA's working code to a long message rather than to a repeated scratch. Sort the comparison.",
    choices: [
      "Specified complexity",
      "God-of-the-gaps",
      "A suicide claim",
      "Nuremberg"
    ],
    answerIndex: 0,
    explanation: "Message-likeness is the specification. The comparison can still be discussed; it is not a gap by definition."
  });
  add({
    id: "design-gap-06", difficulty: 3, subtype: "complexity", sourceConcept: "irreducible complexity (Behe, bacterial flagellum)",
    prompt: "Which question keeps a flagellum conversation from sliding into a gap?",
    choices: [
      "What do we actually know about systems that lose their function when core parts are removed?",
      "Which page of the textbook is still blank?",
      "Who in the room feels most certain?",
      "Which verse can I invent if the talk slows down?"
    ],
    answerIndex: 0,
    explanation: "Stay with the observed system. Blank pages and invented verses are both ways of leaving the evidence."
  });
  add({
    id: "design-gap-07", difficulty: 3, subtype: "complexity", sourceConcept: "specified complexity",
    prompt: "A friend says every design argument is a gap argument. What is the fair correction?",
    choices: [
      "Some are. Specified complexity is not, because it argues from a known kind of pattern.",
      "None are, because the word design ends the discussion.",
      "All are, so stop describing patterns.",
      "Gap arguments are the study's favorite tool."
    ],
    answerIndex: 0,
    explanation: "Admit the bad versions. Defend the version that points at evidence rather than at a hole."
  });
  add({
    id: "design-gap-08", difficulty: 4, subtype: "complexity", sourceConcept: "Lennox on rational intelligibility",
    prompt: "Sort Lennox's question \"why is the universe intelligible?\"",
    choices: [
      "A clue from what we know — science works — not from a missing formula",
      "A god-of-the-gaps argument",
      "A taste about school",
      "A comeback card about manners"
    ],
    answerIndex: 0,
    explanation: "The question starts from a success, the success of rational inquiry, and asks why that success fits a mindless story so well."
  });
  add({
    id: "design-gap-09", difficulty: 2, subtype: "complexity", sourceConcept: "F.I.R.S.T.",
    prompt: "Fine-tuning says the constants are in a life-permitting range. Which abuse of that clue would become a gap?",
    choices: [
      "\"We cannot calculate one constant, so that missing number is the whole proof.\"",
      "\"The permitted range is narrow, and that needs explanation.\"",
      "\"Keep measuring.\"",
      "\"Do not confuse this with running down.\""
    ],
    answerIndex: 0,
    explanation: "A missing measurement is not the fine-tuning argument. The narrow range is."
  });
  add({
    id: "design-gap-10", difficulty: 3, subtype: "complexity", sourceConcept: "specified complexity",
    prompt: "Two sticky notes are on a lab bench. Note A: \"Unknown, therefore God.\" Note B: \"This string matches a code we already know how to read.\" Which note is specified complexity?",
    choices: ["Note B", "Note A", "Both", "Neither"],
    answerIndex: 0,
    explanation: "Note B points at a match to a known kind of pattern. Note A is the gap."
  });
  add({
    id: "design-first-12", difficulty: 4, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "A single conversation mentions expanding space, a beginning, and math that works. How many F.I.R.S.T. clues just appeared?",
    choices: ["Three", "One", "None", "Five, because every sentence contains all five"],
    answerIndex: 0,
    explanation: "Stretched-out heavens, time's beginning, and intelligibility can show up together. They are still distinct clues, not one blurred word."
  });
  add({
    id: "design-gap-11", difficulty: 4, subtype: "complexity", sourceConcept: "irreducible complexity (Behe, bacterial flagellum)",
    prompt: "You cannot name every protein in the flagellum from memory. Does that turn your design point into a gap?",
    choices: [
      "No. A gap would be using the missing names as the proof. The coordinated function can still be the point.",
      "Yes. Any forgotten name cancels observation.",
      "Yes, because Behe's example is defined as ignorance.",
      "No, because memory verses replace the lab."
    ],
    answerIndex: 0,
    explanation: "Honesty about what you have not memorized is not the same as arguing from a hole. Do not invent the protein list either."
  });
  add({
    id: "design-first-13", difficulty: 2, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Which letter of F.I.R.S.T. belongs to a cosmos that is spending its usable energy?",
    choices: ["R", "F", "I", "S"],
    answerIndex: 0,
    explanation: "R is Running down. F is Fine-tuned, I is Intelligible, S is Stretched-out heavens."
  });
  add({
    id: "design-first-14", difficulty: 2, subtype: "first", sourceConcept: "F.I.R.S.T.",
    prompt: "Which letter belongs to constants in a life-permitting range?",
    choices: ["F", "T", "R", "S"],
    answerIndex: 0,
    explanation: "F is Fine-tuned. T is Time had a beginning."
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
