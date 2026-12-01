/**
 * QUIZ AND TRUE/FALSE — Parts 9–14
 * Parts 12 and 13 are provisional themes. All items unverified.
 * No KJV sentences. No graphic content in Part 14.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var data = root.AOT_DATA;
  function add(fields) { data.items.push(item(fields)); }
  function tf(fields, isTrue) {
    fields.type = "truefalse";
    fields.choices = ["True", "False"];
    fields.answerIndex = isTrue ? 0 : 1;
    add(fields);
  }

  add({
    id: "quiz-p09-science-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "\"Science has disproved God\" is best answered by noticing which distinction?",
    choices: [
      "Science studies the world. A worldview claim that the world has no God is an extra step.",
      "Science is forbidden.",
      "Every scientific result is false.",
      "God is a lab instrument."
    ],
    answerIndex: 0,
    explanation: "The objection often slides from data to a worldview. The study asks you to separate those steps instead of scorning science or surrendering to the slide."
  });
  add({
    id: "quiz-p09-same-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "\"All religions teach the same thing.\" What is the problem if it is offered as a fact?",
    choices: [
      "Faiths make different claims, especially about who Jesus is, so sameness is not an honest summary.",
      "Different claims are not allowed to be noticed.",
      "Respect requires pretending the claims match.",
      "Jesus is described the same way in every faith."
    ],
    answerIndex: 0,
    explanation: "People deserve respect. Claims do not become identical because respect is required. This study keeps those two duties apart."
  });
  add({
    id: "quiz-p09-interpretation-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "Someone waves off your point with \"that is just your interpretation.\" What is a fair turn?",
    choices: [
      "Their dismissal is also an interpretation, so both readings still have to be tested.",
      "The phrase ends every conversation by magic.",
      "Interpretations cannot be better or worse.",
      "Only one person in a room is allowed to interpret."
    ],
    answerIndex: 0,
    explanation: "\"Just your interpretation\" is often used as a stop sign. It is itself a claim about your claim, and it can be questioned."
  });
  add({
    id: "quiz-p09-parents-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "\"You only believe this because of your parents.\" Which answer is strongest?",
    choices: [
      "A cause of a belief is not the same as a test of the belief.",
      "Parents being involved makes a claim automatically true.",
      "Parents being involved makes a claim automatically false.",
      "No one may ask where a belief came from."
    ],
    answerIndex: 0,
    explanation: "This is the same pattern as the Bible part: origin is not verdict. You can thank a parent and still test the claim."
  });
  add({
    id: "quiz-p09-evidence-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "\"There is no evidence\" ignores which kind of work this study has already been doing?",
    choices: [
      "It ignores beginnings, design clues, moral law, and historical witness claims as kinds of evidence.",
      "It ignores the rule that evidence is not allowed.",
      "It ignores the duty to mock.",
      "It ignores taste preferences about songs."
    ],
    answerIndex: 0,
    explanation: "\"No evidence\" often means \"no evidence of the one kind I already decided to count.\" The study asks what kinds of clues are already on the table."
  });
  add({
    id: "quiz-p09-evil-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 3,
    prompt: "An objection says suffering disproves God. Which link back into the study is fair?",
    choices: [
      "The objection uses a moral standard, which is itself part of the moral-law conversation.",
      "Suffering is not allowed to be mentioned.",
      "A moral standard disproves every use of the word evil.",
      "The objection is a measurement of fine-tuning."
    ],
    answerIndex: 0,
    explanation: "You can take the hurt seriously and still notice that \"this is evil\" reaches for the very moral law the study has been discussing."
  });
  add({
    id: "quiz-p09-claim-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 3,
    prompt: "What is the most useful way to see a common objection?",
    choices: [
      "As a claim that can be tested, spoken by a person who must not be mocked.",
      "As a weapon you are supposed to sneer at.",
      "As a taste that ends thought.",
      "As a verse you should invent if you cannot remember one."
    ],
    answerIndex: 0,
    explanation: "The training yard separates the claim from the person. Test one. Honor the other."
  });
  add({
    id: "quiz-p09-gaps-01",
    part: 9, sourceConcept: "common objections", type: "quiz", stat: "courage", difficulty: 4,
    prompt: "A classmate rejects a god-of-the-gaps argument. What should you not do?",
    choices: [
      "Do not defend a gap argument as if it were the study's design case.",
      "Do not keep investigating.",
      "Do not admit that a bad argument is bad.",
      "Do not distinguish ignorance from specified complexity."
    ],
    answerIndex: 0,
    explanation: "A bad argument for God is still a bad argument. The study would rather lose a gap and keep specified complexity than blur them to win a moment."
  });
  tf({
    id: "tf-p09-mock-01",
    part: 9, sourceConcept: "common objections", stat: "courage", difficulty: 1,
    prompt: "The goal of answering an objection is to make the other person feel small.",
    explanation: "Clarity is the goal. Contempt is a failure even when the claim you hold is true."
  }, false);
  tf({
    id: "tf-p09-science-01",
    part: 9, sourceConcept: "common objections", stat: "courage", difficulty: 2,
    prompt: "This study treats science and God as automatic enemies.",
    explanation: "Science is not the enemy in this bank. A worldview riding on top of science can still be questioned."
  }, false);
  tf({
    id: "tf-p09-same-01",
    part: 9, sourceConcept: "common objections", stat: "courage", difficulty: 1,
    prompt: "Respecting a person means agreeing that every religious claim is true.",
    explanation: "Respect and agreement are different duties. The study keeps both words honest."
  }, false);

  add({
    id: "quiz-p10-peace-01",
    part: 10, sourceConcept: "sharing your faith", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "What is \"the preparation of the gospel of peace\" training in this part?",
    choices: [
      "A readiness to explain hope without aggression.",
      "A plan to win every room by force of personality.",
      "A refusal to say that anything is true.",
      "A contest scored by embarrassment."
    ],
    answerIndex: 0,
    explanation: "The feet of the gospel are for walking toward people. Peace here is readiness and gentleness, not silence and not domination."
  });
  add({
    id: "quiz-p10-listen-01",
    part: 10, sourceConcept: "sharing your faith", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "Where does listening belong in a witness?",
    choices: [
      "Before and during the answer, so you are responding to a real person.",
      "Nowhere. Speed matters more than the person.",
      "Only after they have already agreed.",
      "Only if you have run out of verses to invent."
    ],
    answerIndex: 0,
    explanation: "Listening is not a delay tactic. It is part of telling the truth to a person rather than to a target."
  });
  add({
    id: "quiz-p10-reason-01",
    part: 10, sourceConcept: "sharing your faith", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "Which pair does Part 10 refuse to split apart? The related verse, 1 Peter 3:15, is cited with wording pending.",
    choices: [
      "Gentleness and a reason for your hope.",
      "Volume and victory.",
      "Silence and contempt.",
      "Panic and a script you do not understand."
    ],
    answerIndex: 0,
    explanation: "The study trains a calm readiness to give a reason. It does not quote the KJV line. The library will."
  });
  add({
    id: "quiz-p10-person-01",
    part: 10, sourceConcept: "sharing your faith", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "What is the goal of a gospel conversation in this study?",
    choices: [
      "A person who has actually heard the hope, not a trophy.",
      "A public win at any cost.",
      "A promise that they will agree today.",
      "A reason to avoid hard questions."
    ],
    answerIndex: 0,
    explanation: "You can lose a debate format and still have been faithful. You can win a debate and have failed the person."
  });
  add({
    id: "quiz-p10-feet-01",
    part: 10, sourceConcept: "Armor of God (Ephesians 6)", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "Which armor piece does sharing your faith equip in this game?",
    choices: [
      "Feet shod with the preparation of the gospel of peace",
      "The breastplate of righteousness",
      "The belt of truth",
      "The helmet of salvation"
    ],
    answerIndex: 0,
    explanation: "Part 10 maps to the feet, citing Ephesians 6:15. Five correct challenges in that part equip them. The verse text is pending."
  });
  add({
    id: "quiz-p10-pressure-01",
    part: 10, sourceConcept: "sharing your faith", type: "quiz", stat: "courage", difficulty: 3,
    prompt: "Which tactic is not the gospel of peace?",
    choices: [
      "Pressuring someone to agree before they have understood.",
      "Answering a real question.",
      "Admitting when you need to look something up.",
      "Speaking without contempt."
    ],
    answerIndex: 0,
    explanation: "Pressure can produce a nod and hide a person. Peace tells the truth and leaves room for an honest response."
  });
  add({
    id: "quiz-p10-kind-01",
    part: 10, sourceConcept: "sharing your faith", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "Can a witness be both clear and kind?",
    choices: [
      "Yes. Kindness is not the same as calling every claim true.",
      "No. Kindness means never naming a truth.",
      "No. Clarity requires a harsh voice.",
      "Only online, not in person."
    ],
    answerIndex: 0,
    explanation: "The part holds the pair together. A soft fog is not kindness, and a sharp tongue is not faithfulness."
  });
  add({
    id: "quiz-p10-unknown-01",
    part: 10, sourceConcept: "sharing your faith", type: "quiz", stat: "courage", difficulty: 4,
    prompt: "You do not know the answer to a hard question. What fits this part?",
    choices: [
      "Say so, offer to keep looking, and do not invent a verse or a fact.",
      "Invent a confident sentence so the moment feels strong.",
      "Insult the question.",
      "Pretend the question was not asked."
    ],
    answerIndex: 0,
    explanation: "Honesty about a limit is part of a trustworthy witness. Invented Scripture would break the rule this game is built on."
  });
  tf({
    id: "tf-p10-silence-01",
    part: 10, sourceConcept: "sharing your faith", stat: "courage", difficulty: 2,
    prompt: "The gospel of peace means you must never say that a claim is true.",
    explanation: "Peace is not vagueness. The witness still has a hope to explain."
  }, false);
  tf({
    id: "tf-p10-listen-01",
    part: 10, sourceConcept: "sharing your faith", stat: "courage", difficulty: 1,
    prompt: "Listening to a person is part of getting ready to share your faith.",
    explanation: "Readiness includes ears, not only a speech. The feet go toward a person, not toward an audience prop."
  }, true);
  tf({
    id: "tf-p10-trophy-01",
    part: 10, sourceConcept: "sharing your faith", stat: "courage", difficulty: 2,
    prompt: "A conversation that embarrasses someone is a success if your sentences were accurate.",
    explanation: "Accuracy matters, and so does the person. Contempt can tell the truth in a way that betrays the gospel of peace."
  }, false);

  add({
    id: "quiz-p11-honest-01",
    part: 11, sourceConcept: "prayer and doubt", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Where does this part tell you to carry doubt?",
    choices: [
      "Into prayer, honestly.",
      "Into silence, because doubt disqualifies you.",
      "Into a performance of fake certainty.",
      "Into mockery of people who still pray."
    ],
    answerIndex: 0,
    explanation: "Doubt is not a door that locks the prayer room. The study treats honest prayer as a faithful place for unresolved questions."
  });
  add({
    id: "quiz-p11-lever-01",
    part: 11, sourceConcept: "prayer and doubt", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Which picture of prayer does this study reject?",
    choices: [
      "Prayer as a lever that controls God if you say the right words.",
      "Prayer as dependence.",
      "Prayer as a place to tell the truth.",
      "Prayer as something you can do while you still have questions."
    ],
    answerIndex: 0,
    explanation: "Prayer is not a machine. The part refuses both superstition about technique and the idea that questions make prayer fake."
  });
  add({
    id: "quiz-p11-silence-01",
    part: 11, sourceConcept: "prayer and doubt", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "A prayer seems unanswered. What distinction does this part insist on?",
    choices: [
      "Silence is not the same thing as absence.",
      "Silence proves absence.",
      "Timing is always a sign you prayed the wrong mood.",
      "Unanswered prayers should be hidden from God."
    ],
    answerIndex: 0,
    explanation: "Waiting is painful. The study does not let that pain be rewritten as a simple proof that God is gone."
  });
  add({
    id: "quiz-p11-betrayal-01",
    part: 11, sourceConcept: "prayer and doubt", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Are questions automatically a betrayal of faith in this part?",
    choices: [
      "No. A question can be an act of faith.",
      "Yes. Any question ends faith.",
      "Only if the question is about prayer.",
      "Only if you say the question out loud."
    ],
    answerIndex: 0,
    explanation: "The part distinguishes honest questioning from a refusal to seek. Bringing the question to God is faith under strain."
  });
  add({
    id: "quiz-p11-shield-01",
    part: 11, sourceConcept: "Armor of God (Ephesians 6)", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Why do Part 11 challenges count toward the shield of faith?",
    choices: [
      "The provisional armor table ties the shield to suffering and to prayerful doubt.",
      "The shield is only a Part 1 logic tool.",
      "Prayer replaces every other armor piece.",
      "Doubt is the enemy you are supposed to mock."
    ],
    answerIndex: 0,
    explanation: "Parts 5 and 11 share the shield. Correct answers in either part move that piece forward. Ephesians 6:16 is the citation; the wording is pending."
  });
  add({
    id: "quiz-p11-eph-01",
    part: 11, sourceConcept: "prayer and doubt", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Ephesians 6:18 is reserved on the verse list for which theme?",
    choices: [
      "Prayer.",
      "Fine-tuning constants.",
      "Nuremberg.",
      "Specified complexity."
    ],
    answerIndex: 0,
    explanation: "The reference is stored without the KJV text. If the book uses a different prayer passage, the library can retarget the card."
  });
  add({
    id: "quiz-p11-kinds-01",
    part: 11, sourceConcept: "prayer and doubt", type: "quiz", stat: "faith", difficulty: 3,
    prompt: "Which doubt still belongs in the prayer tower?",
    choices: [
      "\"I asked, and I do not understand the wait, but I am still talking to you.\"",
      "\"I refuse every question including my own.\"",
      "\"I will pretend I never wondered.\"",
      "\"Silence is proof, so I will not be honest.\""
    ],
    answerIndex: 0,
    explanation: "The faithful sentence can include confusion. Pretending is the thing the tower is built to avoid."
  });
  add({
    id: "quiz-p11-closed-01",
    part: 11, sourceConcept: "prayer and doubt", type: "quiz", stat: "faith", difficulty: 4,
    prompt: "How is a closed doubt different from an open one in this part?",
    choices: [
      "A closed doubt refuses to test or to pray. An open doubt asks and stays in the conversation with God.",
      "There is no difference.",
      "Open doubt means you have already quit.",
      "Closed doubt is the Berean model."
    ],
    answerIndex: 0,
    explanation: "The study is not romantic about every attitude called doubt. Some doubt seeks. Some doubt slams the door. Prayer is the place the seeking kind belongs."
  });
  tf({
    id: "tf-p11-never-01",
    part: 11, sourceConcept: "prayer and doubt", stat: "faith", difficulty: 1,
    prompt: "A real believer, in this study, never has a doubt.",
    explanation: "The part exists because real believers bring real questions. Doubt is not the same thing as play-acting."
  }, false);
  tf({
    id: "tf-p11-silence-01",
    part: 11, sourceConcept: "prayer and doubt", stat: "faith", difficulty: 1,
    prompt: "An unanswered prayer is, by itself, proof that God is absent.",
    explanation: "Timing and absence are not the same. The study insists on that distinction."
  }, false);
  tf({
    id: "tf-p11-honest-01",
    part: 11, sourceConcept: "prayer and doubt", stat: "faith", difficulty: 2,
    prompt: "You can tell God the truth about a silent season and still be faithful.",
    explanation: "Honesty is not the opposite of faith here. Performance is the thing that gets refused."
  }, true);

  add({
    id: "quiz-p12-worldview-01",
    part: 12, sourceConcept: "worldviews", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "Provisional part: what is a worldview, in this game's working definition?",
    choices: [
      "The set of answers a person lives by about origin, morality, meaning, and destiny.",
      "A favorite color.",
      "A science instrument.",
      "A verse that has not been supplied yet."
    ],
    answerIndex: 0,
    explanation: "This definition is an assumption until the book's Part 12 title and terms are confirmed. It is marked provisional in the part file."
  });
  add({
    id: "quiz-p12-consistent-01",
    part: 12, sourceConcept: "worldviews", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "Which test belongs on a worldview in this provisional part?",
    choices: [
      "Does it contradict itself?",
      "Do I enjoy its music?",
      "Is it old?",
      "Did a friend say it loudly?"
    ],
    answerIndex: 0,
    explanation: "Consistency is the law of non-contradiction applied to a whole way of life. A worldview that defeats itself cannot be a foundation."
  });
  add({
    id: "quiz-p12-live-01",
    part: 12, sourceConcept: "worldviews", type: "quiz", stat: "wisdom", difficulty: 2,
    prompt: "What does \"livability\" mean in this provisional part?",
    choices: [
      "Can a person actually live the claim, or does ordinary life borrow a standard the claim denies?",
      "Is the claim popular?",
      "Does the claim avoid every moral word?",
      "Can the claim be shouted?"
    ],
    answerIndex: 0,
    explanation: "A view that says moral outrage is meaningless, while living by moral outrage, is hard to inhabit honestly. That is a livability question."
  });
  add({
    id: "quiz-p12-jesus-01",
    part: 12, sourceConcept: "worldviews and other faiths", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "Why does \"all religions are the same\" fail a basic test here?",
    choices: [
      "They do not give the same answer to who Jesus is.",
      "They use different buildings, and buildings are the whole faith.",
      "Respect is impossible if claims differ.",
      "Only one religion has ever made a claim."
    ],
    answerIndex: 0,
    explanation: "The apostolic claim that Jesus is the one true God is not what every faith says. Sameness talk erases real differences."
  });
  add({
    id: "quiz-p12-respect-01",
    part: 12, sourceConcept: "worldviews and other faiths", type: "quiz", stat: "wisdom", difficulty: 1,
    prompt: "Which pair is correct in this provisional part?",
    choices: [
      "Respect the person. Do not pretend contradictory claims are the same claim.",
      "Respect requires agreement.",
      "Disagreement requires contempt.",
      "Other faiths may not be studied."
    ],
    answerIndex: 0,
    explanation: "The council chamber is for clear comparison without sneering. Provisional copy, waiting on the book's own chapter."
  });
  add({
    id: "quiz-p12-path-01",
    part: 12, sourceConcept: "worldviews and other faiths", type: "quiz", stat: "wisdom", difficulty: 3,
    prompt: "\"All paths lead to the same place\" is itself what?",
    choices: [
      "A claim that has to be tested, not a free pass out of testing.",
      "A measurement.",
      "The law of non-contradiction.",
      "A draft gloss of a Greek word."
    ],
    answerIndex: 0,
    explanation: "The sentence is a worldview claim. It does not hover above the rules it wants to cancel."
  });
  add({
    id: "quiz-p12-contradict-01",
    part: 12, sourceConcept: "law of non-contradiction", type: "quiz", stat: "wisdom", difficulty: 4,
    prompt: "Two faiths describe Jesus in contradictory ways. What follows from the law of non-contradiction?",
    choices: [
      "They cannot both be true in the same way at the same time.",
      "They must both be true because they are religious.",
      "The law does not apply to faith.",
      "Contradictions prove that persons may be mocked."
    ],
    answerIndex: 0,
    explanation: "Part 1 still holds in the council chamber. Charity does not suspend the law of non-contradiction."
  });
  tf({
    id: "tf-p12-tolerance-01",
    part: 12, sourceConcept: "worldviews and other faiths", stat: "wisdom", difficulty: 2,
    prompt: "Provisional part: tolerance means you are never allowed to say that a claim is false.",
    explanation: "That rule would defeat itself the moment it called the opposite view false. Respect does not require that suicide claim."
  }, false);
  tf({
    id: "tf-p12-same-01",
    part: 12, sourceConcept: "worldviews and other faiths", stat: "wisdom", difficulty: 1,
    prompt: "Provisional part: different faiths are just one claim wearing different clothes.",
    explanation: "Clothes and claims are not the same. The part treats real differences, especially about Jesus, as real."
  }, false);
  tf({
    id: "tf-p12-test-01",
    part: 12, sourceConcept: "worldviews", stat: "wisdom", difficulty: 2,
    prompt: "A worldview can be examined for consistency.",
    explanation: "That examination is the point of the provisional council chamber. The book's own tests should replace these if they differ."
  }, true);

  add({
    id: "quiz-p13-victims-01",
    part: 13, sourceConcept: "judgment and mercy", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Provisional part: why does this study refuse to shrug at evil?",
    choices: [
      "If victims matter, evil is not a small thing.",
      "Victims are less important than keeping every conversation pleasant.",
      "Evil is only a taste.",
      "Judgment is a hobby with no link to love."
    ],
    answerIndex: 0,
    explanation: "This framing is provisional until the book confirms Part 13. The working theme is that love does not call cruelty fine."
  });
  add({
    id: "quiz-p13-shrug-01",
    part: 13, sourceConcept: "judgment and mercy", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "What is mercy, in this provisional chapter's working definition?",
    choices: [
      "God's kindness, which does not rename evil as good.",
      "A shrug.",
      "A threat you use to win an argument.",
      "The decision that justice does not exist."
    ],
    answerIndex: 0,
    explanation: "Mercy is not denial. The provisional court holds kindness and moral seriousness together."
  });
  add({
    id: "quiz-p13-fear-01",
    part: 13, sourceConcept: "judgment and mercy", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Which witness does this provisional part call poor?",
    choices: [
      "Fear-mongering that uses dread as the engine of the message.",
      "A clear word about justice.",
      "Kindness that still tells the truth.",
      "Hope that the story does not end in cruelty."
    ],
    answerIndex: 0,
    explanation: "The game deliberately avoids graphic images. A witness built on panic is not the mercy this room is practicing."
  });
  add({
    id: "quiz-p13-together-01",
    part: 13, sourceConcept: "judgment and mercy", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Which pairing matches the Mercy Court's provisional theme?",
    choices: [
      "Justice and mercy belong together.",
      "Justice without any goodness, as a spectacle.",
      "Mercy that says nothing was ever wrong.",
      "Silence about victims so nobody feels awkward."
    ],
    answerIndex: 0,
    explanation: "The assumption, flagged for the author, is that the book holds God's judgment and God's mercy as friends, not as opposites that cancel."
  });
  add({
    id: "quiz-p13-hope-01",
    part: 13, sourceConcept: "judgment and mercy", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "How does the resurrection part touch this provisional theme?",
    choices: [
      "Hope of life beyond the grave says cruelty is not the last word.",
      "The resurrection makes justice unnecessary.",
      "Hope means victims do not matter.",
      "A future hope erases present evil."
    ],
    answerIndex: 0,
    explanation: "The link is thematic and provisional. A risen Lord is hope that death and injustice do not get the ending. Exact book connections wait on the library."
  });
  add({
    id: "quiz-p13-cruel-01",
    part: 13, sourceConcept: "judgment and mercy", type: "quiz", stat: "faith", difficulty: 3,
    prompt: "A friend hears \"judgment\" and thinks \"cruelty for its own sake.\" What should you clarify?",
    choices: [
      "In this provisional theme, judgment says victims matter. It is not presented as cruelty enjoyed.",
      "The friend is right that cruelty is the goal.",
      "Judgment means there is no mercy.",
      "The word should be shouted until they flinch."
    ],
    answerIndex: 0,
    explanation: "Clarify without theater. The room exists to correct a cartoon, not to draw a harsher one."
  });
  add({
    id: "quiz-p13-engine-01",
    part: 13, sourceConcept: "judgment and mercy", type: "quiz", stat: "faith", difficulty: 4,
    prompt: "Which sentence would you retire from a youth witness, on this provisional reading?",
    choices: [
      "\"If I can make you afraid enough, I have done my job.\"",
      "\"Evil is not nothing.\"",
      "\"Mercy does not lie about evil.\"",
      "\"I will tell you the truth without trying to scare you into a nod.\""
    ],
    answerIndex: 0,
    explanation: "Fear as a tool treats the person as a lock to pick. The provisional part rejects that engine."
  });
  tf({
    id: "tf-p13-evil-01",
    part: 13, sourceConcept: "judgment and mercy", stat: "faith", difficulty: 2,
    prompt: "Provisional part: a loving God, in this study's working theme, never calls anything evil.",
    explanation: "Love that cannot name evil cannot stand with the harmed. The provisional theme refuses that picture."
  }, false);
  tf({
    id: "tf-p13-graphic-01",
    part: 13, sourceConcept: "judgment and mercy", stat: "faith", difficulty: 1,
    prompt: "This game uses graphic punishment scenes to teach judgment.",
    explanation: "It does not. The content stays conceptual on purpose, and even that framing is provisional."
  }, false);
  tf({
    id: "tf-p13-mercy-01",
    part: 13, sourceConcept: "judgment and mercy", stat: "faith", difficulty: 2,
    prompt: "Mercy, in this provisional theme, tells the truth about evil instead of waving it off.",
    explanation: "That is the working definition until the book supplies the chapter's own words."
  }, true);

  add({
    id: "quiz-p14-feelings-01",
    part: 14, sourceConcept: "sex and identity", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "Which sentence matches the Counselor's Chamber?",
    choices: [
      "Feelings are real, and they are not by themselves the highest fact about a person.",
      "Feelings are fake, so ignore anyone who hurts.",
      "Feelings are the only fact there is.",
      "Identity is a joke."
    ],
    answerIndex: 0,
    explanation: "The room takes feelings seriously and refuses to make them the whole of reality. Nothing here is graphic."
  });
  add({
    id: "quiz-p14-body-01",
    part: 14, sourceConcept: "sex and identity", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "How does this study's working theme speak about the body?",
    choices: [
      "The body is part of the person, not a costume that does not count.",
      "The body is an embarrassment to be insulted.",
      "The body is a fine-tuning constant.",
      "The body is irrelevant to identity."
    ],
    answerIndex: 0,
    explanation: "The provisional pastoral tone, waiting on the book, is that God forms whole persons. The body is included in that gift."
  });
  add({
    id: "quiz-p14-yatsar-01",
    part: 14, sourceConcept: "yatsar", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "The Hebrew word yatsar appears on a matching card. How should you treat that card right now?",
    choices: [
      "As a draft gloss that says God forms persons, until the library replaces it with the book's wording.",
      "As a finished KJV quotation.",
      "As a joke about feelings.",
      "As a Part 3 physics constant."
    ],
    answerIndex: 0,
    explanation: "The concept the game is allowed to teach is that God forms human beings. The word card is marked DRAFT so the book's definition can replace it."
  });
  add({
    id: "quiz-p14-contempt-01",
    part: 14, sourceConcept: "sex and identity", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "What tone does this part require when identity is the topic?",
    choices: [
      "Truth without contempt.",
      "Contempt, if the truth is on your side.",
      "Silence, because truth is unkind by definition.",
      "A public tease."
    ],
    answerIndex: 0,
    explanation: "The chamber has two chairs, not a stage. You tell the truth and you refuse to make a person the punchline."
  });
  add({
    id: "quiz-p14-friend-01",
    part: 14, sourceConcept: "sex and identity", type: "quiz", stat: "courage", difficulty: 1,
    prompt: "A friend is confused about identity. What are they not?",
    choices: [
      "A punchline.",
      "A person.",
      "Someone who can be told the truth.",
      "Someone who can be listened to."
    ],
    answerIndex: 0,
    explanation: "Confusion is not comedy. The study's youth audience is practiced in staying, listening, and speaking carefully."
  });
  add({
    id: "quiz-p14-taste-01",
    part: 14, sourceConcept: "taste vs. fact truth (Noyes)", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "\"My feelings are the highest fact about me\" borrows which earlier distinction?",
    choices: [
      "Taste versus fact. A strong feeling is real without automatically being the final fact.",
      "Fine-tuning versus running down.",
      "Nuremberg versus manuscripts.",
      "There is no earlier distinction that could matter."
    ],
    answerIndex: 0,
    explanation: "Part 1 still helps. Intensity is not the same thing as truth. The application is pastoral, and the book's own cases should replace this example if needed."
  });
  add({
    id: "quiz-p14-dignity-01",
    part: 14, sourceConcept: "sex and identity", type: "quiz", stat: "courage", difficulty: 2,
    prompt: "Where does this part ground a person's dignity?",
    choices: [
      "In being a person God formed, not in winning an argument.",
      "In being louder than other people.",
      "In never being confused.",
      "In mocking the confused."
    ],
    answerIndex: 0,
    explanation: "Dignity is not earned by having an easy story. The working theme says every person matters because God made persons."
  });
  add({
    id: "quiz-p14-stay-01",
    part: 14, sourceConcept: "sex and identity", type: "quiz", stat: "courage", difficulty: 3,
    prompt: "Which three moves belong together in the chamber?",
    choices: [
      "Listen, tell the truth, and stay.",
      "Tease, leave, and post about it.",
      "Agree with every feeling, then disappear.",
      "Invent a verse, raise your voice, and keep score."
    ],
    answerIndex: 0,
    explanation: "The trio is the room's practice: presence, honesty, and endurance. Graphic detail is intentionally not part of the drill."
  });
  add({
    id: "quiz-p14-invent-01",
    part: 14, sourceConcept: "sex and identity", type: "quiz", stat: "courage", difficulty: 4,
    prompt: "Which identity claim does this provisional theme reject?",
    choices: [
      "A person is only what they invent, and the body does not count.",
      "A person is more than a feeling.",
      "A person should be spoken to without contempt.",
      "A person has dignity."
    ],
    answerIndex: 0,
    explanation: "Self-invention as the whole story is the claim under examination. The author should replace this wording with the book's own if the chapter is more specific."
  });
  tf({
    id: "tf-p14-mock-01",
    part: 14, sourceConcept: "sex and identity", stat: "courage", difficulty: 1,
    prompt: "Mockery is the counsel this chamber trains.",
    explanation: "It trains the opposite. Truth is required, and contempt is refused."
  }, false);
  tf({
    id: "tf-p14-feelings-01",
    part: 14, sourceConcept: "sex and identity", stat: "courage", difficulty: 2,
    prompt: "A loud feeling is automatically the final fact about who a person is.",
    explanation: "Feelings matter and still are not the highest fact by themselves. That is the chamber's working distinction."
  }, false);
  tf({
    id: "tf-p14-dignity-01",
    part: 14, sourceConcept: "sex and identity", stat: "courage", difficulty: 1,
    prompt: "Every person in the conversation has dignity because they are a person God formed.",
    explanation: "Dignity is not reserved for the person who is winning. Both chairs in the room are occupied by people God made."
  }, true);
})(typeof globalThis !== "undefined" ? globalThis : this);
