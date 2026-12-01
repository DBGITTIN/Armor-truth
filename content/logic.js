/**
 * LOGIC PUZZLES — suicide claims and turn-arounds.
 * Original practice, unverified against the book.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var data = root.AOT_DATA;
  function add(fields) {
    fields.type = "logic";
    fields.stat = fields.stat || "wisdom";
    data.items.push(item(fields));
  }

  add({
    id: "logic-p01-01", part: 1, difficulty: 1, subtype: "suicide", sourceConcept: "suicide claims (Koukl)",
    prompt: "Classify the claim: \"There is no such thing as truth.\"",
    choices: [
      "Suicide claim — if it is true, it is not true that there is no truth.",
      "A solid historical measurement.",
      "Only a taste, like a favorite color.",
      "A scientific reading from a thermometer."
    ],
    answerIndex: 0,
    explanation: "The sentence wants to be a truth while denying that truths exist. Koukl's label for that kind of collapse is a suicide claim."
  });
  add({
    id: "logic-p01-02", part: 1, difficulty: 1, subtype: "suicide", sourceConcept: "suicide claims (Koukl)",
    prompt: "Classify: \"No one can know anything.\"",
    choices: [
      "Suicide claim — the speaker claims to know at least this.",
      "A humble fact that leaves knowledge intact.",
      "A taste claim about music.",
      "The law of non-contradiction."
    ],
    answerIndex: 0,
    explanation: "If nobody can know anything, the speaker cannot know the sentence they just offered."
  });
  add({
    id: "logic-p01-03", part: 1, difficulty: 2, subtype: "suicide", sourceConcept: "suicide claims (Koukl)",
    prompt: "Classify: \"You should never say that anyone's moral belief is wrong.\"",
    choices: [
      "Suicide claim — it says a moral belief is wrong, namely the belief that some moral beliefs are wrong.",
      "A lab report.",
      "A claim that cannot be turned around.",
      "The definition of specified complexity."
    ],
    answerIndex: 0,
    explanation: "The sentence is itself a moral correction. It does the thing it forbids."
  });
  add({
    id: "logic-p01-04", part: 1, difficulty: 2, subtype: "suicide", sourceConcept: "suicide claims (Koukl)",
    prompt: "Classify: \"Language has no meaning,\" said in a sentence offered as meaningful.",
    choices: [
      "Suicide claim — the protest uses the meaning it denies.",
      "A careful definition of a fact claim.",
      "A Kalam premise.",
      "A manuscript count."
    ],
    answerIndex: 0,
    explanation: "If the words succeed in communicating, meaning has already shown up."
  });
  add({
    id: "logic-p01-05", part: 1, difficulty: 3, subtype: "suicide", sourceConcept: "taste vs. fact truth (Noyes)",
    prompt: "Classify: \"There are no moral facts, and it is wrong to say there are.\"",
    choices: [
      "Suicide claim — \"it is wrong\" tries to be a moral fact.",
      "A consistent taste claim with no extra step.",
      "A fine-tuning measurement.",
      "A resurrection witness report."
    ],
    answerIndex: 0,
    explanation: "The second half borrows the moral authority the first half erased."
  });
  add({
    id: "logic-p01-06", part: 1, difficulty: 3, subtype: "suicide", sourceConcept: "suicide claims (Koukl)",
    prompt: "Classify: \"Science is the only source of real knowledge.\"",
    choices: [
      "Suicide claim if it is not itself a scientific result — it is a philosophical rule.",
      "A reading you can take from a thermometer.",
      "A taste about seasons.",
      "An armor piece."
    ],
    answerIndex: 0,
    explanation: "The sentence is not a lab finding. It is a claim about knowledge, sitting outside the only box it allows."
  });
  add({
    id: "logic-p01-07", part: 1, difficulty: 1, subtype: "ordinary", sourceConcept: "taste vs. fact truth (Noyes)",
    prompt: "Classify: \"I prefer winter to summer.\"",
    choices: [
      "A taste claim. It reports a preference and does not defeat itself.",
      "A suicide claim about weather.",
      "A Kalam conclusion.",
      "A moral-law proof."
    ],
    answerIndex: 0,
    explanation: "Nobody has to share the preference. The sentence does not pretend to be more than taste."
  });
  add({
    id: "logic-p01-08", part: 1, difficulty: 2, subtype: "ordinary", sourceConcept: "taste vs. fact truth (Noyes)",
    prompt: "Classify: \"The apostles claimed that Jesus rose bodily.\"",
    choices: [
      "A fact claim about what was preached. It might be true or false, but it is not a taste.",
      "A suicide claim.",
      "A preference for spring.",
      "A god-of-the-gaps move."
    ],
    answerIndex: 0,
    explanation: "Historical claims are fact claims. Sorting the kind of claim is not the same as deciding the claim."
  });
  add({
    id: "logic-p01-09", part: 1, difficulty: 2, subtype: "turnaround", sourceConcept: "suicide claims (Koukl)",
    prompt: "Turn it around: \"You should never push your moral view on anyone.\"",
    choices: [
      "That instruction is itself a moral view being pushed.",
      "The sentence is a temperature reading.",
      "Moral views cannot be named.",
      "The turn-around would be to agree that pushing is always kind."
    ],
    answerIndex: 0,
    explanation: "A turn-around asks whether the rule survives being applied to itself."
  });
  add({
    id: "logic-p01-10", part: 1, difficulty: 3, subtype: "turnaround", sourceConcept: "suicide claims (Koukl)",
    prompt: "Turn it around: \"It is arrogant to say your view is true.\"",
    choices: [
      "That sentence says a view is true, namely that confidence is arrogant.",
      "Arrogance is a manuscript.",
      "The sentence refuses to make any claim.",
      "Truth and arrogance are the same word."
    ],
    answerIndex: 0,
    explanation: "The critic is confident that your confidence is the problem. The turn-around makes that confidence visible."
  });
  add({
    id: "logic-p01-11", part: 1, difficulty: 4, subtype: "turnaround", sourceConcept: "law of non-contradiction",
    prompt: "Someone says logic does not apply to religious claims. What is the strongest turn-around?",
    choices: [
      "That announcement is offered as a logical limit on religious claims, so it uses the tool it bans.",
      "Religion is taste, so the sentence is about music.",
      "Logic is an armor piece from Part 10 only.",
      "A limit cannot be stated in words."
    ],
    answerIndex: 0,
    explanation: "Rules about what may be discussed are still claims. They do not get a holiday from the law of non-contradiction."
  });
  add({
    id: "logic-p04-01", part: 4, difficulty: 2, subtype: "turnaround", sourceConcept: "C. S. Lewis's crooked line argument", stat: "wisdom",
    prompt: "\"Nothing is really wrong; people only dislike things.\" A minute later the speaker calls a massacre wicked. What should you notice?",
    choices: [
      "The word wicked reaches for a straight line their first sentence erased.",
      "The massacre was a taste, so wicked is a flavor.",
      "Dislike and wicked are perfect synonyms here.",
      "Lewis's picture says crooked lines need no straightness."
    ],
    answerIndex: 0,
    explanation: "The turn-around is gentle and precise: their protest is better than their theory."
  });
  add({
    id: "logic-p09-01", part: 9, difficulty: 2, subtype: "turnaround", sourceConcept: "common objections",
    prompt: "Turn it around: \"Nobody has the right to say a worldview is false.\"",
    choices: [
      "Then they have no right to say that your worldview is false for thinking some are false.",
      "Worldviews cannot be described.",
      "Rights are fine-tuning constants.",
      "The sentence is a verse completion."
    ],
    answerIndex: 0,
    explanation: "The ban on judging worldviews is a judgment about a worldview."
  });
  add({
    id: "logic-p09-02", part: 9, difficulty: 3, subtype: "suicide", sourceConcept: "common objections",
    prompt: "Classify: \"It is true that nothing is true.\"",
    choices: [
      "Suicide claim, in one short step.",
      "A stable foundation.",
      "A taste about hymns.",
      "A resurrection alternative that covers the tomb."
    ],
    answerIndex: 0,
    explanation: "The sentence is the pattern in miniature. Practice hearing it quickly."
  });
  add({
    id: "logic-p12-01", part: 12, difficulty: 2, subtype: "suicide", sourceConcept: "worldviews and other faiths",
    prompt: "Provisional part. Classify: \"All paths are equally true, and your path is false for denying that.\"",
    choices: [
      "The second half cancels the first. Equal truth cannot include a uniquely false path.",
      "The sentence is a consistent mercy definition.",
      "Paths are armor pieces.",
      "It is a draft gloss of emet."
    ],
    answerIndex: 0,
    explanation: "Sameness claims often smuggle a special exception for themselves."
  });
  add({
    id: "logic-p12-02", part: 12, difficulty: 3, subtype: "turnaround", sourceConcept: "worldviews",
    prompt: "\"You should not challenge other faiths.\" Turn it around without contempt.",
    choices: [
      "That challenge is aimed at my faith's duty to test claims. Why is your rule allowed to challenge mine?",
      "Other faiths cannot be named.",
      "Challenge means insult, so choose the insult.",
      "Turn-arounds are only for science class."
    ],
    answerIndex: 0,
    explanation: "The tone can stay peaceful. The logic still asks the rule to face itself."
  });
  add({
    id: "logic-p06-01", part: 6, difficulty: 2, subtype: "ordinary", sourceConcept: "Berean testing (Acts 17:11)", stat: "knowledge",
    prompt: "\"You cannot test an old book.\" Which logic mistake is that?",
    choices: [
      "Age is treated as if it were a verdict, which does not follow.",
      "A suicide claim about mathematics.",
      "A fine-tuning letter.",
      "A correct Berean test."
    ],
    answerIndex: 0,
    explanation: "Old claims can be examined. Calling them old does not finish the test."
  });
  add({
    id: "logic-p08-01", part: 8, difficulty: 2, subtype: "ordinary", sourceConcept: "apostolic (Oneness) view of Jesus", stat: "faith",
    prompt: "\"Jesus is a second true god, and there is only one true God.\" What does logic say?",
    choices: [
      "Those two halves cannot both be true in the same way.",
      "Both halves are the apostolic claim.",
      "Logic does not apply to identity.",
      "The sentence is a taste about names."
    ],
    answerIndex: 0,
    explanation: "The study's confession keeps God as one and Jesus as that God. A second true god breaks the first half."
  });
  add({
    id: "logic-p02-01", part: 2, difficulty: 3, subtype: "ordinary", sourceConcept: "Kalam cosmological argument", stat: "knowledge",
    prompt: "\"The universe began, and beginnings do not raise causal questions.\" What is weak here?",
    choices: [
      "It states a beginning and then excuses it from the question beginnings normally raise.",
      "It is the first Kalam premise stated carefully.",
      "It is a suicide claim about language.",
      "It is Lewis's crooked line."
    ],
    answerIndex: 0,
    explanation: "You can deny the Kalam premise, but you should notice that you are denying it, not pretending the question never appears."
  });
  add({
    id: "logic-p03-01", part: 3, difficulty: 3, subtype: "ordinary", sourceConcept: "specified complexity", stat: "knowledge",
    prompt: "\"We have not discovered the mechanism, therefore there is no mind behind the pattern.\" Which bad move is this?",
    choices: [
      "A gap used in the opposite direction: ignorance treated as a finished disproof.",
      "Specified complexity stated carefully.",
      "A Berean test.",
      "A mercy definition."
    ],
    answerIndex: 0,
    explanation: "Missing a mechanism is a reason to keep looking. It is not, by itself, a proof that mind is absent."
  });
  add({
    id: "logic-p10-01", part: 10, difficulty: 2, subtype: "turnaround", sourceConcept: "sharing your faith", stat: "courage",
    prompt: "\"Kind people never say a hope is true.\" Turn it around.",
    choices: [
      "That sentence says something is true about kind people. Clarity and kindness are being pulled apart on purpose.",
      "Kindness means volume.",
      "Hope is a fine-tuning constant.",
      "The sentence is a draft of yatsar."
    ],
    answerIndex: 0,
    explanation: "The gospel of peace keeps a reason and a gentle voice together. The ban on saying what you hope is not neutral."
  });
  add({
    id: "logic-p14-01", part: 14, difficulty: 3, subtype: "ordinary", sourceConcept: "sex and identity", stat: "courage",
    prompt: "\"Feelings are the only facts, and you are wrong to disagree.\" What should you notice?",
    choices: [
      "The second half treats a disagreement as a fact, which the first half said feelings alone can be.",
      "Both halves are a draft gloss.",
      "The sentence is a Kalam premise.",
      "Nothing. Intensity settles every question."
    ],
    answerIndex: 0,
    explanation: "Even here, a turn-around can stay kind. The logic snag does not give anyone permission to mock."
  });
  add({
    id: "logic-p11-01", part: 11, difficulty: 2, subtype: "ordinary", sourceConcept: "prayer and doubt", stat: "faith",
    prompt: "\"If you have a question, your prayer is fake.\" What kind of leap is that?",
    choices: [
      "It treats an open question as if it were a closed refusal.",
      "It is the definition of Berean testing.",
      "It follows from fine-tuning.",
      "It is a careful suicide-claim label."
    ],
    answerIndex: 0,
    explanation: "The prayer tower separates asking from quitting. The sentence collapses them."
  });
  add({
    id: "logic-p05-01", part: 5, difficulty: 3, subtype: "ordinary", sourceConcept: "meaning and suffering", stat: "faith",
    prompt: "\"Suffering feels awful, therefore God is not real.\" What is the logic gap?",
    choices: [
      "A heavy feeling is treated as a complete proof, with the rest of the case set aside.",
      "The sentence is the law of non-contradiction.",
      "Feelings cannot be mentioned.",
      "The gap is that suffering is imaginary."
    ],
    answerIndex: 0,
    explanation: "Pain belongs in the conversation. It does not, by itself, finish every other question."
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
