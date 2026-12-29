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
  heroSide: { line: "Turn the tension into connection.", alt: "Hexchange app on a phone: stage 3 of 6, Speak, with a six-part ring around a timer" }, // app screens cover left, details right; remove to go back to the wide cover on top
  tags: "App concept + 3D product · Figma",
  role: "Designer",
  tools: "Figma, Arduino",
  blurb: "An app that helps two people start, and finish, a hard conversation.",
  summary: "Hexchange is a hexagon two people rotate to take turns in a hard conversation. Testing it showed where a physical object stops helping, so I designed a companion app around those gaps, letting every app decision follow something the object already does.",
  play: { label: "Jump to the screens ↓" },
  cover: { src: "assets/digital/hexchange/cover.jpg", ratio: "2204/1268", alt: "Hexchange: a hand holding the glowing hexagon, with the line Turn the tension into connection" },

  sections: [
    { type: "brief", items: [
      { label: "Course", value: "DEA 2730, Fall 2026" },
      { label: "Challenge", value: "Take a physical conversation tool beyond the room." },
      { label: "Pain point", para: true, value: "Hexchange works when both people are in the room. But hard conversations rarely start that way: one person is ready, the other is somewhere else, and nobody knows when the talk is actually over." }
    ]},

    { group: "The Physical Product", type: "link", feature: true, heading: "What is Hexchange?", alt: "Three Hexchanges being turned, each lit a different color, with arrows showing the rotation",
      src: "assets/digital/hexchange/three-turns.jpg", ratio: "1316/691", to: "hexchange-object", button: "Read the product case study",
      body: "Hexchange is a hexagonal object I designed and built with an Arduino. Its six sides stand for six stages of a conversation.",
      points: ["One rotation signals that you want to talk.", "The light pulses until the other person answers with a rotation.", "Together you rotate through the six sides until you reach the final reflection stage."] },
    { group: "The Physical Product", type: "safety", heading: "Where the object stops helping.",
      intro: "Testing the final product showed three gaps that a light in the room can't fix on its own. They became the brief for the app.",
      items: [
        { title: "No clear ending", body: "Testers didn't know when they were finished: \"wouldn't it just keep rotating?\"" },
        { title: "You have to be in the room", body: "The pulsing light only works if the other person is there to see it." },
        { title: "Nothing is remembered", body: "Once the lights go off, whatever you agreed on is gone." }
      ]},

    { group: "From Object to App", type: "decisions", heading: "Every app decision starts with the object.",
      intro: "I didn't want the app to replace the hexagon. So for each feature, I started from something the object already does, or something testing taught me about it.",
      items: [
        { title: "The hexagon is the controller", object: "Rotation is the only input. Grabbing and turning it scored about 4 out of 5 for engagement.", app: "There's no \"next\" button. The app only moves forward when you rotate the hexagon, so your hands stay on the object." },
        { title: "No pressure to answer", object: "The light pulses and waits until the other person rotates back, whenever they're ready.", app: "Asking to talk sends a gentle note, not a demand. It waits too, with no read receipts or countdown." },
        { title: "No scripts", object: "Testers found written prompts fairly unhelpful, so the final hexagon dropped them.", app: "My first screens had a prompt card. I took it out: each stage only shows its name, whose turn it is, and what to do with the hexagon." },
        { title: "Six lights, one ring", object: "An LED light scale changes as you move through the six sides.", app: "A six-part hexagon ring fills in the same order, so a glance at the phone matches what's on the table." },
        { title: "A real ending", object: "The sixth side is reflection, but testers still weren't sure when they were done.", app: "Reflection becomes a clear last screen: both people confirm one shared agreement, write a private note, and can set a check-in." },
        { title: "Calmer as you go", object: "A tester loved the idea of colors \"getting more calming as you rotate.\" The handles are soft and rounded.", app: "Each finished stage gets a lighter shade of cobalt, and the ring has rounded corners like the handles." }
      ]},

    { group: "The App", type: "solution", id: "try-proto", heading: "Start, rotate, reflect.",
      intro: "Three screens carry the whole conversation, each one mirroring a moment on the hexagon.",
      items: [
        { title: "Ask to talk", body: "The same signal as one rotation. Hexchange starts pulsing at home, and Elliot gets a gentle note, so he can answer when he's ready.", src: "assets/home/hexchange-home.jpg" },
        { title: "Rotate together", body: "Each rotation moves both phones to the next side. The ring fills in like the lights, so the phone can stay face down.", src: "assets/home/hexchange.jpg?v=2" },
        { title: "Reflect, then save it", body: "The last side is reflection. Both people confirm one shared agreement, and each writes a private note.", src: "assets/home/hexchange-reflect.jpg" }
      ]},

    { group: "Designing the Look", type: "image", heading: "Three directions.", src: "assets/digital/hexchange/directions-v2.jpg", ratio: "1352/928", maxWidth: "820px",
      intro: "I mocked up three visual directions on the same screen. **Paper & Cobalt** won because it matches the Hexchange brand, so the app and the object feel like one product. These early versions still had a written prompt, which I later removed.",
      caption: "Paper & Cobalt, Afterglow (dark, glowing), and Clay & Shade (soft, raised forms)" },
    { group: "Designing the Look", type: "image", heading: "Getting the ring right.", src: "assets/digital/hexchange/ring-iterations.jpg", ratio: "1760/580",
      intro: "The ring is the heart of the app, so it took a few rounds. Separate lines left awkward corners where the stages met. Gaps between stages felt broken, like the conversation had stopped. The final ring is **one continuous line** with rounded corners, where each finished stage is its own shade, deep to light.",
      caption: "Three versions of the stage ring on the live screen" },

    { group: "Reflection", type: "learnings", heading: "What I learned:",
      items: [
        { title: "Let the object lead", body: "The best app decisions came from asking what the hexagon already does well and getting out of its way. The app works best when you can put it face down." },
        { title: "Test the physical first", body: "Every feature traces back to something I learned testing the object: a confused tester, a survey rating, a quote about color. Designing the app without that would have been guessing." }
      ]}
  ]
});
