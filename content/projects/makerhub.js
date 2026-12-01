// CU MakerHub: group proposal for the Cornell MakerHub in Beebe Hall (DEA 1150). See bridge.js for notes on every field.
// Images live in assets/digital/makerhub/. Wayfinding is left out on purpose.
addProject({
  slug: "makerhub",
  tab: "digital",
  title: "CU MakerHub",
  kicker: "Construction Commission · Group Project",
  year: "2026",
  timeline: "February to March 2026", // shown instead of Year on the project page
  tags: "Construction commission\nGroup project", // short details shown on the home Design screen
  noYearDot: true, // no dots: "Construction commission" on one line, "Group project 2026" on the next
  role: "Designer (team of 4)",
  tools: "SketchUp, Enscape, Animation Software, Canva",
  // blurb: short line on the Digital/Physical overview cards (summary shows on the project page)
  blurb: "A redesign proposal for the Cornell MakerHub in Beebe Hall.",
  summary:
    "A redesign proposal for the Cornell MakerHub in Beebe Hall: a wordmark, a moodboard, and AI mockups of a space where students collaborate, connect, and create.",
  // heroVideo: loops (muted) at the top of the project page instead of the cover image
  heroVideo: { src: "assets/digital/makerhub/playthrough.mp4?v=202611160351", poster: "assets/digital/makerhub/playthrough-poster.jpg?v=202611160351", ratio: "16/9", alt: "Walkthrough of the MakerHub redesign" },
  cover: { src: "assets/digital/makerhub/cover-card-dusk.jpg", ratio: "16/10", alt: "MakerHub courtyard at dusk, string lights over the terrace" }, // was cover-card.jpg (red title slide),

  sections: [
    { group: "The Brief", type: "brief", heading: "Project Brief", items: [
      { label: "Project", value: "A design proposal for the Cornell MakerHub construction commission." },
      { label: "Site", value: "Beebe Hall." },
      { label: "Goal", value: "A space where students feel empowered to collaborate, connect, and create. The building is hard to find, tucked below the surrounding terrain." }
    ]},

    { group: "Before & After", type: "gallery", heading: "Second Floor Entrance", justify: true, images: [
      { src: "assets/digital/makerhub/second-floor-before.jpg", ratio: "1600/1200", caption: "Before" },
      { src: "assets/digital/makerhub/second-floor-after.jpg", ratio: "1344/768", caption: "After: a re-centered door and an outdoor collaboration zone" }
    ]},
    { group: "Before & After", type: "gallery", heading: "Terrace Seating & Garage", justify: true, images: [
      { src: "assets/digital/makerhub/terrace-before.jpg", ratio: "1600/1200", caption: "Before" },
      { src: "assets/digital/makerhub/terrace-after.jpg", ratio: "1362/784", caption: "After: a terrace for group work and a garage for project team constructions" }
    ]},

    { group: "Materials & Moodboard", type: "pair", cols: "1425/1300 2200/1238", items: [
      { type: "image", heading: "Materials",
        intro: "Inspired by Ithaca's natural landscape: sage green, cream, and brown, with Cornell carnelian as the accent.",
        src: "assets/digital/makerhub/materials.jpg?v=202611160338", ratio: "1425/1300" },
      { type: "image", heading: "Moodboard",
        src: "assets/digital/makerhub/moodboard.jpg", ratio: "2200/1238" }
    ]}
  ]
});
