/**
 * NPC VISITORS — DRAFT SCENES
 * ---------------------------
 * Obviously not canonical. The author will replace the wording.
 * Every record is draft:true and verified:false.
 */
(function (root) {
  var item = root.AOT_ITEM;
  function visitor(fields) {
    fields.draft = true;
    fields.type = "visitor";
    if (!fields.explanation) {
      fields.explanation = "DRAFT visitor scene. Replace with the book's pastoral wording.";
    }
    return item(fields);
  }
  root.AOT_DATA.visitors = [
    visitor({
      id: "visitor-hall",
      roomId: "room-hall",
      part: 1,
      sourceConcept: "taste vs. fact truth",
      name: "Mara",
      role: "Classmate",
      lines: [
        "You talk like some things are true for everybody.",
        "People disagree. Doesn't that mean there isn't a real answer?"
      ],
      options: [
        { quality: "best", text: "Disagreement shows the question matters. It doesn't make every answer equal. We can test the claims.", xp: 24, stones: 1 },
        { quality: "poor", text: "If you disagree with me, you just haven't thought about it.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-observatory",
      roomId: "room-observatory",
      part: 2,
      sourceConcept: "Kalam cosmological argument",
      name: "Caleb",
      role: "Science-club friend",
      lines: [
        "Maybe the universe just popped into being.",
        "Why drag a cause into it?"
      ],
      options: [
        { quality: "best", text: "Things that begin don't usually explain themselves. A beginning is a clue that we should follow, not a place to stop thinking.", xp: 24, stones: 1 },
        { quality: "poor", text: "Science can't ask that. Only my side can.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-library",
      roomId: "room-library",
      part: 3,
      sourceConcept: "specified complexity vs. god-of-the-gaps",
      name: "Imani",
      role: "Lab partner",
      lines: [
        "Whenever someone doesn't know the answer, they say God did it.",
        "Isn't your design argument just a gap with a hymn attached?"
      ],
      options: [
        { quality: "best", text: "A gap argument says, 'We don't know, so God.' Specified complexity says, 'We do know what this kind of pattern usually comes from.' Those are different moves.", xp: 24, stones: 1 },
        { quality: "poor", text: "You only say that because you don't want God to be real.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-law",
      roomId: "room-law",
      part: 4,
      sourceConcept: "Nuremberg trials as moral law evidence",
      name: "Jonah",
      role: "History classmate",
      lines: [
        "We studied the trials after the war.",
        "If the law of the land said to do it, what was left to appeal to?"
      ],
      options: [
        { quality: "best", text: "That is the point. 'We were ordered' did not excuse it. The court was reaching for a moral law above the state.", xp: 24, stones: 1 },
        { quality: "poor", text: "Winners always invent morals afterward. Nothing is really wrong.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-garden",
      roomId: "room-garden",
      part: 5,
      sourceConcept: "meaning and suffering",
      name: "Priya",
      role: "Friend",
      lines: [
        "My grandmother is sick and it isn't fair.",
        "If God were real, this wouldn't happen. So I don't want a speech."
      ],
      options: [
        { quality: "best", text: "I won't hand you a slogan. The hurt is real. I also don't think pain is the only word in the story, and I can sit here while we talk.", xp: 24, stones: 1 },
        { quality: "poor", text: "Everything happens for a cheerful reason. You should be over it.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-scriptorium",
      roomId: "room-scriptorium",
      part: 6,
      sourceConcept: "Berean testing",
      name: "Elise",
      role: "Skeptical friend",
      lines: [
        "You only trust the Bible because you grew up with it.",
        "Has anyone actually tested it, or do you just defend the family book?"
      ],
      options: [
        { quality: "best", text: "Where I first heard it doesn't settle whether it's true. The Berean pattern is to test a teaching, and people like Strobel and Wallace are in this study as testers, not mascots.", xp: 24, stones: 1 },
        { quality: "poor", text: "If you question the Bible at all, you're the enemy.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-dawn",
      roomId: "room-dawn",
      part: 7,
      sourceConcept: "the resurrection",
      name: "Noah",
      role: "Teammate",
      lines: [
        "I can respect Jesus as an idea.",
        "The rising part sounds like a legend people added once the sadness wore off."
      ],
      options: [
        { quality: "best", text: "The study treats it as an early witness claim, not a mood that showed up centuries later. A legend theory has to explain the tomb and the people who said they saw him.", xp: 24, stones: 1 },
        { quality: "poor", text: "Legends are for people who can't handle science. You're one of them.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-throne",
      roomId: "room-throne",
      part: 8,
      sourceConcept: "apostolic view of Jesus",
      name: "Ruth",
      role: "Neighbor",
      lines: [
        "I like Jesus as a wise teacher.",
        "Why do you talk as if he is God himself, not a second holy someone beside God?"
      ],
      options: [
        { quality: "best", text: "Because this study's apostolic teaching is that God is one, and Jesus is that one true God. He is not a second god, and he is more than a teacher only.", xp: 24, stones: 1 },
        { quality: "poor", text: "Teachers are fine for other people. We have a better one and you should feel behind.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-yard",
      roomId: "room-yard",
      part: 9,
      sourceConcept: "common objections",
      name: "Samir",
      role: "Debate partner",
      lines: [
        "Science finished God off. That's just the modern fact.",
        "What do you even say to that without a poster?"
      ],
      options: [
        { quality: "best", text: "Science describes the world. It doesn't, by itself, decide that the world has no cause or no meaning. I'd ask which claim is actually scientific and which one is a worldview riding along.", xp: 24, stones: 1 },
        { quality: "poor", text: "Science is a conspiracy. Ignore all of it.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-peace",
      roomId: "room-peace",
      part: 10,
      sourceConcept: "sharing your faith",
      name: "Leah",
      role: "New student",
      lines: [
        "You seem like you actually believe this.",
        "If I ask a blunt question, are you going to perform at me?"
      ],
      options: [
        { quality: "best", text: "Ask it. I'll listen, and I'll answer as clearly as I can. I'm not trying to win a round. I want you to hear the hope and decide what you think.", xp: 24, stones: 1 },
        { quality: "poor", text: "I'll talk if you promise to agree by Friday.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-prayer",
      roomId: "room-prayer",
      part: 11,
      sourceConcept: "prayer and doubt",
      name: "Owen",
      role: "Youth-group friend",
      lines: [
        "I prayed and nothing changed.",
        "Does that mean I should stop, or that I was never serious?"
      ],
      options: [
        { quality: "best", text: "It means you can tell God the truth about the silence. Doubt doesn't disqualify the prayer. You don't have to pretend the wait is easy.", xp: 24, stones: 1 },
        { quality: "poor", text: "You must have prayed wrong. Try harder and sound happier.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-council",
      roomId: "room-council",
      part: 12,
      sourceConcept: "worldviews and other faiths",
      name: "Hana",
      role: "Classmate",
      lines: [
        "All religions are basically the same.",
        "Saying otherwise is just being narrow."
      ],
      options: [
        { quality: "best", text: "Respecting you is required. Pretending the claims match is not. Faiths answer 'who is Jesus?' in different ways, and those differences matter.", xp: 24, stones: 1 },
        { quality: "poor", text: "Other faiths are silly. Ours is the only one with smart people.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-mercy",
      roomId: "room-mercy",
      part: 13,
      sourceConcept: "judgment and mercy",
      name: "Micah",
      role: "Friend",
      lines: [
        "A loving God wouldn't judge anybody.",
        "Judgment sounds like cruelty with a choir."
      ],
      options: [
        { quality: "best", text: "If people who are harmed matter, then evil can't be waved off. Mercy doesn't rename evil as fine. Love and justice are after the same good.", xp: 24, stones: 1 },
        { quality: "poor", text: "You're supposed to be scared. That's the whole message.", xp: 8, stones: 0 }
      ]
    }),
    visitor({
      id: "visitor-counsel",
      roomId: "room-counsel",
      part: 14,
      sourceConcept: "sex and identity",
      name: "Tess",
      role: "Friend",
      lines: [
        "I don't know who I'm supposed to be.",
        "If my feelings are this loud, aren't they the truest thing about me?"
      ],
      options: [
        { quality: "best", text: "Your feelings are real, and I'm not going to mock them. They still aren't the only truth about you. You are a person God formed, body and all, and I will stay and tell you the truth kindly.", xp: 24, stones: 1 },
        { quality: "poor", text: "Feelings like that are embarrassing. Keep them to yourself.", xp: 8, stones: 0 }
      ]
    })
  ];
})(typeof globalThis !== "undefined" ? globalThis : this);
