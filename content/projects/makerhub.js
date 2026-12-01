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
  role: "Design Consultant",
  tools: "SketchUp, Enscape, Animation Software, Canva",
  // blurb: short line on the Digital/Physical overview cards (summary shows on the project page)
  blurb: "A redesign proposal for the Cornell MakerHub in Beebe Hall.",
  summary:
    "A redesign proposal for the Cornell MakerHub in Beebe Hall, designed to foster collaboration where students feel empowered to create, with biophilic details and open spaces inspired by Ithaca's natural landscape.",
  // heroVideo: loops (muted) at the top of the project page instead of the cover image
  heroVideo: { src: "assets/digital/makerhub/playthrough.mp4?v=202611160351", poster: "assets/digital/makerhub/playthrough-poster.jpg?v=202611160351", ratio: "16/9", alt: "Walkthrough of the MakerHub redesign" },
  cover: { src: "assets/digital/makerhub/cover-card-dusk.jpg", ratio: "16/10", alt: "MakerHub courtyard at dusk, string lights over the terrace" }, // was cover-card.jpg (red title slide),

  sections: [
    { group: "The Brief", type: "brief", items: [ // "Project Brief" heading removed (bob, 2026-12-01)
      { label: "Project", value: "A design proposal for the Cornell MakerHub construction commission." },
      { label: "Site", value: "Beebe Hall" },
      { label: "Goal", value: "A space where students feel empowered to collaborate, connect, and create. The building is hard to find, tucked below the surrounding terrain." }
    ]},

    { group: "The Site", type: "cols", heading: "What Cornell Asked For",
      intro: "Beebe Hall sits in a forest just off Beebe Lake, and Cornell wanted the building to make the most of it.",
      items: [
        { title: "Room to Work Outside", points: ["Lots of outdoor collaborative space, so students can work among the trees that surround the building"] },
        { title: "A Home for Project Teams", points: ["A hub for Cornell engineering project teams like Baja, who have nowhere else on campus to build and work"] }
      ]},
    // What We Found cards stacked on the left, Two Ways In photos stacked on the right (bob, 2026-12-01)
    { group: "The Site", type: "pair", fit: true, items: [ // fit: photos sized so they end level with the cards
      { type: "cols", heading: "What We Found",
        intro: "Walking the site, we found a building that is easy to miss.",
        items: [
          { title: "Hidden by Trees", points: ["Dense tree cover blocks long views, and there is no landmark to signal the building"] },
          { title: "Hard to Read", points: ["Signs are too small to read from a distance, and the entrance has no visual emphasis"] },
          { title: "Dark at Night", points: ["Little lighting along the paths, so the doors are hard to find after dark"] }
        ]},
      { type: "gallery", heading: "Two Ways In, Both Through the Trees", columns: 1, images: [
        { src: "assets/digital/makerhub/site-beebe-lake-side.jpg", ratio: "1600/1200", caption: "By car, from the Beebe Lake side" },
        { src: "assets/digital/makerhub/site-mann-path.jpg", ratio: "1624/1080", caption: "On foot, down the paths behind Mann Library",
          arrows: { box: "0 0 1624 1080", paths: [["M447 1052 L722 478", "M726 524 L722 478 L684 504"], ["M1190 330 L848 566", "M868 524 L848 566 L894 562"]] } }
      ]}
    ]},

    { group: "The Approach", type: "text", heading: "Designing a Third Space",
      body: "Like the Big Red Barn or the terrace at the Statler, the entrance should show students working and connecting, so passersby want to come in.",
      points: [
        { lead: "Outdoor to indoor.", text: "Work spaces sit by windows and natural light, since light draws students in." },
        { lead: "Clear zones.", text: "Collaboration zones stay apart from quiet, individual work, and fabrication is grouped by digital vs. hands-on." },
        { lead: "Seen from afar.", text: "Larger, lit signage and lighting along the path from Mann Library guide students to the door." }
      ] },

    { group: "The Approach", type: "pair", cols: "690/567 1/1", items: [
      { type: "image", src: "assets/digital/makerhub/site-zones-map.jpg", ratio: "690/567", caption: "Overhead plan: trees on nearly every side" },
      { type: "text", heading: "Three Zones Around the Building",
        body: "From above, the forest wraps Beebe Hall on nearly every side, so we planned three outdoor zones that open the building up to it.",
        points: [
          { lead: "Zone One.", text: "East Entrance with covered seating, on the Mann Library side." },
          { lead: "Zone Two.", text: "Main Entrance with a mural and benches." },
          { lead: "Zone Three.", text: "A patio with seating, above the project team garage." }
        ] }
    ]},

    { group: "Before & After", type: "gallery", heading: "Second Floor Entrance", justify: true, images: [
      { src: "assets/digital/makerhub/second-floor-before.jpg", ratio: "1600/1200", caption: "Before" },
      { src: "assets/digital/makerhub/second-floor-after.jpg", ratio: "1344/768", caption: "After: the East Entrance, with fabric awnings over the seating and string lights that draw foot traffic at night" }
    ]},
    { group: "Before & After", type: "pair", cols: "694/358 1/1", items: [
      { type: "image", src: "assets/digital/makerhub/first-sketchup-front.jpg", ratio: "694/358", caption: "First SketchUp mockup" },
      { type: "text", heading: "Another Idea for the Front",
        body: "Our first SketchUp mockup proposed a glass workroom beside shaded seating, a different take on the front that we explored before settling on the final entrance." }
    ]},
    { group: "Before & After", type: "gallery", heading: "Terrace Seating & Garage", justify: true, images: [
      { src: "assets/digital/makerhub/terrace-before.jpg", ratio: "1600/1200", caption: "Before" },
      { src: "assets/digital/makerhub/terrace-after.jpg", ratio: "1362/784", caption: "After: a patio with shaded hexagonal seating above the garage" },
      { src: "assets/digital/makerhub/garage.jpg", ratio: "837/705", caption: "The garage: glass panels show off the project teams' racecars and student work" }
    ]},

    // moodboard cut (bob, 2026-12-01); moodboard-v2.jpg kept in assets
    { group: "Materials", type: "pair", cols: "1425/1300 1/1", items: [
      { type: "image", src: "assets/digital/makerhub/materials.jpg?v=202611160338", ratio: "1425/1300", caption: "Materials board" },
      { type: "text", heading: "Inspired by Ithaca's Landscape",
        body: "Sage green, cream, and brown, with Cornell carnelian as the accent. Fabric awnings, brick that matches Beebe Hall's exterior, warm wood furniture, and metal for the machinery." }
    ]},

    { group: "My Role", type: "pair", cols: "3/4 5/4", items: [
      { type: "image", src: "assets/digital/makerhub/final-board.jpg", ratio: "1400/2100", caption: "The final board" },
      { type: "text", heading: "3D Modeling in SketchUp & Enscape",
      body: ["On a team of four, my key role was the 3D modeling. I built the MakerHub in SketchUp and rendered it in Enscape, turning our team's ideas into the walkthrough at the top of this page and the after views of the entrance and terrace."] }
    ]}
  ]
});
