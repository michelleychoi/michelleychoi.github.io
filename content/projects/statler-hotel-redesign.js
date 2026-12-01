// Statler Hotel Redesign (Track B: "Social Threshold"). See bridge.js for notes on every field.
// Images live in assets/digital/statler/. final-board.jpg is the full presentation board.
addProject({
  slug: "statler-hotel-redesign",
  tab: "digital",
  title: "Statler Hotel Redesign",
  kicker: "Interior Design Challenge · Hospitality",
  year: "2026",
  timeline: "April to May 2026", // shown instead of Year on the project page
  tags: "Interior design · Hospitality", // short details shown on the home Design screen
  role: "Design Consultant",
  tools: "SketchUp, Enscape, Adobe Illustrator",
  // blurb: short line on the Digital/Physical overview cards (summary shows on the project page)
  blurb: "Social Threshold: turning the Statler Hotel's underused Regent Lounge into a warm social anchor.",
  summaryLabel: "Context",
  summaryExtend: 140, // px past the title's right edge (bob wanted it a little wider)
  summary:
    "As part of a collaborative design project, I was tasked with reimagining the Statler Hotel's Regent Lounge into a warm social hub that guests can find and actually use.",
  cover: { src: "assets/digital/statler/cover-lounge-crop-v3.jpg", ratio: "1177/660", alt: "Rendered lounge with a curved white sofa, wood-slat wall and café counter" },

  // brief sits beside a smaller cover photo at the top (bob, 2026-11-23)
  heroSplit: "under", // cover left, title + context + role/tools/timeline right, no Project Brief (bob, 2026-12-01); sideBrief kept below but unused
  sideBrief: { type: "brief", heading: "Project Brief", items: [
    { label: "Project", value: "The Statler Hotel, Regent Lounge" },
    { label: "Goal", value: "Make it a warm social anchor guests can actually utilize and wayfind easily." }
  ]},

  sections: [

    // 01 the existing lounge: bob's pain points beside the flip plan, then real photos of the space (rework, 2026-11-30)
    { group: "The Original Space", type: "rows", items: [ // no heading above Pain Points (bob, 2026-11-30)
      { label: "Before", title: "Pain Points", body: "Raised by the Statler team", points: [
        "Easy to miss entrance to Regent Lounge",
        "Cramped bar with little seating, overwhelmed on alumni weekends",
        "No clear wayfinding for staff",
        "Underwhelming, hard-to-notice grand staircase",
        "Grouped open seating arrangement"
      ],
        src: "assets/digital/statler/plan-before-base.jpg?v=202611302230", ratio: "1414/980", draw: { layer: "assets/digital/statler/plan-before-arrows.png?v=202611302230", dist: "assets/digital/statler/plan-before-dist.png?v=202611302230" }, caption: "The original layout and how guests moved through it",
        back: { src: "assets/digital/statler/floorplan-before.jpg?v=202611230810", ratio: "1414/980", alt: "The original layout with my handwritten notes" },
        flipLabel: "Original floorplan. Press to flip to my annotated notes.", flipHint: "↻ Click the plan to see my notes", flipBackHint: "↻ Click to flip back" }
    ]},
    { group: "The Original Space", type: "gallery", heading: "The Lounge Today", columns: 2, justify: true, images: [
      { src: "assets/digital/statler/lobby-photo-1.jpg", ratio: "600/400", caption: "Hidden lounge entry" },
      { src: "assets/digital/statler/lobby-photo-2.jpg", ratio: "862/575", caption: "Cramped, grouped open seating" },
      { src: "assets/digital/statler/today-bar-v2.jpg", ratio: "1500/1000", caption: "Cramped bar" } // cropped to 3:2 to match the other two (bob, 2026-12-01)
    ]},

    // 02 progress: first ideas, white SketchUp model, flythrough
    // SketchUp models stacked on the left, First Ideas beside them on the right (bob, 2026-11-30)
    { group: "Early Concept", type: "pair", cols: "3/2 2/2", items: [
      { type: "gallery", columns: 1, images: [
        { src: "assets/digital/statler/model-lounge.jpg", ratio: "1587/830", caption: "Frame A: open entry partition and more spaced open seating" },
        { src: "assets/digital/statler/model-bar.jpg", ratio: "1510/754", caption: "Frame B: counter extends into the kitchen, a basic draft of the bar and seating extension" }
      ]},
      { type: "text", heading: "First Ideas",
        body: "My first concept pushed the bar out to the lounge's front line, so guests would see it the moment they walked in.",
        points: [
          { lead: "I cleared out the wall and put in a partition,", text: "which keeps the spaces separate but opens up the entrance to the open seating. I also spaced that seating out more (Frame A)." },
          { lead: "The bar wraps around the corner to meet the partition", text: "(in the back of Frame A), then extends into the back room as kitchen counter space for small eats or extra bar space, with draft seating behind it (Frame B)." }
        ] }
    ]},
    { group: "Early Concept", type: "video", heading: "The Flythrough of the Early Concepts",
      src: "assets/digital/statler/flythrough.mp4", poster: "assets/digital/statler/flythrough-poster.jpg", scrollPlay: true, rate: 1.25 }, // plays from the start when scrolled to, a bit faster

    // 03 the pivot after Statler's feedback
    { group: "Statler's Feedback", type: "cols", heading: "What Statler Asked For",
      intro: "Statler's feedback changed the plan in three ways.",
      items: [
        { title: "Cut the Lounge Seating", points: ["Guests rarely gravitated to the seating area when waiting for check-in/out, underutilized in general"] },
        { title: "Increase Bar Space", points: ["The corner extension adds counter space, but more bar seats are wanted"] },
        { title: "Add a Café", points: ["A café counter for quick eats became an emphasized want, Management wants to advertise sandwiches and coffees"] }
      ]},

    // 04 final design: what changed + final plan, hi-res renders, before/after
    { group: "The Final Design", type: "rows", heading: "Final Floorplan", items: [
      { label: "After", title: "What I Changed",
        points: [
          "**Bigger wraparound bar** with seats on every side, built for alumni-weekend crowds",
          "**Grand stair** opened up as the room’s focal point",
          "**Wall replaced with wooden slat partition** to open up entrance and draw first timers inward",
          "**Separate staff route**"
        ],
        src: "assets/digital/statler/plan-final-base.jpg?v=202611302230", ratio: "2952/1596", draw: { layer: "assets/digital/statler/plan-final-arrows.png?v=202611302230", dist: "assets/digital/statler/plan-final-dist.png?v=202611302230" }, caption: "Circulation from the entrance, past the café and stairs, to the bar" }
    ]},
    // progression table: stages across the top, area names down the left (bob, 2026-11-30)
    { group: "The Final Design", type: "progress", heading: "From Today to Final",
      cols: ["Today", "First concept", "Final"],
      rows: [
        { name: "Café Area", images: [
          { src: "assets/digital/statler/today-dining.jpg" },
          { src: "assets/digital/statler/model-bar.jpg" },
          { src: "assets/digital/statler/cafe-clean.jpg" } ]},
        { name: "Open Seating", images: [
          { src: "assets/digital/statler/lobby-photo-2.jpg" },
          { src: "assets/digital/statler/model-lounge-windows.jpg" },
          { src: "assets/digital/statler/bar-clean.jpg", alt: "Bar takes its place" } ]},
        { name: "Stairwell", images: [
          { src: "assets/digital/statler/lobby-stairs-3.jpg" },
          { src: "assets/digital/statler/model-stairs.jpg" },
          { src: "assets/digital/statler/staircase-v2.jpg", note: "AI mockup" } ]} // café + bar finals are Enscape renders; the stair is AI
      ]},

    // bob 2026-12-01: open group seating consolidated where the old bar stood (blurb drafted by Claude)
    { group: "The Final Design", type: "image", heading: "Group Seating, Where the Bar Used to Be",
      intro: "Instead of scattering open seating across the lounge, I pulled it into one spot: where the old bar used to stand, right before you walk into the café. Groups get a warm place to gather on the way in, and the rest of the room stays open and easy to move through.",
      src: "assets/digital/statler/group-seating-2.jpg", ratio: "1599/660", alt: "Curved white sofa and lounge chairs at the entrance to the café, where the bar used to be" },
    { group: "Detailed to Scale", type: "screens", wide: true, heading: "Millwork & Stair", items: [
      { label: "A", title: "Wine Bar", src: "assets/digital/statler/wine-bar.jpg", ratio: "1030/555",
        body: "The bar is the destination, so it gets the richest finishes.",
        points: ["Walnut millwork with built-in wine display shelving", "Marble service counter and backsplash", "Ambient backlighting for warmth and to show off the bottles"] },
      { label: "B", title: "Grand Stair", src: "assets/digital/statler/grand-stair.jpg", ratio: "1025/576",
        body: "The stair is the threshold that draws guests upward.",
        points: ["Marble stair with an integrated railing", "Vertical wood slats with hidden ambient tread lighting", "A visual threshold that pulls guests toward upper-level dining"] }
    ]},

    { group: "Lighting & Materials", type: "cols", heading: "Lighting Strategy",
      intro: "Three layers of light: one to set the mood, one to highlight features, and one for the work at the counters.",
      items: [
        { title: "Ambience", points: ["Warm recessed downlighting", "General hospitality illumination"] },
        { title: "Accent", points: ["Backlit wine shelving", "Illuminated wood slat feature wall", "Stair tread lighting"] },
        { title: "Task", points: ["Bar prep illumination", "Counter service lighting", "Lighting that draws visitors to the stairs"] }
      ]},
    { group: "Lighting & Materials", type: "pair", items: [
        { type: "image", heading: "Materials Palette",
        intro: "Walnut and white oak veneers, cream marble, cognac leather, green suede, and cream bouclé.",
        src: "assets/digital/statler/materials-v4.jpg", ratio: "1060/785", alt: "Materials palette swatches",
        tiles: { box: [1060, 785], items: [
          { src: "assets/digital/statler/mat-tile-1.jpg", x: 0, y: 0, w: 187, h: 175 },
          { src: "assets/digital/statler/mat-tile-2-cream.jpg", x: 0, y: 207, w: 187, h: 577 },
          { src: "assets/digital/statler/mat-tile-3-amber.jpg", x: 218, y: 0, w: 187, h: 593 },
          { src: "assets/digital/statler/mat-tile-4.jpg", x: 218, y: 609, w: 187, h: 175 },
          { src: "assets/digital/statler/mat-tile-5-leather.jpg", x: 436, y: 0, w: 186, h: 784 },
          { src: "assets/digital/statler/mat-tile-6.jpg", x: 654, y: 0, w: 187, h: 176 },
          { src: "assets/digital/statler/mat-tile-7.jpg", x: 654, y: 192, w: 187, h: 593 },
          { src: "assets/digital/statler/mat-tile-8.jpg", x: 873, y: 0, w: 187, h: 592 },
          { src: "assets/digital/statler/mat-tile-9-leather.jpg", x: 873, y: 609, w: 187, h: 176 }
        ] } }, // swatches cut from materials-v4.jpg so they sit on the page color and animate in (bob, 2026-12-01) // bob's new palette, red velvet recolored to olive suede, black marble to cream with gold veins (2026-12-01); v3 (cooler) and v2 kept
        { type: "image", heading: "Furniture",
        intro: "All from Restoration Hardware: the Belgian Track Arm sofa, the Arno counter stool, and an antique Baktiary rug.",
        src: "assets/digital/statler/furniture.jpg", ratio: "1071/591" }
    ]},

    // board left, reflection right (bob, 2026-11-23); stacks on phones
    { group: "Board & Reflection", type: "pair", cols: "3/4 5/4", items: [
      { type: "image",
        src: "assets/digital/statler/final-board.jpg", ratio: "3/4", caption: "The full board as presented" },
      { type: "text", heading: "Presenting to Statler Management",
        body: ["Presenting this redesign to Statler management meant explaining every move in terms they care about: where guests get lost, where staff get stuck, and why the bar runs out of room on alumni weekends. Walking them through the before and after plans taught me to lead with the problem and let the floorplan prove the fix. Next time, I'd test the guest path in person, timing how long a first-time visitor takes to find the lounge before and after.",
          "If I took it further, I'd pull the bar off the wall into a standalone island in the center of the room, so the windows stay open and every seat gets the view."] }
    ]}
  ]
});
