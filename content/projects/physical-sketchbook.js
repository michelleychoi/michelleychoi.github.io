// A collection: a card on Art & Making that opens into several model projects (bob, 2026-12-13).
// Add a new model: make its project file (with parent: "physical-sketchbook"), then add its slug to "items".
addProject({
  slug: "physical-sketchbook",
  tab: "physical",
  title: "Physical Folder", // bob 2026-12-13 (was "Physical Sketchbook")
  kicker: "Models & builds",
  year: "2026",
  summary: "Things I've built by hand: structural tests, model homes, light studies and whatever else ends up on my desk.",
  cover: { src: "assets/physical/geometric-home/folder-cover-centered.jpg", ratio: "16/10", alt: "Model home and stick bridge" },
  items: ["geometric-home", "bridge", "lightform"]
});
