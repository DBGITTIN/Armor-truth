/**
 * COMEBACK CARDS — DRAFT WORDING
 * ------------------------------
 * Every card is draft:true. The engine shows a draft banner.
 * These are original practice scenes, not the book's scripts.
 * Replace verbatim when the canonical library arrives.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var data = root.AOT_DATA;
  function card(fields) {
    fields.type = "comeback";
    fields.draft = true;
    fields.stat = fields.stat || "courage";
    if (!fields.explanation) {
      fields.explanation = "DRAFT — awaiting canonical wording. The best reply is clear and does not shame the person.";
    }
    data.items.push(item(fields));
  }

  card({
    id: "comeback-p01-01", part: 1, difficulty: 1, sourceConcept: "taste vs. fact truth (Noyes)",
    theySay: "Truth is whatever works for you. Do not push facts on me.",
    options: [
      { quality: "best", text: "If it is only what works for me, I cannot even say that to you as a fact. Some claims are about the world, not about my taste." },
      { quality: "mixed", text: "Maybe facts are personal, but I still like my facts better." },
      { quality: "poor", text: "Then your view is silly and you should feel silly." }
    ]
  });
  card({
    id: "comeback-p01-02", part: 1, difficulty: 2, sourceConcept: "suicide claims (Koukl)",
    theySay: "There is no truth. Stop acting like your sentences matter.",
    options: [
      { quality: "best", text: "If there is no truth, that sentence is not true either. I think you are actually reaching for a real point, so let's name it." },
      { quality: "mixed", text: "There is truth because I said so." },
      { quality: "poor", text: "People who say that are not worth answering." }
    ]
  });
  card({
    id: "comeback-p01-03", part: 1, difficulty: 2, sourceConcept: "law of non-contradiction",
    theySay: "Two opposite answers can both be fully true. That is how smart people talk.",
    options: [
      { quality: "best", text: "They can both be partly onto something, but they cannot both be true in the same way at the same time. Otherwise the words stop meaning anything." },
      { quality: "mixed", text: "Opposites bother me, so I avoid them." },
      { quality: "poor", text: "Smart people agree with me. You don't." }
    ]
  });
  card({
    id: "comeback-p01-04", part: 1, difficulty: 3, sourceConcept: "Plantinga's evolutionary argument against naturalism",
    theySay: "My mind is just chemistry that helped my ancestors survive. So I trust it completely when it says God is impossible.",
    options: [
      { quality: "best", text: "If your mind was never aimed at truth, only at survival, that undercuts the big conclusion too. Plantinga's point is a warning light, not an insult." },
      { quality: "mixed", text: "Chemistry is fake. Ignore science." },
      { quality: "poor", text: "Anyone who mentions evolution is dishonest." }
    ]
  });
  card({
    id: "comeback-p02-01", part: 2, difficulty: 1, sourceConcept: "Kalam cosmological argument", stat: "knowledge",
    theySay: "The universe just began. Things do not need causes if they are big enough.",
    options: [
      { quality: "best", text: "Size does not erase the question. Whatever begins still raises the question of a cause. That is the Kalam step." },
      { quality: "mixed", text: "Big things are confusing, so I do not think about them." },
      { quality: "poor", text: "You only say that because you slept through class." }
    ]
  });
  card({
    id: "comeback-p02-02", part: 2, difficulty: 2, sourceConcept: "Time had a beginning", stat: "knowledge",
    theySay: "The past is infinite. We got here somehow, so infinity is no problem.",
    options: [
      { quality: "best", text: "If the past were an endless series, it is hard to see how we would ever arrive at today. A finished infinite past is the strange part." },
      { quality: "mixed", text: "Infinity is a religious word, so scientists cannot use it." },
      { quality: "poor", text: "Infinite pasts are for people who hate meaning." }
    ]
  });
  card({
    id: "comeback-p03-01", part: 3, difficulty: 1, sourceConcept: "specified complexity", stat: "knowledge",
    theySay: "You see design because you want to. Any pattern will do if you are desperate.",
    options: [
      { quality: "best", text: "Not any pattern. Specified complexity is a pattern that matches a message, not a blot and not a simple repeat. Wanting it does not create that difference." },
      { quality: "mixed", text: "I see design in everything, including blank paper." },
      { quality: "poor", text: "Desperate is a word for your side only." }
    ]
  });
  card({
    id: "comeback-p03-02", part: 3, difficulty: 2, sourceConcept: "specified complexity", stat: "knowledge",
    theySay: "That is a god-of-the-gaps argument. You do not know, so you shout God.",
    options: [
      { quality: "best", text: "A gap argument hides in ignorance. I am pointing at the kind of pattern minds are known to produce. If I slide into 'we do not know, so God,' call that out." },
      { quality: "mixed", text: "All arguments are gaps, so mine is fine." },
      { quality: "poor", text: "Gaps are for scientists. Faith does not need thinking." }
    ]
  });
  card({
    id: "comeback-p03-03", part: 3, difficulty: 3, sourceConcept: "Lennox on rational intelligibility", stat: "knowledge",
    theySay: "The universe obeys math. That is the opposite of a mind behind it.",
    options: [
      { quality: "best", text: "Why should a mindless story yield a world that minds can decode? Lennox treats that intelligibility as a clue, not as an embarrassment." },
      { quality: "mixed", text: "Math is only a school subject, so it cannot count." },
      { quality: "poor", text: "People who like math are avoiding real life." }
    ]
  });
  card({
    id: "comeback-p04-01", part: 4, difficulty: 1, sourceConcept: "Nuremberg trials as moral law evidence", stat: "wisdom",
    theySay: "Right and wrong are whatever the law of the land says this year.",
    options: [
      { quality: "best", text: "Then a state could never commit a crime. The Nuremberg lesson is that some orders are wrong even when they are legal." },
      { quality: "mixed", text: "Laws are boring, so morality is boring." },
      { quality: "poor", text: "Your country is the bad one and mine is pure." }
    ]
  });
  card({
    id: "comeback-p04-02", part: 4, difficulty: 2, sourceConcept: "C. S. Lewis's crooked line argument", stat: "wisdom",
    theySay: "Morality is just preference. Also, that cruelty was truly evil.",
    options: [
      { quality: "best", text: "I hear the second sentence reaching for a straight line. If morality is only preference, 'truly evil' does not have anywhere to stand." },
      { quality: "mixed", text: "Preferences are evil. That is my preference." },
      { quality: "poor", text: "You contradicted yourself, so you are a bad person." }
    ]
  });
  card({
    id: "comeback-p05-01", part: 5, difficulty: 1, sourceConcept: "meaning and suffering", stat: "faith",
    theySay: "My family is hurting. If God were real he would not allow it, so do not talk to me.",
    options: [
      { quality: "best", text: "I will not hand you a slogan. The hurt is real. I also do not believe pain is the only word, and I can sit with you without pretending I can explain it away." },
      { quality: "mixed", text: "Pain proves you should cheer up." },
      { quality: "poor", text: "You are weak for still being sad." }
    ]
  });
  card({
    id: "comeback-p05-02", part: 5, difficulty: 3, sourceConcept: "meaning and suffering", stat: "faith",
    theySay: "Calling suffering evil is just chemicals. Nothing is really wrong.",
    options: [
      { quality: "best", text: "Then the protest against suffering loses its force too. The fact that we reach for the word evil is part of the clue, not a glitch to be mocked." },
      { quality: "mixed", text: "Chemicals are not real." },
      { quality: "poor", text: "People in pain are bad at philosophy, so ignore them." }
    ]
  });
  card({
    id: "comeback-p06-01", part: 6, difficulty: 1, sourceConcept: "Berean testing (Acts 17:11)", stat: "knowledge",
    theySay: "You only believe the Bible because you grew up around it.",
    options: [
      { quality: "best", text: "That may be where I started. It does not settle whether the claims are true. The Berean move is to test them." },
      { quality: "mixed", text: "Growing up with it makes it automatically true." },
      { quality: "poor", text: "Growing up without it makes you unable to think." }
    ]
  });
  card({
    id: "comeback-p06-02", part: 6, difficulty: 2, sourceConcept: "Strobel and Wallace as testers", stat: "knowledge",
    theySay: "Nobody serious has ever investigated this. Believers just defend the family book.",
    options: [
      { quality: "best", text: "This study points to testers like Strobel and Wallace, and it still asks me to test the claims myself. Inheritance is not the whole story." },
      { quality: "mixed", text: "Famous names mean I never have to look." },
      { quality: "poor", text: "Serious people are the ones who already agree with me." }
    ]
  });
  card({
    id: "comeback-p07-01", part: 7, difficulty: 2, sourceConcept: "the resurrection", stat: "faith",
    theySay: "The resurrection is a legend that grew after everyone who could check it was gone.",
    options: [
      { quality: "best", text: "The study treats it as an early witness claim, with a tomb and people who said they saw him. A late legend has to explain why that story starts so close to the events." },
      { quality: "mixed", text: "Legends are always false, including every history book." },
      { quality: "poor", text: "Only gullible people mention tombs." }
    ]
  });
  card({
    id: "comeback-p07-02", part: 7, difficulty: 3, sourceConcept: "the resurrection", stat: "faith",
    theySay: "They hallucinated, stole the body, or both. Any of those is easier.",
    options: [
      { quality: "best", text: "Easier is not the same as covering the facts. A hallucination does not empty a tomb, and a theft they knew about makes their later suffering very strange." },
      { quality: "mixed", text: "Those theories are rude, so they are false." },
      { quality: "poor", text: "I refuse to hear alternative theories at all." }
    ]
  });
  card({
    id: "comeback-p08-01", part: 8, difficulty: 1, sourceConcept: "apostolic (Oneness) view of Jesus", stat: "faith",
    theySay: "Jesus was a good teacher. Leave it there. Do not make him God.",
    options: [
      { quality: "best", text: "He did teach, and this study's apostolic claim is more than that. God is one, and Jesus is the one true God, not an extra god and not a teacher only." },
      { quality: "mixed", text: "Teachers are useless, so your compliment is an insult." },
      { quality: "poor", text: "If you do not start where I start, you are not thinking." }
    ]
  });
  card({
    id: "comeback-p08-02", part: 8, difficulty: 2, sourceConcept: "apostolic (Oneness) view of Jesus", stat: "faith",
    theySay: "Maybe Jesus is a second, smaller god next to the real one.",
    options: [
      { quality: "best", text: "That would be two gods. This study says God is one, and the fullness of God dwells in Jesus bodily. I can show you the passage reference while we wait on the exact wording." },
      { quality: "mixed", text: "Smaller gods are fine if they are helpful." },
      { quality: "poor", text: "The word god is confusing, so let's not use it." }
    ]
  });
  card({
    id: "comeback-p09-01", part: 9, difficulty: 1, sourceConcept: "common objections",
    theySay: "Science finished God. Bringing him up is anti-science.",
    options: [
      { quality: "best", text: "Science describes the world. Saying the world has no God is a further worldview step. I am not asking you to throw out the lab." },
      { quality: "mixed", text: "Science is a phase. Ignore the results." },
      { quality: "poor", text: "Scientists are the other team. Treat them that way." }
    ]
  });
  card({
    id: "comeback-p09-02", part: 9, difficulty: 2, sourceConcept: "common objections",
    theySay: "That is just your interpretation, so it does not count.",
    options: [
      { quality: "best", text: "You are interpreting me right now. Both readings can be tested. 'Just your interpretation' should not be a stop sign." },
      { quality: "mixed", text: "I do not interpret. I only announce." },
      { quality: "poor", text: "Your interpretation is the dumb one." }
    ]
  });
  card({
    id: "comeback-p10-01", part: 10, difficulty: 1, sourceConcept: "sharing your faith",
    theySay: "If you try to evangelize me, I will assume you want to win, not talk.",
    options: [
      { quality: "best", text: "Then let me start by listening. I do have a hope I want to explain, and I do not need you to become a trophy." },
      { quality: "mixed", text: "I will talk only if you agree first." },
      { quality: "poor", text: "Winning is the point. Keep up." }
    ]
  });
  card({
    id: "comeback-p10-02", part: 10, difficulty: 2, sourceConcept: "sharing your faith",
    theySay: "Give me your whole case in one aggressive speech.",
    options: [
      { quality: "best", text: "I would rather hear which question is actually yours, and answer that one clearly. A speech at you is not the gospel of peace." },
      { quality: "mixed", text: "I have a speech, but I forgot who it is for." },
      { quality: "poor", text: "Here is a loud speech. Interrupt and you are not serious." }
    ]
  });
  card({
    id: "comeback-p11-01", part: 11, difficulty: 1, sourceConcept: "prayer and doubt", stat: "faith",
    theySay: "I prayed and nothing changed. I must be a fake.",
    options: [
      { quality: "best", text: "An unanswered wait is not a verdict on you. You can tell God the truth about the silence. That honesty is not fake faith." },
      { quality: "mixed", text: "Pray louder and the feeling will be the proof." },
      { quality: "poor", text: "Real believers do not talk this way. Stop it." }
    ]
  });
  card({
    id: "comeback-p11-02", part: 11, difficulty: 3, sourceConcept: "prayer and doubt", stat: "faith",
    theySay: "Doubt means you should quit praying until you are certain.",
    options: [
      { quality: "best", text: "Certainty is not the entrance fee. Bring the doubt into the prayer instead of waiting until you can perform confidence." },
      { quality: "mixed", text: "Pretend certainty and the doubt will be embarrassed." },
      { quality: "poor", text: "Quit. Doubt is the whole story." }
    ]
  });
  card({
    id: "comeback-p12-01", part: 12, difficulty: 2, sourceConcept: "worldviews and other faiths", stat: "wisdom",
    theySay: "All religions are the same. Saying otherwise is narrow.",
    options: [
      { quality: "best", text: "I can respect you without pretending the claims match. Ask what each one says about Jesus. Those answers are not the same." },
      { quality: "mixed", text: "They are the same if we speak quickly." },
      { quality: "poor", text: "Other faiths are a joke. Narrow is a compliment." }
    ]
  });
  card({
    id: "comeback-p13-01", part: 13, difficulty: 2, sourceConcept: "judgment and mercy", stat: "faith",
    theySay: "A loving God would never judge anything. Judgment is just cruelty.",
    options: [
      { quality: "best", text: "If people who are harmed matter, love cannot shrug. Mercy does not call evil good, and I am not going to try to scare you into agreeing." },
      { quality: "mixed", text: "Cruelty is the message. Sorry." },
      { quality: "poor", text: "You should be frightened. That is how this works." }
    ]
  });
  card({
    id: "comeback-p14-01", part: 14, difficulty: 1, sourceConcept: "sex and identity",
    theySay: "My feelings are the truest thing about me. If you disagree, you hate me.",
    options: [
      { quality: "best", text: "I do not hate you. Your feelings are real, and I will not mock them. I also do not think a feeling is the only truth about a person God formed." },
      { quality: "mixed", text: "Feelings are embarrassing, but I will be polite." },
      { quality: "poor", text: "Those feelings make you a punchline." }
    ]
  });
  card({
    id: "comeback-p14-02", part: 14, difficulty: 3, sourceConcept: "sex and identity",
    theySay: "The body does not count. I invent who I am from the inside, and friends should only cheer.",
    options: [
      { quality: "best", text: "I will stay your friend. I will not cheer a story that says the body is nothing. You are a whole person, and the truth can be told without contempt." },
      { quality: "mixed", text: "I will cheer in public and disagree in private jokes." },
      { quality: "poor", text: "The body is the only joke I need." }
    ]
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
