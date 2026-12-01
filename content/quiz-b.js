/**
 * QUIZ AND TRUE/FALSE — Parts 5–8
 * UNVERIFIED original summaries. Not book text. No KJV sentences.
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
    id: "quiz-p05-absence-01",
    part: 5, sourceConcept: "meaning and suffering", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Which statement matches this study's care with suffering?",
    choices: [
      "Pain is real, and pain by itself does not prove that God is absent.",
      "Pain is an illusion, so there is nothing to talk about.",
      "A cheerful slogan is the whole answer.",
      "If you hurt, you have failed the faith."
    ],
    answerIndex: 0,
    explanation: "The study refuses two cheap moves: pretending pain is fake, and pretending pain is a closed case against God."
  });
  add({
    id: "quiz-p05-slogan-01",
    part: 5, sourceConcept: "meaning and suffering", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "A friend is grieving. Which response fits the Garden of Hope better?",
    choices: [
      "Tell the truth about the hurt and stay, without offering a slogan as a substitute for love.",
      "Explain that their grief is only a mood and should be over by dinner.",
      "Announce that questions are a betrayal.",
      "Change the subject to a debate tactic."
    ],
    answerIndex: 0,
    explanation: "Meaning can be held while grief is honored. The study does not train young people to rush past a wound with a poster."
  });
  add({
    id: "quiz-p05-standard-01",
    part: 5, sourceConcept: "C. S. Lewis's crooked line argument", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Why does horror at suffering actually depend on a moral standard?",
    choices: [
      "Calling suffering evil borrows an idea of how things ought to be.",
      "Horror proves that moral words are empty.",
      "A standard would make compassion impossible.",
      "Only taste preferences can be horrified."
    ],
    answerIndex: 0,
    explanation: "The outrage that says \"this should not be\" is already using a straight line. That does not erase the pain. It shows the pain is being judged against a real good."
  });
  add({
    id: "quiz-p05-comfort-01",
    part: 5, sourceConcept: "meaning and suffering", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "How does this study distinguish meaning from comfort?",
    choices: [
      "A life can be meaningful even when it is not comfortable.",
      "Meaning and comfort are the same feeling.",
      "If you are uncomfortable, the claim is false.",
      "Comfort is the test of every doctrine."
    ],
    answerIndex: 0,
    explanation: "Comfort is a gift. It is not the definition of meaning. The study lets faith hold when explanations and ease both run short."
  });
  add({
    id: "quiz-p05-shield-01",
    part: 5, sourceConcept: "Armor of God (Ephesians 6)", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Which armor piece does this game tie to suffering and to prayerful doubt, citing Ephesians 6:16 without quoting it?",
    choices: [
      "The shield of faith",
      "The belt of truth",
      "The breastplate of righteousness",
      "The shoes of the gospel of peace"
    ],
    answerIndex: 0,
    explanation: "The provisional table gives the shield to Parts 5 and 11 together. Five correct challenges across those two parts equip it."
  });
  add({
    id: "quiz-p05-deny-01",
    part: 5, sourceConcept: "meaning and suffering", type: "quiz", stat: "faith", difficulty: 3,
    prompt: "Which move does this study refuse when evil is on the table?",
    choices: [
      "Denying that evil is real in order to make the problem disappear.",
      "Admitting that the pain is real.",
      "Asking what a moral protest assumes.",
      "Praying with someone instead of debating them into silence."
    ],
    answerIndex: 0,
    explanation: "A story that calls evil unreal cannot comfort a real wound, and it cannot explain why the wound feels like an injustice."
  });
  add({
    id: "quiz-p05-case-01",
    part: 5, sourceConcept: "meaning and suffering", type: "quiz", stat: "faith", difficulty: 3,
    prompt: "\"Suffering means God is not there\" is best described how, in this part?",
    choices: [
      "As a conclusion that skips the other evidence and treats pain as the only fact.",
      "As a lab measurement.",
      "As the law of non-contradiction.",
      "As a taste claim that nobody can discuss."
    ],
    answerIndex: 0,
    explanation: "Suffering is weighty evidence that must be faced. It is not, by itself, the whole case. Faith here is honest endurance, not a refusal to look."
  });
  add({
    id: "quiz-p05-hope-01",
    part: 5, sourceConcept: "meaning and suffering", type: "quiz", stat: "faith", difficulty: 4,
    prompt: "Which pairing fits a mature answer to suffering in this study?",
    choices: [
      "Grief can be told truthfully, and hope can still be held.",
      "Grief must be hidden or hope is fake.",
      "Hope requires saying the loss did not matter.",
      "The only faithful sentence is a slogan."
    ],
    answerIndex: 0,
    explanation: "The part holds two truths together: the wound is not fake, and it is not the last word. That is faith under pressure, not denial."
  });
  tf({
    id: "tf-p05-illusion-01",
    part: 5, sourceConcept: "meaning and suffering", stat: "faith", difficulty: 1,
    prompt: "This study teaches that pain is an illusion.",
    explanation: "Pain is treated as real. A faith that needs pain to be fake is not the faith this part is training."
  }, false);
  tf({
    id: "tf-p05-questions-01",
    part: 5, sourceConcept: "meaning and suffering", stat: "faith", difficulty: 1,
    prompt: "In this study, real faith means you are never allowed to ask a hard question.",
    explanation: "Hard questions are part of an honest faith. The failure is a slogan that refuses the question, not the question itself."
  }, false);
  tf({
    id: "tf-p05-meaning-01",
    part: 5, sourceConcept: "meaning and suffering", stat: "faith", difficulty: 2,
    prompt: "A life without constant comfort can still be a meaningful life.",
    explanation: "Meaning is not defined as ease. The study separates those ideas on purpose."
  }, true);

  add({
    id: "quiz-p06-berean-01",
    part: 6, sourceConcept: "Berean testing (Acts 17:11)", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "What is the Berean pattern this study highlights, citing Acts 17:11 without quoting it?",
    choices: [
      "Test a teaching by Scripture instead of only inheriting it or only sneering at it.",
      "Accept every new idea because it is new.",
      "Refuse every question about the Bible.",
      "Replace testing with volume."
    ],
    answerIndex: 0,
    explanation: "The Bereans are the model of testers. The verse wording waits on the canonical library. The practice does not: examine the claim."
  });
  add({
    id: "quiz-p06-origin-01",
    part: 6, sourceConcept: "Berean testing (Acts 17:11)", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "\"You only trust the Bible because of your family.\" What does that observation fail to settle?",
    choices: [
      "Whether the Bible's claims are true.",
      "Whether families exist.",
      "Whether people have histories.",
      "Whether questions can be asked."
    ],
    answerIndex: 0,
    explanation: "Where a belief came from is not, by itself, a test of the belief. The Berean move is to examine the teaching, not only the biography of the listener."
  });
  add({
    id: "quiz-p06-strobel-01",
    part: 6, sourceConcept: "Strobel and Wallace as testers", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "How does this study present Strobel?",
    choices: [
      "As a tester who examined Christian claims rather than only inheriting them.",
      "As a mascot who forbids questions.",
      "As a proof that old books cannot be studied.",
      "As a character in a parable about taste."
    ],
    answerIndex: 0,
    explanation: "Strobel is named in the brief as a tester. Extra biography is intentionally left out until the book confirms how he is used."
  });
  add({
    id: "quiz-p06-wallace-01",
    part: 6, sourceConcept: "Strobel and Wallace as testers", type: "quiz", stat: "knowledge", difficulty: 1,
    prompt: "How does this study present Wallace, alongside Strobel?",
    choices: [
      "As another tester of the claims, not as a substitute for your own testing.",
      "As a reason to stop reading Scripture.",
      "As proof that disagreement is impossible.",
      "As a fine-tuning constant."
    ],
    answerIndex: 0,
    explanation: "Wallace is paired with Strobel as someone who investigated. Their example invites testing. It does not replace it."
  });
  add({
    id: "quiz-p06-old-01",
    part: 6, sourceConcept: "Can we trust the Bible?", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "\"The Bible is old, so it cannot be tested.\" What is the mistake?",
    choices: [
      "Age does not make a text untestable. Old claims can still be examined.",
      "Old things are automatically true.",
      "Old things are automatically false.",
      "Testing is only for taste claims."
    ],
    answerIndex: 0,
    explanation: "Age is not a verdict. The study treats Scripture as something that can be investigated, including its manuscript history and the earliness of its claims, without inventing statistics the book may not use."
  });
  add({
    id: "quiz-p06-sword-01",
    part: 6, sourceConcept: "Armor of God (Ephesians 6)", type: "quiz", stat: "knowledge", difficulty: 2,
    prompt: "Which armor piece does this game map to trusting and using Scripture?",
    choices: [
      "The sword of the Spirit, the word of God",
      "The belt of truth",
      "The breastplate of righteousness",
      "The shield of faith"
    ],
    answerIndex: 0,
    explanation: "Part 6 equips the sword in the provisional table. Ephesians 6:17 is the citation. The KJV line itself is pending the library."
  });
  add({
    id: "quiz-p06-manuscripts-01",
    part: 6, sourceConcept: "Can we trust the Bible?", type: "quiz", stat: "knowledge", difficulty: 3,
    prompt: "Which claim is careful enough for this unverified study bank?",
    choices: [
      "The New Testament comes with a large, early manuscript tradition when set beside many other ancient works.",
      "The New Testament has exactly 5,555 manuscripts and no variants at all.",
      "Manuscripts do not exist, so testing is impossible.",
      "A single late copy is the whole story the study tells."
    ],
    answerIndex: 0,
    explanation: "Specific counts are easy to overstate and may not match the book, so the bank stays qualitative: early and plentiful, compared with many other ancient texts. The author can replace this with the book's figures."
  });
  add({
    id: "quiz-p06-tester-01",
    part: 6, sourceConcept: "Strobel and Wallace as testers", type: "quiz", stat: "knowledge", difficulty: 3,
    prompt: "What is the difference between a tester and a cheerleader in this part?",
    choices: [
      "A tester examines the claim. A cheerleader only defends a team.",
      "A tester refuses all evidence.",
      "A cheerleader is the Berean model.",
      "There is no difference if the team is religious."
    ],
    answerIndex: 0,
    explanation: "The study wants Berean courage: look hard, then stand. Inherited noise in either direction — blind trust or blind dismissal — skips the test."
  });
  add({
    id: "quiz-p06-examine-01",
    part: 6, sourceConcept: "Berean testing (Acts 17:11)", type: "quiz", stat: "knowledge", difficulty: 4,
    prompt: "Which approach best matches a Berean test of a Bible claim?",
    choices: [
      "Ask what was claimed, how early, and whether the text has been preserved carefully enough to study.",
      "Decide the answer from the speaker's personality alone.",
      "Treat every question as an attack.",
      "Quote a verse from memory even when the wording has not been supplied."
    ],
    answerIndex: 0,
    explanation: "Testing looks at the claim, the witnesses, and the text. This game will not invent KJV wording to fill a blank. Until the library arrives, verse completion stays closed."
  });
  tf({
    id: "tf-p06-questions-01",
    part: 6, sourceConcept: "Berean testing (Acts 17:11)", stat: "knowledge", difficulty: 1,
    prompt: "This study wants you to avoid every question about the Bible.",
    explanation: "The Berean pattern is to test teaching. Shutting down questions is the opposite of that pattern."
  }, false);
  tf({
    id: "tf-p06-family-01",
    part: 6, sourceConcept: "Berean testing (Acts 17:11)", stat: "knowledge", difficulty: 2,
    prompt: "The home where you first heard a claim settles whether the claim is true.",
    explanation: "Origin is not proof and it is not disproof. The claim still has to be tested."
  }, false);
  tf({
    id: "tf-p06-testers-01",
    part: 6, sourceConcept: "Strobel and Wallace as testers", stat: "knowledge", difficulty: 1,
    prompt: "Strobel and Wallace are used in this study as examples of people who investigated Christian claims.",
    explanation: "That is the role the brief assigns them: testers. Further biography waits on the book."
  }, true);

  add({
    id: "quiz-p07-bodily-01",
    part: 7, sourceConcept: "the resurrection", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "What kind of resurrection does this study say the apostles preached?",
    choices: [
      "A bodily resurrection, not a mere change of mood.",
      "A symbol that Jesus' ideas felt alive.",
      "A claim that the tomb did not matter.",
      "A taste preference about spring."
    ],
    answerIndex: 0,
    explanation: "The part treats the resurrection as a claimed event in history: a body, a tomb, and witnesses. It is not reduced to a metaphor."
  });
  add({
    id: "quiz-p07-tomb-01",
    part: 7, sourceConcept: "the resurrection", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Why does the empty tomb stay on the table in this study?",
    choices: [
      "A resurrection claim that leaves a known tomb unaddressed is a thinner story than the one the witnesses told.",
      "Tombs are always empty, so the detail is meaningless.",
      "The tomb proves every other religion true.",
      "The tomb is a fine-tuning constant."
    ],
    answerIndex: 0,
    explanation: "The study keeps the tomb in the case. Rival theories have to say something about it, not only about how the story feels."
  });
  add({
    id: "quiz-p07-hallucination-01",
    part: 7, sourceConcept: "the resurrection", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "What is a serious problem for a simple hallucination explanation?",
    choices: [
      "It has to cover a group of witnesses and a tomb, not only one private vision.",
      "Hallucinations are too scientific to mention.",
      "A vision would automatically empty a tomb.",
      "Witnesses never talk to each other."
    ],
    answerIndex: 0,
    explanation: "Private experiences do not, by themselves, produce an empty tomb or a shared claim that sent people out to preach a bodily rising."
  });
  add({
    id: "quiz-p07-theft-01",
    part: 7, sourceConcept: "the resurrection", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Why does \"the disciples stole the body\" struggle in this study's telling?",
    choices: [
      "It has to explain why people would suffer for a trick they themselves invented.",
      "Theft is impossible because bodies cannot be moved.",
      "The theory is too kind to the witnesses.",
      "Stolen-body theories are the same as fine-tuning."
    ],
    answerIndex: 0,
    explanation: "A known fraud is a hard thing to die for. The study treats the later courage of the witnesses as a fact the theft theory must face."
  });
  add({
    id: "quiz-p07-legend-01",
    part: 7, sourceConcept: "the resurrection", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Which description matches a legend theory that this part challenges?",
    choices: [
      "The rising was a vague story added long after anyone could check it.",
      "The rising was proclaimed early by people who claimed to be witnesses.",
      "The tomb and the witnesses are part of the case.",
      "Claims can be tested."
    ],
    answerIndex: 0,
    explanation: "The study's contrast is earliness and named witnesses, not a fog that arrived centuries later. Specific year-counts are left for the book so this bank does not invent them."
  });
  add({
    id: "quiz-p07-facts-01",
    part: 7, sourceConcept: "the resurrection", type: "quiz", stat: "faith", difficulty: 3,
    prompt: "A rival theory explains the disciples' feelings but not the tomb or the public preaching. What should you say?",
    choices: [
      "A rival has to explain the same facts, not a smaller and easier story.",
      "Feelings are the only fact that matters.",
      "Any alternative automatically wins.",
      "Public preaching cannot be discussed."
    ],
    answerIndex: 0,
    explanation: "Good objections shrink the mystery. Weak ones change the subject. The resurrection part trains you to ask which facts a theory actually covers."
  });
  add({
    id: "quiz-p07-helmet-01",
    part: 7, sourceConcept: "Armor of God (Ephesians 6)", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "The helmet of salvation is shared, in this game, by which two parts?",
    choices: [
      "The resurrection and the identity of Jesus",
      "Truth and logic, and the moral law",
      "Design, and sharing your faith",
      "Prayer, and worldviews only"
    ],
    answerIndex: 0,
    explanation: "Parts 7 and 8 together equip the helmet once five correct challenges are logged across them. That mapping is provisional."
  });
  add({
    id: "quiz-p07-metaphor-01",
    part: 7, sourceConcept: "the resurrection", type: "quiz", stat: "faith", difficulty: 4,
    prompt: "Someone says, \"I accept the resurrection as a metaphor for spring.\" Which reply fits the study?",
    choices: [
      "The apostolic claim was stronger than a season. It was that Jesus rose bodily.",
      "A metaphor and a bodily claim are the same claim.",
      "Spring proves every tomb story false.",
      "Metaphors cannot be discussed without quoting a verse from memory."
    ],
    answerIndex: 0,
    explanation: "You can respect a person's metaphor and still say it is not the claim the witnesses made. The study keeps the bodily claim in view."
  });
  tf({
    id: "tf-p07-metaphor-01",
    part: 7, sourceConcept: "the resurrection", stat: "faith", difficulty: 1,
    prompt: "This study treats the resurrection as only a metaphor for a feeling.",
    explanation: "The claim on the table is bodily. A feeling-only reading is one of the reductions the part challenges."
  }, false);
  tf({
    id: "tf-p07-witness-01",
    part: 7, sourceConcept: "the resurrection", stat: "faith", difficulty: 2,
    prompt: "People who claimed to be witnesses are part of the resurrection case in this study.",
    explanation: "The witnesses are not a side note. Hallucination, theft, and legend theories are asked to account for them."
  }, true);
  tf({
    id: "tf-p07-late-01",
    part: 7, sourceConcept: "the resurrection", stat: "faith", difficulty: 2,
    prompt: "This study says the resurrection was first whispered centuries after anyone involved had died, with no early proclamation.",
    explanation: "The study's telling is the opposite: an early witness claim, not a late fog. Exact dates belong to the book, not to invented precision here."
  }, false);

  add({
    id: "quiz-p08-one-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "According to this study's apostolic teaching, how many true Gods are there?",
    choices: [
      "One.",
      "A committee of gods.",
      "One god per religion, all equally the true God.",
      "None, because Jesus was only a teacher."
    ],
    answerIndex: 0,
    explanation: "The study's position is that God is one. It does not teach many true Gods."
  });
  add({
    id: "quiz-p08-jesus-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "Who is Jesus, in the apostolic position this game is built to teach?",
    choices: [
      "The one true God, not a second god and not a teacher only.",
      "A second god alongside the true God.",
      "A symbol with no real life.",
      "One enlightened master among many equals."
    ],
    answerIndex: 0,
    explanation: "Jesus is confessed here as the one true God. The study rejects both a mere-teacher reduction and any picture of Jesus as an extra god."
  });
  add({
    id: "quiz-p08-col-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Colossians 2:9 is cited for which study claim? The verse wording is still pending the library.",
    choices: [
      "The fullness of God dwells in Jesus bodily.",
      "Jesus is one god in a group of true gods.",
      "The body of Jesus did not matter.",
      "Colossians forbids talking about who Jesus is."
    ],
    answerIndex: 0,
    explanation: "The game states the study position and the reference. It does not supply KJV wording. The canonical library will fill the verse-completion card."
  });
  add({
    id: "quiz-p08-teacher-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 1,
    prompt: "A neighbor says, \"Jesus was a fine teacher and nothing more.\" What does this part say?",
    choices: [
      "He taught with authority, and he is more than a teacher: he is the one true God.",
      "Teachers cannot say true things.",
      "\"Nothing more\" is exactly the apostolic claim.",
      "His teaching matters and his identity does not."
    ],
    answerIndex: 0,
    explanation: "The study does not deny that Jesus taught. It denies that \"teacher only\" is enough."
  });
  add({
    id: "quiz-p08-second-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Which sentence contradicts this study?",
    choices: [
      "Jesus is a second god beside the one true God.",
      "God is one.",
      "Jesus is the one true God.",
      "The fullness of God dwells in Jesus bodily."
    ],
    answerIndex: 0,
    explanation: "A second god would be another god. The apostolic position in this study is that God is one and Jesus is that God."
  });
  add({
    id: "quiz-p08-worship-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "If Jesus is the one true God, which practice follows in this study?",
    choices: [
      "Worship belongs to him as God, not as a creature we admire from a distance.",
      "Worship belongs to no one.",
      "Worship is divided among many true gods.",
      "Worship is only a taste, like music volume."
    ],
    answerIndex: 0,
    explanation: "The identity claim is practical. The study's confession leads to worship of Jesus as God, not as a lesser being."
  });
  add({
    id: "quiz-p08-helmet-01",
    part: 8, sourceConcept: "Armor of God (Ephesians 6)", type: "quiz", stat: "faith", difficulty: 2,
    prompt: "Why is the helmet of salvation tied to this part as well as to the resurrection?",
    choices: [
      "Salvation is in the Jesus this study confesses, and the resurrection is how that hope was vindicated.",
      "Helmets are a Part 3 fine-tuning example.",
      "The helmet replaces the need to say who Jesus is.",
      "Salvation is a taste preference."
    ],
    answerIndex: 0,
    explanation: "The provisional table links the helmet to Parts 7 and 8. Who Jesus is and the fact that he rose are one hope, not two hobbies."
  });
  add({
    id: "quiz-p08-reduction-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 3,
    prompt: "Which set of reductions does this part refuse?",
    choices: [
      "Jesus as a mere teacher, Jesus as a symbol only, and Jesus as an extra god.",
      "Jesus as the one true God.",
      "God as one.",
      "The body of Jesus as a real body."
    ],
    answerIndex: 0,
    explanation: "The apostolic confession is specific. It is not a vague compliment, and it is not a slide into many gods."
  });
  add({
    id: "quiz-p08-deut-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 3,
    prompt: "Deuteronomy 6:4 is on the verse list as a reference only. Which theme is it waiting to support?",
    choices: [
      "God is one.",
      "There are many true gods.",
      "Taste is the highest test.",
      "The universe had no beginning."
    ],
    answerIndex: 0,
    explanation: "The reference is provisional in the sense that the library must confirm the book uses it, but the theme it is reserved for is the oneness of God. The words of the verse are not invented here."
  });
  add({
    id: "quiz-p08-case-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", type: "quiz", stat: "faith", difficulty: 4,
    prompt: "A friend says, \"We can keep Jesus as an inspired man and leave God in a separate category.\" What does this study answer?",
    choices: [
      "That split makes Jesus less than the one true God, which is not the apostolic confession.",
      "The split is exactly Colossians 2:9.",
      "Inspired means the same thing as God, so there is no question.",
      "Categories do not matter if everyone is polite."
    ],
    answerIndex: 0,
    explanation: "Politeness can stay. The claim cannot be thinned. Jesus is not filed as a creature beside God in this study."
  });
  tf({
    id: "tf-p08-many-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", stat: "faith", difficulty: 1,
    prompt: "This study teaches that there are many true Gods.",
    explanation: "God is one. Many true Gods would contradict the apostolic position the game is required to keep."
  }, false);
  tf({
    id: "tf-p08-teacher-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", stat: "faith", difficulty: 1,
    prompt: "\"Jesus was only a wise teacher\" matches this study's apostolic claim.",
    explanation: "A teacher-only Jesus is one of the claims this part explicitly refuses."
  }, false);
  tf({
    id: "tf-p08-fullness-01",
    part: 8, sourceConcept: "apostolic (Oneness) view of Jesus", stat: "faith", difficulty: 2,
    prompt: "This study teaches that the fullness of God dwells in Jesus bodily, citing Colossians 2:9.",
    explanation: "That is the study position. The KJV sentence is not reproduced here; the library will supply the wording."
  }, true);
})(typeof globalThis !== "undefined" ? globalThis : this);
