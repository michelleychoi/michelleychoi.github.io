// Hexchange app: companion app case study (Design tab). The object itself has its own page: hexchange-object.js.
// DRAFT 2026-12-21: wording is Claude's, from bob's Hexchange poster and the app mockups in mockups/hexchange-app/.
addProject({
  slug: "hexchange",
  tab: "digital",
  title: "Hexchange",
  label: "Hexchange",
  kicker: "Companion app · Figma",
  year: "2026",
  timeline: "Fall 2026",
  coverFirst: true,
  heroSide: { line: "Turn the tension into connection.", alt: "Hexchange app on a phone: the home screen, with a hexagon to hold to ask Elliot to talk" }, // app screens cover left, details right; remove to go back to the wide cover on top
  tags: "App concept + 3D product · Figma",
  role: "Solo designer",
  tools: "Figma, Arduino",
  blurb: "An app that helps two people start, and finish, a hard conversation.",
  summary: "Hexchange is a hexagon two people rotate to take turns in a hard conversation. Testing it showed where a physical object stops helping, so I designed a companion app around those gaps, letting every app decision follow something the object already does.",
  cover: { src: "assets/digital/hexchange/cover-michelle.jpg", ratio: "2204/1268", alt: "Hexchange: a hand holding the glowing hexagon, with the line Turn the tension into connection" },

  sections: [
    { type: "brief", items: [
      { label: "Course", value: "DEA 2730, Fall 2026" },
      { label: "Challenge", value: "Take a physical conversation tool beyond the room." },
      { label: "Pain point", para: true, value: "Hexchange works when both people are in the room. But hard conversations rarely start that way: one person is ready, the other is somewhere else, and nobody knows when the talk is actually over." }
    ]},

    { group: "The Physical Product", type: "link", feature: true, heading: "What is Hexchange?", alt: "My hand turning the real Hexchange, lit blue",
      src: "assets/digital/hexchange/cover-michelle.jpg", ratio: "2204/1268", to: "hexchange-object", button: "Read the product case study",
      body: "Hexchange is a hexagonal object I designed and built with an Arduino. Its six sides stand for six stages of a conversation.",
      points: ["One rotation signals that you want to talk.", "The light pulses until the other person answers with a rotation.", "Together you rotate through the six sides until you reach the final reflection stage."] },
    { group: "The App", type: "gaps", id: "try-proto", heading: "Three gaps, three screens",
      items: [
        { gap: "You have to be in the room", proof: "The pulsing light only works if the other person is there to see it.", title: "Ask to talk, from anywhere", body: "Holding replaces the first rotation, so you only ask once. Hexchange starts pulsing at home, and Elliot gets a gentle note he can answer when he's ready.", src: "assets/digital/hexchange/hold-to-talk-poster-3.jpg", video: "assets/digital/hexchange/hold-to-talk-7.mp4", alt: "Holding the center of the hexagon fills its six sides one by one, then the screen says Waiting for Elliot while the ring pulses" },
        { gap: "No clear ending", proof: "Testers didn't know when they were finished: \"wouldn't it just keep rotating?\"", title: "See how far you've come", body: "Each rotation fills one side of the ring, the same way the lights do. You always know which of the six stages you're in and how many are left.", src: "assets/home/hexchange-4.jpg" },
        { gap: "Nothing is remembered", proof: "Once the lights go off, whatever you agreed on is gone.", title: "Reflect, then save it", body: "The last side is a real ending. Both people confirm one shared agreement, each writes a private note, and they can set a check-in.", src: "assets/home/hexchange-reflect-7.jpg" }
      ]},
    { group: "The App", type: "flow", heading: "The same talk, without the dead ends",
      intro: "The hexagon still leads. The app only steps in at the three places where the talk used to get stuck.",
      lanes: [
        { title: "Only the hexagon", steps: [{ text: "Sophie rotates it to say she wants to talk." }, { text: "The light pulses.", stuck: "Elliot isn't home" }, { text: "Elliot rotates it back." }, { text: "They rotate through six sides.", stuck: "Are we done?" }, { text: "The lights go off.", stuck: "Nothing is saved" }] },
        { title: "The hexagon and the app", steps: [{ text: "Sophie rotates it, or holds the ring in the app." }, { text: "The light pulses.", fix: "Elliot gets a note too" }, { text: "Elliot answers when he's ready." }, { text: "They rotate through six sides.", fix: "The ring shows what's left" }, { text: "They reflect together.", fix: "One agreement, saved" }] }
      ]},

    { group: "Connecting the Two", type: "decisions", heading: "The object makes the decisions",
      intro: "I didn't want the app to replace the hexagon, so I started from what the object already does.",
      items: [
        { title: "The hexagon is the controller", object: "Rotation is the only input. Grabbing and turning it scored about 4 out of 5 for engagement.", app: "You can ask to talk from your phone, but once the talk starts, only the hexagon moves it forward." },
        { title: "No pressure to answer", object: "The light pulses and waits until the other person rotates back.", app: "Asking to talk sends a gentle note. It waits too, with no read receipts or countdown." },
        { title: "Calmer as you go", object: "A tester loved the idea of colors \"getting more calming as you rotate.\"", app: "Each finished stage gets a lighter shade of cobalt." }
      ]},
    // early wireframes next to the final screen (bob 2026-12-31): only options that were really compared
    { group: "Connecting the Two", type: "ask", big: true, wide: true, heading: "Three ways to connect",
      intro: "Before the first talk, the app has to find your Hexchange. I wanted that to take as little work as possible.",
      items: [
        { wire: "steps", title: "Three steps", body: "Find it, turn it, share it. It explains everything, but it's a lot to do before your\u00a0first\u00a0talk." },
        { wire: "turn", title: "Turn it once", body: "The same move that starts a talk. But turning should mean \"I want to talk,\" not \"set up my device.\"" },
        { title: "One tap", pick: true, src: "assets/digital/hexchange/screen-connect.jpg", alt: "A card on the home screen says Living room Hexchange, found nearby, with a Connect button", body: "The app finds it for you, and the light on the real one pulses so you know it's yours. No codes or settings." }
      ],
      note: "The connection is a concept for now. Hexchange already runs on Arduino and Grove, so a small plug-in Bluetooth module could link it to the app." },
    { group: "Connecting the Two", type: "meet", heading: "Ask from anywhere, talk at the Hexchange",
      intro: "The app stands in for the first rotation when someone isn't home. The talk itself still happens around the hexagon.",
      left: { title: "Sophie asks", body: "She rotates the Hexchange, or holds the ring if she's not next to it.", src: "assets/digital/hexchange/screen-ask-2.jpg", alt: "Sophie's home screen, waiting for Elliot" },
      object: { title: "They meet here", body: "Once they're both there, one rotation starts the talk. From then on, only the hexagon moves it forward.", src: "assets/home/hexchange-white.webp", alt: "The white Hexchange, glowing softly in the middle" },
      right: { title: "Elliot answers", body: "He rotates it if he's home, or taps that he's ready.", src: "assets/digital/hexchange/screen-answer-2.jpg", alt: "Elliot's screen: Sophie wants to talk, with an I'm ready button" } },
    { group: "Connecting the Two", type: "ask", big: true, wide: true, flip: true, heading: "Three ways to ask", screen: "assets/home/hexchange-home-7.jpg",
      intro: "Asking for a hard talk is the biggest step for Hexchange and the app in general. I mocked up a few different initiation sequences but ended up sticking with holding to talk, inspired actually by my own home's garage opening app.",
      items: [
        { demo: "tap", wire: "home", title: "Tap", body: "A normal button. It's the fastest, but it's easy to send by accident, and you can't take it back." },
        { demo: "turn", wire: "home", title: "Turn", body: "A copy of the object on screen. It matches, but it's fiddly on glass, and the real one does it better." },
        { demo: "hold", title: "Hold", pick: true, body: "A line that fills around six sides. It's slow enough that you have to mean it, and letting go cancels it." }
      ]},

    { group: "The Details", type: "asked", heading: "The first notification",
      intro: "We've all been there. We hate confrontation, and a little notification is easier than bringing it up face to face.",
      alt: "Elliot's lock screen note: Sophie wants to talk, there's no rush, with two buttons on it: I need more time, and I'm ready",
      note: { app: "Hexchange", when: "now", title: "Sophie wants to talk", text: "There's no rush. Answer when you're ready.", live: "Living room Hexchange is pulsing" }, yes: "I'm ready", no: "I need more time",
      items: [
        { title: "It says who, not why", body: "The reason stays out of the note, so a fight never starts on a lock screen." },
        { title: "Nothing is counting down", body: "No read receipt and no timer. Sophie sees that the note was sent, and that's all." },
        { title: "\"I need more time\" is an answer", body: "It's right on the note, as big as \"I'm ready.\" He can say so without ignoring her." }
      ]},

    { group: "The Details", type: "ring", heading: "Designing the ring", alt: "A six-sided ring that starts at the darkest blue on the left and adds a lighter side with each rotation",
      body: ["The ring in the app follows the Hexchange itself: six sides, one for each stage.", "**The darkest blue marks where you start.** Every rotation fills in the next side, one shade lighter, so you can see how far you've come and the color gets calmer as you go."],
      stages: [
        { name: "Invite", color: "#2341ad", text: "One person asks to talk." },
        { name: "Settle", color: "#4b6bd8", text: "You both name the issue you're here to talk about." },
        { name: "Speak", color: "#7f9aea", text: "One person talks. The other only listens." },
        { name: "Mirror", color: "#a2b6f0", text: "The listener says back what they heard." },
        { name: "Need", color: "#bfcdf6", text: "You each say what you need." },
        { name: "Reflect", color: "#d8e1fa", text: "You agree on one thing and save it." }
      ],
      // y = where the card starts on the screen picture (share of its height)
      card: { heading: "Guiding the talk, not controlling it",
        body: ["**Here's where I made a mistake.** People who tested the object had already found written prompts unhelpful, and I still gave the app a card with a line to say.", "**So I took it out.** Now the card only points to the next stage, and the words are up to you.", "The stages give the conversation a shape: whose turn it is, and what comes next. They never tell you what to talk about."],
        before: { label: "Tells you what to say", src: "assets/digital/hexchange/dir-paper.jpg", y: .509 },
        after: { label: "Shows you what's next", src: "assets/home/hexchange-4.jpg", y: .559 } } },

    { group: "The Details", type: "notes", heading: "The last screen",
      intro: "A hard talk needs a real ending. I had to decide what's worth keeping, and what isn't.",
      src: "assets/home/hexchange-reflect-7.jpg", alt: "The last screen: what you both agreed, a private note, a check-in on Thursday and a Save exchange button",
      first: "last", toggle: "See the prototype", back: "Back to the final",
      items: [
        { y: 27, title: "One agreement, not a transcript", body: "You keep the one thing you both said yes to. Nobody can scroll back and argue over who said what.", was: { y: 46, title: "The whole talk, saved", body: "The prototype kept every line, like a chat. That leaves a lot to scroll back through and argue over." } },
        { y: 52, title: "One note that's only yours", body: "What you'll do differently is private. It's a promise to yourself, not something the other person can hold over you.", was: { y: 63, title: "Two notes, side by side", body: "You could read each other's, so you'd write for the other person instead of yourself." } },
        { y: 67, title: "A check-in you can turn off", body: "The app asks once if the agreement is holding. It's a switch, so it never turns into nagging.", was: { y: 80, title: "A reminder every day", body: "It came on its own, and there was no way to turn it off." } },
        { y: 90, title: "One solid button", body: "The prototype had two that looked the same. Now Save is the only thing left to do.", was: { y: 90, title: "Two equal buttons", body: "Share and Save looked the same, so neither one felt like the end." } }
      ]},

    { group: "The Details", type: "wrong", heading: "When it goes wrong",
      intro: "Hard talks don't always go to plan, so I designed for the three moments where this one could fall apart.",
      items: [
        { title: "Elliot needs more time", body: "The ring stops pulsing and rests. Sophie knows he saw it, and there's nothing for her to keep pressing.", ui: { kind: "time", big: "Not yet", small: "We'll let you know" } },
        { title: "Elliot never answers", body: "The app checks in with Sophie, not Elliot. She can keep waiting or take it back, and he never gets nagged.", ui: { kind: "wait", title: "Still waiting for Elliot", text: "You asked yesterday.", no: "Take it back", yes: "Keep waiting" } },
        { title: "Someone walks out", body: "The talk pauses at its stage and doesn't say who left. They can pick it up from there.", ui: { kind: "pause", title: "Paused at Speak", text: "Pick it up when you're both back." } }
      ]},

    // app facts checked Dec 31, 2026 on paired.com, the App Store (Flatastic), lovepause.app and Google Play (Conflict Room)
    { group: "Reflection", type: "works", heading: "How I'd know it works",
      intro: "Nobody has lived with the app yet. If a few pairs used it for a month, this is what I'd look at.",
      items: [
        { title: "Do people answer?", body: "If most notes go unanswered, asking still feels too heavy." },
        { title: "Do talks reach Reflect?", body: "If pairs keep stopping at the same stage, that stage needs work." },
        { title: "Does the agreement hold?", body: "At the check-in, do both people say it's still working?" }
      ],
      apps: { heading: "What's already out there", items: [
        { name: "Paired", does: "Sends couples a question to answer together every day.", us: "Hexchange is for the one talk you keep putting off." },
        { name: "Flatastic", does: "Keeps track of chores, bills, and notes for roommates.", us: "Hexchange is for when the chore chart isn't enough." },
        { name: "LovePause", does: "Runs a cooldown timer, then gives you prompts.", us: "Hexchange shows whose turn it is and leaves the words to you." },
        { name: "Conflict Room", does: "Uses AI to reword texts and recap arguments.", us: "Hexchange doesn't listen or keep score. Your phone can stay face down." }
      ] } },
    { group: "Reflection", type: "learnings", heading: "What I learned:",
      items: [
        { title: "Let the object lead", body: "The best app decisions came from asking what the hexagon already does well and getting out of its way. The app works best when you can put it face down." },
        { title: "Test the physical first", body: "Every feature traces back to something I learned testing the object: a confused tester, a survey rating, a quote about color. Designing the app without that would have been guessing." }
      ]}
  ]
});
