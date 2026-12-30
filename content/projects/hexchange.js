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
  role: "Designer",
  tools: "Figma, Arduino",
  blurb: "An app that helps two people start, and finish, a hard conversation.",
  summary: "Hexchange is a hexagon two people rotate to take turns in a hard conversation. Testing it showed where a physical object stops helping, so I designed a companion app around those gaps, letting every app decision follow something the object already does.",
  play: { label: "Jump to the screens ↓" },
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
    { group: "The App", type: "gaps", id: "try-proto", heading: "Three gaps, three screens.",
      intro: "Testing the final product showed three things a light in the room can't fix on its own. Each one became a screen in the app.",
      items: [
        { gap: "You have to be in the room", proof: "The pulsing light only works if the other person is there to see it.", title: "Ask to talk, from anywhere", body: "Holding replaces the first rotation, so you only ask once. Hexchange starts pulsing at home, and Elliot gets a gentle note he can answer when he's ready.", src: "assets/digital/hexchange/hold-to-talk-poster-3.jpg", video: "assets/digital/hexchange/hold-to-talk-7.mp4", alt: "Holding the center of the hexagon fills its six sides one by one, then the screen says Waiting for Elliot while the ring pulses" },
        { gap: "No clear ending", proof: "Testers didn't know when they were finished: \"wouldn't it just keep rotating?\"", title: "See how far you've come", body: "Each rotation fills one side of the ring, the same way the lights do. You always know which of the six stages you're in and how many are left.", src: "assets/home/hexchange-4.jpg" },
        { gap: "Nothing is remembered", proof: "Once the lights go off, whatever you agreed on is gone.", title: "Reflect, then save it", body: "The last side is a real ending. Both people confirm one shared agreement, each writes a private note, and they can set a check-in.", src: "assets/home/hexchange-reflect-7.jpg" }
      ]},
    { group: "The App", type: "flow", heading: "The same talk, without the dead ends.",
      intro: "The hexagon still leads. The app only steps in at the three places where the talk used to get stuck.",
      lanes: [
        { title: "Only the hexagon", steps: [{ text: "Sophie rotates it to say she wants to talk." }, { text: "The light pulses.", stuck: "Elliot isn't home" }, { text: "Elliot rotates it back." }, { text: "They rotate through six sides.", stuck: "Are we done?" }, { text: "The lights go off.", stuck: "Nothing is saved" }] },
        { title: "The hexagon and the app", steps: [{ text: "Sophie rotates it, or holds the ring in the app." }, { text: "The light pulses.", fix: "Elliot gets a note too" }, { text: "Elliot answers when he's ready." }, { text: "They rotate through six sides.", fix: "The ring shows what's left" }, { text: "They reflect together.", fix: "One agreement, saved" }] }
      ]},

    { group: "From Object to App", type: "decisions", heading: "The object makes the decisions.",
      intro: "I didn't want the app to replace the hexagon, so I started from what the object already does.",
      items: [
        { title: "The hexagon is the controller", object: "Rotation is the only input. Grabbing and turning it scored about 4 out of 5 for engagement.", app: "You can ask to talk from your phone, but once the talk starts, only the hexagon moves it forward." },
        { title: "No pressure to answer", object: "The light pulses and waits until the other person rotates back.", app: "Asking to talk sends a gentle note. It waits too, with no read receipts or countdown." },
        { title: "Calmer as you go", object: "A tester loved the idea of colors \"getting more calming as you rotate.\"", app: "Each finished stage gets a lighter shade of cobalt." }
      ]},
    { group: "From Object to App", type: "mistake", heading: "I brought back something testers didn't want.",
      body: ["Testers found the written prompts on my earlier prototype fairly unhelpful, so the final hexagon dropped them. Then I put a prompt card right in the middle of my first app screens.", "I took it out. Now the card only says what comes next and what to do with the hexagon, and **the words are up to the two people talking.**"],
      before: { label: "Before", text: "A prompt tells you what to say", src: "assets/digital/hexchange/dir-paper.jpg" },
      after: { label: "After", text: "The card tells you what to do next", src: "assets/home/hexchange-4.jpg" } },

    { group: "Connecting the Two", type: "connect", heading: "One tap to connect.",
      intro: "The first time you open the app near a Hexchange, it finds the object for you. No codes and no settings menu.",
      points: [
        { lead: "It finds you.", text: "The card slides up when your Hexchange is close." },
        { lead: "You know it's yours.", text: "The light on the real one pulses at the same time." },
        { lead: "One button.", text: "Tap Connect and you're on the home screen." }
      ],
      src: "assets/digital/hexchange/screen-connect.jpg", alt: "A card on the home screen says Living room Hexchange, found nearby, with a Connect button",
      note: "The connection is a concept for now. Hexchange already runs on Arduino and Grove, so a small plug-in Bluetooth module could link it to the app." },
    { group: "Connecting the Two", type: "steps3", heading: "Ask from anywhere, talk at the Hexchange.",
      intro: "The app stands in for the first rotation when someone isn't home. The talk itself still happens around the hexagon.",
      items: [
        { title: "Ask", body: "Rotate the Hexchange, or hold the ring if you're not next to it. You only do one.", src: "assets/digital/hexchange/screen-ask-2.jpg", alt: "Sophie's home screen, waiting for Elliot" },
        { title: "Answer", body: "Elliot rotates it if he's home, or taps that he's ready.", src: "assets/digital/hexchange/screen-answer.jpg", alt: "Elliot's screen: Sophie wants to talk, with an I'm ready button" },
        { title: "Meet", body: "Once you're both there, one rotation starts the talk. From then on, only the hexagon moves it forward.", src: "assets/digital/hexchange/screen-meet.jpg", alt: "Meet at the Hexchange: Sophie is there, Elliot is not here yet" }
      ]},

    { group: "Designing the Look", type: "options", phones: true, heading: "Three directions.",
      intro: "I mocked up the same early screen in three styles, back when it still had the prompt card.",
      items: [
        { title: "Paper & Cobalt", pick: true, src: "assets/digital/hexchange/dir-paper.jpg", pro: "Matches the Hexchange brand, so the app and object feel like one product", con: "The quietest of the three" },
        { title: "Afterglow", src: "assets/digital/hexchange/dir-afterglow.jpg", pro: "Glows like the real lights", con: "Dark and intense for a talk that's already tense" },
        { title: "Clay & Shade", src: "assets/digital/hexchange/dir-clay.jpg", pro: "Soft, raised shapes like the handles", con: "Low contrast, so buttons and cards blend in" }
      ]},
    { group: "Designing the Look", type: "options", heading: "Getting the ring right.",
      intro: "The ring is the heart of the app, so it took a few rounds.",
      items: [
        { title: "Separate lines", src: "assets/digital/hexchange/ring-1.jpg", pro: "Simple, and each side is easy to count", con: "Awkward corners where the stages meet" },
        { title: "Gaps between stages", src: "assets/digital/hexchange/ring-2.jpg", pro: "Each stage gets its own shade", con: "Feels broken, like the conversation stopped" },
        { title: "One continuous line", pick: true, src: "assets/digital/hexchange/ring-3.jpg", pro: "Flows from one stage to the next, deep to light", con: "Stages are less separate, so the pills below name them" }
      ]},

    { group: "Reflection", type: "learnings", heading: "What I learned:",
      items: [
        { title: "Let the object lead", body: "The best app decisions came from asking what the hexagon already does well and getting out of its way. The app works best when you can put it face down." },
        { title: "Test the physical first", body: "Every feature traces back to something I learned testing the object: a confused tester, a survey rating, a quote about color. Designing the app without that would have been guessing." }
      ]}
  ]
});
