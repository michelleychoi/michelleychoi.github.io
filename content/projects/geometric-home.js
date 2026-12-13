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
  summary: "A faceted white shell that opens up into stacked play levels: ladders, a stair, a slide and a pit of soft pillows.", // PLACEHOLDER: bob to edit
  cover: { src: "assets/physical/geometric-home/side-view.jpg", ratio: "4/3", alt: "White faceted model home with wooden floors, ladders and a slide" },

  sections: [
    { type: "gallery", heading: "The Model", columns: 2, images: [
      { src: "assets/physical/geometric-home/closed-and-open.jpg", ratio: "1448/1086", caption: "Original geometry, side by side" },
      { src: "assets/physical/geometric-home/front-open.jpg", ratio: "1448/1086", caption: "Front, opened" }
    ]},
    { type: "gallery", justify: true, images: [ // justify: both photos the same height, nothing cropped
      { src: "assets/physical/geometric-home/angled-slide.jpg", ratio: "1448/1086", caption: "Side angle" },
      { src: "assets/physical/geometric-home/side-view-tall.jpg", ratio: "1086/1448", caption: "Side view" }
    ]},
    { type: "text", heading: "Progress", body: "Progress photos coming soon." }
  ]
});
