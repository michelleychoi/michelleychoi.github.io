// Lightform: daylighting model (bob, 2026-12-13). Lives inside the Physical Folder collection.
// Wording is Claude's from bob's notes; bob may edit. Tools/year are placeholders.
addProject({
  slug: "lightform",
  tab: "physical",
  parent: "physical-sketchbook",
  title: "Lightform",
  kicker: "Daylighting model",
  year: "2026",
  role: "Designer/Builder",
  tools: "Board, basswood", // PLACEHOLDER: bob to confirm materials
  summary: "A model that uses the sun's angle on one specific day to shape the light inside a room.",
  cover: { src: "assets/physical/lightform/interior-light-clean.jpg", ratio: "4/3", alt: "Open white model with light falling across the walls and wooden steps" },

  sections: [
    { type: "gallery", justify: true, images: [
      { src: "assets/physical/lightform/interior-light-clean.jpg", ratio: "2000/1500", caption: "Inside, with the light coming in" },
      { src: "assets/physical/lightform/exterior-black.jpg", ratio: "2000/1500", caption: "Exterior" }
    ]},
    { type: "text", heading: "The Brief", body: [
      "Lightform studies how the sun's angle and azimuth on a specific date meet a building, and how that light can be shaped into a daylighting effect inside."
    ]},
    // Ando photo on the left of the blurb (bob 2026-12-13). Reference photo, not bob's own.
    { type: "pair", items: [
      { type: "image", src: "assets/physical/lightform/ando-reference.jpg", ratio: "561/356", caption: "Tadao Ando, Valley Gallery (reference)" },
      { type: "text", heading: "Learning from Tadao Ando", body: [
        "I researched Tadao Ando's daylighting style, where daylight cuts into the space in sharp triangular forms.",
        "I tried to recreate that triangle of light in my own model, using the sun's position on the day Ando received the Pritzker Prize in 1995."
      ]}
    ]}
  ]
});
