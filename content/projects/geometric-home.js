// A Geometric Home: white faceted model house (bob, 2026-12-13). Lives inside the "Physical Sketchbook" collection.
// To add progress photos later: drop them in assets/physical/geometric-home/ and add lines to the "Progress" gallery below.
addProject({
  slug: "geometric-home",
  tab: "physical",
  parent: "physical-sketchbook",
  title: "A Geometric Home",
  kicker: "Architectural model",
  year: "2026",
  role: "Designer/Builder",
  tools: "Board, basswood, plywood", // PLACEHOLDER: bob to confirm materials
  summary: "A geometric form, hollowed out into a home that keeps its original structure, with levels and the stairs from my backyard.", // Claude's wording from bob's brief; bob may edit
  cover: { src: "assets/physical/geometric-home/side-view.jpg", ratio: "4/3", alt: "White faceted model home with wooden floors, ladders and a slide" },

  sections: [
    { type: "gallery", heading: "The Model", justify: true, images: [ // justify: same height, nothing cropped
      { src: "assets/physical/geometric-home/front-open.jpg", ratio: "1448/1086", caption: "Front, opened" },
      { src: "assets/physical/geometric-home/angled-slide.jpg", ratio: "1448/1086", caption: "Side angle" },
      { src: "assets/physical/geometric-home/side-view-tall.jpg", ratio: "1086/1448", caption: "Interior" }
    ]},
    // Context (bob 2026-12-13: not first). Wording is Claude's from bob's notes; bob may edit.
    { type: "text", heading: "The Brief", body: [
      "I started by building an original geometric form with Zome modeling, studying how shapes fit together. I based mine on an analysis of the axes of the Cairo pentagonal tiling.",
      "Then I had to recreate that model as a home: hollow it out while keeping the original structure. The home had to reflect principles of light and form and what I'd want in my own living space, and it had to include levels and a special space from my childhood. For mine, that's the stairs from my backyard."
    ]},
    { type: "gallery", justify: true, images: [ // original form photo added by bob 2026-12-13
      { src: "assets/physical/geometric-home/original-form-top.jpg", ratio: "1500/2000", caption: "Front angle of the original geometric form" },
      { src: "assets/physical/geometric-home/closed-and-open.jpg", ratio: "1448/1086", caption: "Original geometry, side by side" }
    ]},
    { type: "text", heading: "Progress", body: "Progress photos coming soon." }
  ]
});
