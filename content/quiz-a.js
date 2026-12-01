/**
 * QUIZ AND TRUE/FALSE — Parts 1–4
 * UNVERIFIED original summaries. Not book text. KJV wording is not quoted.
 * Factory stamps libraryId:null and verified:false.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var data = root.AOT_DATA;
  function add(fields) {
    data.items.push(item(fields));
  }
  function tf(fields, isTrue) {
    fields.type = "truefalse";
    fields.choices = ["True", "False"];
    fields.answerIndex = isTrue ? 0 : 1;
    add(fields);
  }

  add({
    id: "quiz-p01-lnc-01",
    part: 1, sourceConcept: "law of non-contradiction", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "Which sentence states the law of non-contradiction?",
    choices: [
      "A claim and its denial cannot both be true in the same way at the same time.",
      "Every claim is true for the person who likes it.",
      "A claim becomes true when a crowd repeats it.",
      "Opposite claims are both true whenever the topic is religion."
    ],
    answerIndex: 0,
    explanation: "The law of non-contradiction says a statement and its opposite cannot both hold in the same sense at the same time. That is a rule of thought, not a private taste."
  });
  add({
    id: "quiz-p01-suicide-01",
    part: 1, sourceConcept: "suicide claims (Koukl)", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "A classmate says, \"There is no such thing as truth.\" What is the problem with that sentence if it is offered as a truth?",
    choices: [
      "If the sentence is true, then it is not true that there is no truth.",
      "It is only a problem if a teacher hears it.",
      "It is a taste claim, like preferring one color.",
      "It is a measurement from a science lab."
    ],
    answerIndex: 0,
    explanation: "Koukl calls a self-defeating statement a suicide claim. \"There is no truth\" tries to be a truth, so it pulls the rug out from under itself."
  });
  add({
    id: "quiz-p01-noyes-01",
    part: 1, sourceConcept: "taste vs. fact truth (Noyes)", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "Which of these is a fact claim rather than a taste claim?",
    choices: [
      "The resurrection was preached as a real event by people who said they were witnesses.",
      "I like quieter songs better than loud ones.",
      "Winter feels cozier to me than summer.",
      "Blue is the most pleasant color."
    ],
    answerIndex: 0,
    explanation: "Following Noyes, this study separates taste (\"I prefer this\") from fact (\"this is the case\"). A historical claim is in the fact category even before you decide whether it holds."
  });
  add({
    id: "quiz-p01-relative-01",
    part: 1, sourceConcept: "taste vs. fact truth (Noyes)", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "Someone says, \"Two plus two equals four is true for you, not for me.\" What has gone wrong?",
    choices: [
      "A fact claim is being treated as if it were only a taste.",
      "Math is always a matter of favorite numbers.",
      "Disagreement is impossible, so the sentence cannot be said.",
      "The sentence is a careful use of the law of non-contradiction."
    ],
    answerIndex: 0,
    explanation: "Preference language cannot do the work of a fact claim. You may dislike arithmetic and still be facing a claim that is not about your taste."
  });
  add({
    id: "quiz-p01-witness-01",
    part: 1, sourceConcept: "law of non-contradiction", type: "quiz", stat: "wisdom", difficulty: 2,
    prompt: "Why does a hidden contradiction hurt a Christian witness?",
    choices: [
      "People cannot be asked to trust a message that cancels itself.",
      "Contradictions are fine if the speaker is sincere.",
      "Only scientists are allowed to notice contradictions.",
      "A contradiction proves that every religious claim is taste."
    ],
    answerIndex: 0,
    explanation: "A witness asks someone to take a claim seriously. If the claim defeats itself, there is nothing solid left to consider."
  });
  add({
    id: "quiz-p01-koukl-term-01",
    part: 1, sourceConcept: "suicide claims (Koukl)", type: "quiz", stat: "wisdom", difficulty: 2,
    prompt: "In this study, what does Koukl's label \"suicide claim\" name?",
    choices: [
      "A statement that defeats itself when it is treated as true.",
      "Any sentence spoken by a person who is sad.",
      "A verse that has not been memorized.",
      "A scientific theory about the brain."
    ],
    answerIndex: 0,
    explanation: "The label is about logic, not about harming a person. A suicide claim cannot stand as a foundation because it erases itself."
  });
  add({
    id: "quiz-p01-equal-01",
    part: 1, sourceConcept: "suicide claims (Koukl)", type: "quiz", stat: "wisdom", difficulty: 3,
    prompt: "\"All opinions are equally true\" is offered as a rule for every topic. Which description fits best?",
    choices: [
      "It is a self-defeating rule, because it treats itself as more true than the opinion that opinions are not equal.",
      "It is a lab result about how brains store memory.",
      "It is the law of non-contradiction stated carefully.",
      "It is a taste claim and therefore cannot be discussed."
    ],
    answerIndex: 0,
    explanation: "The rule claims a privileged truth: that no opinion is more true than another. That privilege is exactly what the rule denies. It is a suicide claim."
  });
  add({
    id: "quiz-p01-plantinga-01",
    part: 1, sourceConcept: "Plantinga's evolutionary argument against naturalism", type: "quiz", stat: "wisdom", difficulty: 4,
    prompt: "What is Plantinga's evolutionary argument against naturalism getting at?",
    choices: [
      "If unguided evolution and naturalism were both true, we would have little reason to trust that our minds aim at truth rather than mere survival.",
      "Evolution proves that every moral judgment is a taste.",
      "Science is forbidden to a Christian.",
      "A mind can be trusted only if it never changes an opinion."
    ],
    answerIndex: 0,
    explanation: "This is an attributed summary of Plantinga, not a quotation and not yet checked against the book. The point is that a purely unguided story of our minds undercuts the naturalist's confidence in reasoning, including reasoning for naturalism."
  });
  tf({
    id: "tf-p01-lnc-01",
    part: 1, sourceConcept: "law of non-contradiction", stat: "wisdom", difficulty: 1,
    prompt: "A claim and its opposite can both be true in the same way at the same time.",
    explanation: "That is the denial of the law of non-contradiction. The study treats that law as a basic rule of clear thought."
  }, false);
  tf({
    id: "tf-p01-noyes-01",
    part: 1, sourceConcept: "taste vs. fact truth (Noyes)", stat: "wisdom", difficulty: 1,
    prompt: "\"I like this song\" and \"this event happened\" are the same kind of claim.",
    explanation: "One reports a taste. The other reports a fact. Noyes's distinction, as used in this study, keeps those jobs separate."
  }, false);
  tf({
    id: "tf-p01-suicide-01",
    part: 1, sourceConcept: "suicide claims (Koukl)", stat: "wisdom", difficulty: 2,
    prompt: "A suicide claim is a reliable foundation for a worldview.",
    explanation: "A self-defeating claim cannot carry a worldview. If it succeeds, it fails."
  }, false);
  tf({
    id: "tf-p01-disagree-01",
    part: 1, sourceConcept: "law of non-contradiction", stat: "wisdom", difficulty: 2,
    prompt: "The fact that people disagree about a question shows, all by itself, that the question has no true answer.",
    explanation: "Disagreement shows that the question is contested. It does not show that every answer is equal or that no answer is true."
  }, false);

  add({
    id: "quiz-p02-kalam-01",
    part: 2, sourceConcept: "Kalam cosmological argument", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "What is the first step of the Kalam cosmological argument, as this study uses it?",
    choices: [
      "Whatever begins to exist has a cause.",
      "Whatever anyone prefers is caused by that preference.",
      "The universe has no beginning and needs no cause.",
      "A cause is the same thing as a gap in a textbook."
    ],
    answerIndex: 0,
    explanation: "The Kalam argument starts from a general truth about beginnings: if something begins, it does not pop into being with no cause at all."
  });
  add({
    id: "quiz-p02-kalam-02",
    part: 2, sourceConcept: "Kalam cosmological argument", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "The second step of the Kalam argument, in this study, is which claim?",
    choices: [
      "The universe began to exist.",
      "The universe is a private taste.",
      "Moral outrage is only a chemical.",
      "Jesus is a symbol rather than a person."
    ],
    answerIndex: 0,
    explanation: "The argument applies the first step to the universe itself: the cosmos is not treated here as an eternal, beginningless thing."
  });
  add({
    id: "quiz-p02-kalam-03",
    part: 2, sourceConcept: "Kalam cosmological argument", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "If both Kalam steps hold, what follows?",
    choices: [
      "The universe has a cause.",
      "The universe has no cause and no beginning.",
      "Every religion teaches the same cause.",
      "Science is unable to study the world."
    ],
    answerIndex: 0,
    explanation: "The conclusion is modest and strong: a universe that began has a cause. The study then asks what kind of cause fits a beginning of time and space."
  });
  add({
    id: "quiz-p02-eternal-01",
    part: 2, sourceConcept: "Time had a beginning", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "Why does this study refuse to treat the past as an actual infinite series of moments we have already crossed?",
    choices: [
      "An endless series of past moments could never be finished, yet the present moment has arrived.",
      "Clocks are a matter of taste.",
      "Only poetry is allowed to talk about time.",
      "A beginning would make causes impossible."
    ],
    answerIndex: 0,
    explanation: "This is a plain-language form of the argument that the past is not an actually completed infinity. It supports the claim that time had a beginning. It is an original summary, not a quotation."
  });
  add({
    id: "quiz-p02-gap-01",
    part: 2, sourceConcept: "Kalam cosmological argument", type: "quiz", stat: "knowledge", difficulty: 3,
    prompt: "A friend says the Kalam argument is only \"we do not know the physics, so God.\" What is the best correction?",
    choices: [
      "The argument is not built on a missing mechanism. It is built on the claim that a beginning requires a cause.",
      "The friend is right: Kalam means we should stop doing science.",
      "Beginnings never raise causal questions.",
      "A cause and a textbook gap are the same idea."
    ],
    answerIndex: 0,
    explanation: "God-of-the-gaps reasoning hides in what we do not know. The Kalam steps are claims about beginnings and causes, and they can be examined directly."
  });
  add({
    id: "quiz-p02-self-01",
    part: 2, sourceConcept: "Kalam cosmological argument", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "Which reply best challenges \"the universe just explains itself\"?",
    choices: [
      "If the universe began, it was not already there to do the explaining.",
      "Self-explanation is the same as a taste preference.",
      "Only infinite pasts are allowed in this study.",
      "Causes are illegal in history class."
    ],
    answerIndex: 0,
    explanation: "Something that begins is not available beforehand to be its own cause. That is the pressure the beginning puts on a self-caused cosmos."
  });
  add({
    id: "quiz-p02-first-t-01",
    part: 2, sourceConcept: "F.I.R.S.T.", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "Which F.I.R.S.T. clue is specifically about the universe not having an eternal past?",
    choices: [
      "Time had a beginning",
      "Fine-tuned",
      "Running down",
      "Intelligible"
    ],
    answerIndex: 0,
    explanation: "T in F.I.R.S.T. stands for \"Time had a beginning.\" The other clues are real, but they are not this one."
  });
  add({
    id: "quiz-p02-kind-01",
    part: 2, sourceConcept: "Kalam cosmological argument", type: "quiz", stat: "knowledge", difficulty: 4,
    prompt: "A science article describes the early universe. Which extra claim is a worldview step, not a measurement?",
    choices: [
      "\"Therefore there is no cause behind the beginning.\"",
      "\"This model makes a prediction we can check.\"",
      "\"Here is how the temperature would change.\"",
      "\"This observation fits the model better than that one.\""
    ],
    answerIndex: 0,
    explanation: "Describing an early state is science. Declaring that the beginning has no cause is a further philosophical claim. The study wants those two steps kept apart."
  });
  tf({
    id: "tf-p02-begin-01",
    part: 2, sourceConcept: "Kalam cosmological argument", stat: "knowledge", difficulty: 1,
    prompt: "In this study, a beginning needs no explanation at all.",
    explanation: "The Kalam argument says the opposite: whatever begins to exist has a cause."
  }, false);
  tf({
    id: "tf-p02-eternal-01",
    part: 2, sourceConcept: "Time had a beginning", stat: "knowledge", difficulty: 2,
    prompt: "This study treats the material universe as eternal, with no beginning.",
    explanation: "Part 2 is built on a beginning. An eternal cosmos is the claim being challenged."
  }, false);
  tf({
    id: "tf-p02-cause-01",
    part: 2, sourceConcept: "Kalam cosmological argument", stat: "knowledge", difficulty: 1,
    prompt: "If the universe began to exist, the Kalam argument concludes that it has a cause.",
    explanation: "That is the conclusion of the two steps: beginnings have causes, and the universe began."
  }, true);

  add({
    id: "quiz-p03-first-f-01",
    part: 3, sourceConcept: "F.I.R.S.T.", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "A statement says the constants of nature sit in a narrow range that permits stable atoms and living things. Which F.I.R.S.T. clue is that?",
    choices: ["Fine-tuned", "Intelligible", "Running down", "Stretched-out heavens"],
    answerIndex: 0,
    explanation: "Fine-tuned names the surprise that so many settings are in the small range life requires. It is not a claim that every imaginable universe would have worked."
  });
  add({
    id: "quiz-p03-first-i-01",
    part: 3, sourceConcept: "F.I.R.S.T.", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "The universe can be described in mathematics that rational minds can follow. Which F.I.R.S.T. clue is that?",
    choices: ["Intelligible", "Running down", "Time had a beginning", "Fine-tuned"],
    answerIndex: 0,
    explanation: "Intelligible means the world is not a muddle. It yields to reason. Lennox presses this as a clue that mind is not an accident in a mindless story."
  });
  add({
    id: "quiz-p03-first-r-01",
    part: 3, sourceConcept: "F.I.R.S.T.", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "Usable energy is winding down, the way a fire burns its fuel. Which F.I.R.S.T. clue is that?",
    choices: ["Running down", "Stretched-out heavens", "Intelligible", "Fine-tuned"],
    answerIndex: 0,
    explanation: "Running down points to a cosmos that is spending itself. A process that is running down is easier to read as something that started than as something that has always been mid-spend."
  });
  add({
    id: "quiz-p03-first-s-01",
    part: 3, sourceConcept: "F.I.R.S.T.", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "Space is vast and has expanded. Which F.I.R.S.T. clue uses the study's phrase for that?",
    choices: ["Stretched-out heavens", "Running down", "Time had a beginning", "Intelligible"],
    answerIndex: 0,
    explanation: "\"Stretched-out heavens\" is the S in F.I.R.S.T. The exact Scripture line sometimes tied to this clue is pending the canonical library; the clue name itself is the one in the brief."
  });
  add({
    id: "quiz-p03-first-t-01",
    part: 3, sourceConcept: "F.I.R.S.T.", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "What does the T in F.I.R.S.T. stand for?",
    choices: [
      "Time had a beginning",
      "Taste is the final test",
      "Tradition replaces evidence",
      "Theories cannot be questioned"
    ],
    answerIndex: 0,
    explanation: "T is \"Time had a beginning.\" The letters are Fine-tuned, Intelligible, Running down, Stretched-out heavens, and Time had a beginning."
  });
  add({
    id: "quiz-p03-specified-01",
    part: 3, sourceConcept: "specified complexity", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "Which pattern is the best everyday picture of specified complexity?",
    choices: [
      "A long message that says something, not a random splash and not a simple repeat like ABCABC.",
      "A blank page.",
      "Any pile of rocks, because rocks are physical.",
      "A gap in a textbook where a chapter was never written."
    ],
    answerIndex: 0,
    explanation: "Specified complexity is improbable and specified: it matches an independent pattern, the way a sentence does. A mere gap in knowledge is a different thing."
  });
  add({
    id: "quiz-p03-behe-01",
    part: 3, sourceConcept: "irreducible complexity (Behe, bacterial flagellum)", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "What does this study mean by irreducible complexity, using Behe's bacterial flagellum as the example?",
    choices: [
      "A system of many parts that work together, where removing core parts leaves that function undone.",
      "Any object that is large.",
      "A gap we have not studied, offered as an argument.",
      "A taste preference about microscopes."
    ],
    answerIndex: 0,
    explanation: "Behe points to systems such as the bacterial flagellum as examples: the function depends on a set of coordinated parts. This is the study's example from the brief, still unverified against the book's own wording."
  });
  add({
    id: "quiz-p03-gaps-01",
    part: 3, sourceConcept: "specified complexity", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "Which sentence is a god-of-the-gaps move?",
    choices: [
      "We do not yet know how this works, so that lack of knowledge is itself the proof.",
      "This pattern matches the kind of thing minds produce, so mind is a serious candidate.",
      "We should keep investigating the mechanism.",
      "A beginning raises the question of a cause."
    ],
    answerIndex: 0,
    explanation: "Gaps shrink when knowledge grows. The study wants design reasoning to rest on what we do know about specified patterns, not on ignorance."
  });
  add({
    id: "quiz-p03-lennox-01",
    part: 3, sourceConcept: "Lennox on rational intelligibility", type: "quiz", stat: "knowledge", difficulty: 3,
    prompt: "What question does Lennox press about a rationally intelligible universe?",
    choices: [
      "Why is the universe the kind of place that rational minds can understand at all?",
      "Why are personal tastes so different?",
      "Why should Christians avoid mathematics?",
      "Why is every scientific paper automatically a disproof of God?"
    ],
    answerIndex: 0,
    explanation: "Lennox treats intelligibility as a clue. A cosmos that yields to math and reason is at home in a story that begins with mind. This is an attributed summary, not a quotation."
  });
  add({
    id: "quiz-p03-tune-01",
    part: 3, sourceConcept: "F.I.R.S.T.", type: "quiz", stat: "knowledge", difficulty: 3,
    prompt: "Fine-tuning is challenged by someone who says, \"We just got lucky, so stop asking.\" Which follow-up fits this study?",
    choices: [
      "Luck is a label, not an explanation of why so many conditions land in the life-permitting range.",
      "Luck means the question is a taste question.",
      "Fine-tuning means any constants at all would have produced life.",
      "Asking about causes is a god-of-the-gaps argument by definition."
    ],
    answerIndex: 0,
    explanation: "Calling a precise set of conditions \"luck\" does not remove the need for an explanation. The fine-tuning clue is that the range is narrow, not that curiosity should stop."
  });
  add({
    id: "quiz-p03-flagellum-02",
    part: 3, sourceConcept: "irreducible complexity (Behe, bacterial flagellum)", type: "quiz", stat: "knowledge", difficulty: 4,
    prompt: "A rotary motor in bacteria needs a set of coordinated parts for that rotary function. Which inference does this study allow, and which does it refuse?",
    choices: [
      "It allows an irreducible-complexity argument from the working system. It refuses \"we have not studied this, so God.\"",
      "It treats the motor as a taste preference.",
      "It says biological questions are off limits.",
      "It says any complex-looking object is automatically a Bible verse."
    ],
    answerIndex: 0,
    explanation: "The flagellum example is used as positive design reasoning from a coordinated system. It is not a license to skip the science or to argue from a blank spot."
  });
  tf({
    id: "tf-p03-tune-01",
    part: 3, sourceConcept: "F.I.R.S.T.", stat: "knowledge", difficulty: 1,
    prompt: "Fine-tuning means any arrangement of natural constants would have allowed life.",
    explanation: "Fine-tuning means the opposite: the life-permitting range is narrow."
  }, false);
  tf({
    id: "tf-p03-irreducible-01",
    part: 3, sourceConcept: "irreducible complexity (Behe, bacterial flagellum)", stat: "knowledge", difficulty: 3,
    prompt: "On the irreducible-complexity picture used here, removing a core part of the system leaves that function working as before.",
    explanation: "Irreducible complexity says the coordinated function is lost when core parts are removed. That is the feature Behe's example is meant to show."
  }, false);
  tf({
    id: "tf-p03-gaps-01",
    part: 3, sourceConcept: "specified complexity", stat: "knowledge", difficulty: 2,
    prompt: "Specified complexity and god-of-the-gaps reasoning are the same argument.",
    explanation: "One argues from a known kind of pattern. The other argues from what we do not know. The study separates them on purpose."
  }, false);

  add({
    id: "quiz-p04-nuremberg-01",
    part: 4, sourceConcept: "Nuremberg trials as moral law evidence", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "How does this study use the Nuremberg trials when it talks about moral law?",
    choices: [
      "\"We were ordered\" did not excuse grave evil, which only makes sense if a law stands above the state.",
      "The trials proved that the state is the highest moral authority.",
      "The trials showed that morality is only a taste, like food.",
      "The trials are used as a science experiment about galaxies."
    ],
    answerIndex: 0,
    explanation: "The study's point is evidential: courts reached past the local law to condemn what that law had allowed. That reach assumes a higher moral standard."
  });
  add({
    id: "quiz-p04-lewis-01",
    part: 4, sourceConcept: "C. S. Lewis's crooked line argument", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "What is Lewis's crooked-line picture doing in this study?",
    choices: [
      "You can only call a line crooked if you already have some idea of straight.",
      "Crooked and straight are tastes, so neither word means anything.",
      "Moral talk should be replaced by silence.",
      "A straight line proves that suffering is imaginary."
    ],
    answerIndex: 0,
    explanation: "Lewis's picture, summarized here and not quoted: moral protest assumes a standard. People call cruelty crooked because they already know something about straight."
  });
  add({
    id: "quiz-p04-conscience-01",
    part: 4, sourceConcept: "syneidesis", type: "quiz", stat: "wisdom", difficulty: 2,
    prompt: "This study treats conscience as evidence of a moral law. Which caution belongs with the Greek word syneidesis?",
    choices: [
      "The word card is a draft gloss until the canonical library supplies the book's own wording.",
      "The word proves that conscience is only a taste.",
      "Conscience means the state is always right.",
      "A draft gloss should be treated as a finished verse quotation."
    ],
    answerIndex: 0,
    explanation: "The concept in play is conscience as a witness to moral law. The matching card for syneidesis is marked as a draft gloss so nobody confuses it with the book's final wording."
  });
  add({
    id: "quiz-p04-state-01",
    part: 4, sourceConcept: "Nuremberg trials as moral law evidence", type: "quiz", stat: "wisdom", difficulty: 2,
    prompt: "A ruler says, \"If my law allows it, it cannot be wrong.\" Which response fits the moral-law part?",
    choices: [
      "Then nothing a state does could ever be condemned, which is exactly what Nuremberg refused.",
      "The ruler is right because power and goodness are the same thing.",
      "Moral words are only tastes, so the ruler's taste wins.",
      "Laws are fine-tuning constants from Part 3."
    ],
    answerIndex: 0,
    explanation: "If the state were the highest law, \"crime of the state\" would be a nonsense phrase. The trials spoke as if that phrase had meaning."
  });
  add({
    id: "quiz-p04-taste-01",
    part: 4, sourceConcept: "taste vs. fact truth (Noyes)", type: "quiz", stat: "wisdom", difficulty: 2,
    prompt: "Which sentence is a moral fact claim, as this study distinguishes it from a taste?",
    choices: [
      "Torturing a child for fun is wrong.",
      "I prefer quiet rooms.",
      "I like citrus more than chocolate.",
      "Navy and orange are my favorite colors."
    ],
    answerIndex: 0,
    explanation: "The moral sentence claims that something is wrong, not merely that the speaker dislikes it. The study refuses to collapse that into taste."
  });
  add({
    id: "quiz-p04-outrage-01",
    part: 4, sourceConcept: "C. S. Lewis's crooked line argument", type: "quiz", stat: "wisdom", difficulty: 3,
    prompt: "Someone says, \"Morality is nothing but personal taste,\" and then condemns a genocide as truly evil. What should you notice?",
    choices: [
      "The condemnation reaches for a standard their taste-only story does not contain.",
      "The condemnation proves that taste and fact are identical.",
      "Genocide is a fine-tuning constant.",
      "Outrage is a suicide claim because it uses words."
    ],
    answerIndex: 0,
    explanation: "Deep outrage treats the evil as really crooked. Lewis's picture says that move borrows a straight line the taste-only story cannot supply."
  });
  add({
    id: "quiz-p04-orders-01",
    part: 4, sourceConcept: "Nuremberg trials as moral law evidence", type: "quiz", stat: "wisdom", difficulty: 3,
    prompt: "Why is \"I was only following orders\" a weak moral defense in the lesson of Nuremberg?",
    choices: [
      "Orders can command a deed. They cannot, by themselves, make a wicked deed good.",
      "Orders are always morally perfect.",
      "A soldier has no duty to think.",
      "The trials decided that conscience is a myth."
    ],
    answerIndex: 0,
    explanation: "The study uses the trials as a public moment when conscience and a higher law were allowed to judge the commands of a state."
  });
  add({
    id: "quiz-p04-breastplate-01",
    part: 4, sourceConcept: "Armor of God (Ephesians 6)", type: "quiz", stat: "wisdom", difficulty: 2,
    prompt: "Which armor piece does this game map to the moral law, citing Ephesians 6:14 without quoting it?",
    choices: [
      "The breastplate of righteousness",
      "The belt of truth",
      "The helmet of salvation",
      "The sword of the Spirit"
    ],
    answerIndex: 0,
    explanation: "In the game's provisional Ephesians 6 table, the breastplate belongs to Part 4. The mapping file is the place to correct that if the book orders it differently. The verse wording is not in the game."
  });
  tf({
    id: "tf-p04-orders-01",
    part: 4, sourceConcept: "Nuremberg trials as moral law evidence", stat: "wisdom", difficulty: 1,
    prompt: "At the trials this study points to, \"We were ordered\" was accepted as a full moral excuse.",
    explanation: "The study's use of Nuremberg is that orders did not erase guilt. A law above the state was in view."
  }, false);
  tf({
    id: "tf-p04-lewis-01",
    part: 4, sourceConcept: "C. S. Lewis's crooked line argument", stat: "wisdom", difficulty: 2,
    prompt: "You can meaningfully call a line crooked without any idea of what straight would be.",
    explanation: "Lewis's picture says the opposite. \"Crooked\" borrows its meaning from \"straight.\""
  }, false);
  tf({
    id: "tf-p04-taste-01",
    part: 4, sourceConcept: "taste vs. fact truth (Noyes)", stat: "wisdom", difficulty: 2,
    prompt: "This study treats \"cruelty is wrong\" as nothing more than \"I dislike cruelty.\"",
    explanation: "The moral-law part refuses that reduction. A moral claim is handled as a fact claim about what is right, not as a menu preference."
  }, false);
})(typeof globalThis !== "undefined" ? globalThis : this);
