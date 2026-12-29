// Hexchange object page (industrial product design), linked from the Hexchange app case study. parent: "hexchange" makes Back go to the app page.
// Order from bob 2026-12-21: challenge -> Arduino & Grove -> parts -> rapid prototyping -> stage 2 build -> handles -> 3D print + final -> YouTube.
// Empty src = labeled placeholder box (bob will add photos/videos). Anything in [brackets] shows grey = needs bob's words or facts.
addProject({
  slug: "hexchange-object",
  parent: "hexchange",
  tab: "digital",
  title: "Hexchange: The Object",
  coverFirst: true, // bob 2026-12-26: open on the cover + details row like Go For It
  kicker: "Industrial product design · Arduino",
  year: "2026",
  timeline: "Fall 2026",
  role: "Designer",
  tools: "Arduino, Grove, Rhino, 3D printing",
  summary: "Hexchange is an interactive conversation tool for two people. Rotating its hexagonal form signals that you want to talk and moves you both through six conversation stages, while an LED light scale responds as you go.",
  cover: { src: "assets/digital/hexchange/cover-michelle.jpg", ratio: "2204/1268", alt: "Hexchange: a hand holding the glowing hexagon, with the line Turn the tension into connection" },

  sections: [
    { type: "brief", items: [
      { label: "Course", value: "DEA 2730, Fall 2026" },
      { label: "Design challenge", value: "Help two people start the conversation neither of them knows how to start." },
      { label: "The problem", para: true, value: "After an argument, two people can end up stuck in silence. Both want to resolve things, but neither knows how to make the first move, and saying \"can we talk?\" out loud can feel like starting the fight all over again. I wanted to design an object that lets someone reach out without words, and lets the other person answer when they're ready." }
    ]},

    // text left, setup photo right (bob 2026-12-24: wiring close-up dropped)
    { group: "Arduino & Grove", type: "pair", cols: "11/10 9/10", items: [
      { type: "text", heading: "Building with Arduino and Grove.", stack: true, body: "Hexchange runs on an **Arduino** board with **Grove** modules. Grove's plug-in connectors let me swap sensors and lights in and out without soldering, so I could test an idea, rewire it, and try the next one in the same afternoon. [Add a sentence on what you liked or struggled with when you started.]" },
      { type: "gallery", columns: 1, images: [ { src: "", ratio: "4/3", caption: "[Arduino + Grove setup]" } ] }
    ]},
    { group: "Arduino & Grove", type: "cols", heading: "The parts I wanted to use.",
      intro: "Each interaction needed its own sensor or output. [Confirm the exact modules you used.]",
      items: [
        { title: "To start a conversation", points: ["[Gesture / hover sensor] for the wave-to-start idea", "[Button or touch sensor] for the \"give something special\" idea"] },
        { title: "To sense the turn", points: ["[Grove 3-axis accelerometer] to tell which face is up", "[Base shield + Arduino board]"] },
        { title: "To respond", points: ["[LED bar / RGB LED strip] for the light scale", "[Optional: buzzer or speaker] for sound"] }
      ]},

    { group: "Rapid Prototyping", type: "gallery", heading: "Three ways to say \"I'm ready.\"", columns: 3, images: [
      { src: "assets/digital/hexchange/proto1-eq.jpg", ratio: "476/414", caption: "Give something special" },
      { src: "assets/digital/hexchange/proto2-eq.jpg", ratio: "476/414", caption: "Swipe to say hey, I'm here" },
      { src: "assets/digital/hexchange/proto3-eq.jpg", ratio: "476/414", caption: "Rotate Hexchange left/right" }
    ]},
    { group: "Rapid Prototyping", type: "text", heading: "Why rotation won.", wide: true,
      body: "I built three quick prototypes to test different ways of signaling \"I want to talk.\" [Add what you noticed with each one, and why rotating felt right. Videos coming soon.]" },

    // bob 2026-12-24: prototype 1 video sits right of the text; heading + blurb in bob's words (lightly smoothed)
    { group: "Stage 2: Building Hexchange", type: "pair", cols: "569/100 333/100", items: [
      { type: "gallery", columns: 1, images: [
        { src: "assets/digital/hexchange/proto-one-wide-poster.jpg", loop: "assets/digital/hexchange/proto-one-wide.mp4", ratio: "720/520", alt: "Prototype 1: swipe to initiate, rotate through the six faces until ending sequence" } ] },
      { type: "text", heading: "Prototype 1:\nTeaching the light to turn", stack: true,
        body: "First, you swipe your hand above Hexchange to initiate. Then, to know when someone rotates Hexchange, I used a **3-axis accelerometer** to measure its tilt as it rolls through each turn. Hexchange could then tell which of its six faces is pointing up. I then learned to code each rotation to the light, so every 60° turn onto the next face moves the LED scale to the next stage." }
    ]},
    // bob 2026-12-24: note moved into a soft box like the brief; image spot on the right
    { group: "Stage 2: Building Hexchange", type: "notebox", swipe: true, hand: "Making the First Move",
      paras: [
        "Starting a conversation is hard when there's tension and pride on the line. So I made the first step easier: a quick swipe over the top says \"hey, I want to talk\" without saying it out loud.",
        "Later, I made that first move an **initial rotation** instead, so one **consistent gesture** carries you from \"I want to talk\" through every stage."
      ],
      image: { src: "assets/digital/hexchange/first-move-poster.jpg", loop: "assets/digital/hexchange/first-move.mp4", wait: true, ratio: "4/3", alt: "One rotation of Hexchange starts the conversation" } },

    // bob 2026-12-26: original handles prototype -> arrow -> new Rhino model, stacked left; text right
    { group: "Rethinking the Handles", type: "pair", cols: "569/100 333/100", items: [
      { type: "stackarrow", row: true, images: [
        { src: "assets/digital/hexchange/proto-handles-cut.jpg", ratio: "470/354", caption: "Before: box with two side handles" },
        { src: "assets/digital/hexchange/rhino-frame.jpg", ratio: "1007/1063", caption: "After: new frame in Rhino" }
      ]},
      { type: "text", heading: "From a box to something you can hold.", stack: true, body: "My first build was a box with two handles on the sides, and the handles weren't ergonomic: they were hard to grab and awkward to turn. So I redesigned the whole form in **Rhino** as a six-sided frame you can grab from any face, with **rounded grips** and **chamfered edges** so it feels comfortable in your hands at every angle." }
    ]},

    { group: "Final Product", type: "image", heading: "Printed and put together.", src: "assets/digital/hexchange/iter3-wide.jpg", ratio: "1440/691",
      caption: "One rotation to signal, a pulsing light until the other person answers, then six sides to the final reflection stage" },

    { group: "See It in Action", type: "youtube", heading: "Watch my final project video!", title: "Hexchange",
      // poster: bob's HEXCHANGE cover (2026-12-29); playX puts the play button on the glowing hexagon so it doesn't cover the name
      url: "https://www.youtube.com/watch?v=PfVyPRqqPgU", poster: "assets/digital/hexchange/cover-michelle.jpg", playX: "72.4%", channel: "https://www.youtube.com/@mychoi1881", linkLabel: "More on my YouTube" },

    { group: "See It in Action", type: "link", kicker: "Next", to: "hexchange", button: "See the Hexchange app", src: "assets/digital/hexchange/cover-a.jpg", ratio: "16/10",
      body: "Testing the object showed where it stops helping. I designed a companion app around those gaps." }
  ]
});
