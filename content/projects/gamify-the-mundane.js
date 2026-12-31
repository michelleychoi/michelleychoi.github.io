// Gamify the Mundane Challenge (formerly "DCC Date Challenge"). See bridge.js for notes on every field.
// Images live in assets/digital/gamify/. To add sketches, drop files in that folder and set "src" in the
// "Sketches & extra process" gallery below (empty src = labeled placeholder box).
addProject({
  slug: "gamify-the-mundane",
  tab: "digital",
  title: "Gamify the Mundane Challenge",
  label: "Go For It", // name on the hover label of the home Design screen
  kicker: "Design challenge · App concept · Figma",
  year: "2026",
  timeline: "October 2026",
  coverFirst: true, // opens on the cover: big title + summary hidden, info row + jump button under the cover (2026-12-01)
  tags: "App concept · Figma", // short details shown on the home Design screen
  role: "Designer",
  tools: "Figma",
  // blurb: short line on the Digital/Physical overview cards (summary shows on the project page)
  blurb: "A game that dares you to go meet someone new.",
  summary:
    "The prompt: gamify something you find mundane or boring. I picked dating apps, and designed Go For It, a game where friends get surprise dares to meet new people, race a timer, and compete on a weekly leaderboard.",
  // play: "Jump to the prototype" button under the summary (scrolls to the prototype).
  // A floating pill while reading was tried and removed (2026-11-27); to bring it back add:
  //   pill: "Try the prototype", time: "1 min", thumb: "assets/digital/gamify/proto-thumb.jpg"
  play: { label: "Jump to the prototype ↓" },
  cover: { src: "assets/digital/gamify/cover-violet.jpg?v=202611192042", ratio: "16/10", alt: "Go For It: three hi-fi app screens on violet", live: "gfi" },

  sections: [
    // "brief": labeled lines (label: answer), shown in a bold display font
    { type: "brief", items: [
      { label: "Case", value: "Gamify something you find boring or mundane." },
      { label: "Identified challenge", value: "Dating apps." },
      { label: "Pain point", para: true, value: "Getting into dating is hard, and young adults and college students end up mindlessly swiping through profiles. My friends and I downloaded Hinge as a joke, and I kept thinking there had to be a more fun way to meet people. Inspired by BeReal's surprise notification and timer, I designed around \"just going for it.\"" }
    ]},
    { group: "The Solution", type: "solution", heading: "A dare game you play with your friends.",
      intro: "Go For It turns meeting new people into a weekly game. Three ideas carry the whole thing:",
      items: [
        { title: "A surprise dare with a timer", body: "A card arrives when you least expect it. You have 15 minutes to go for it, or pass and lose points.", src: "assets/digital/gamify/screen-task-centered-c.png" },
        { title: "A leaderboard with friends", body: "Every dare you finish earns points, and your group races to the top each week.", src: "assets/digital/gamify/screen-leaderboard-c.png" },
        { title: "The winner writes the dares", body: "Winner of the Week unlocks the Task Generator and writes everyone's next round.", src: "assets/digital/gamify/screen-generator-c.png" }
      ]},
    // Early sketch on the left, pitch board on the right (sideFirst)
    { group: "Early Exploration", type: "split", sideFirst: true, heading: "It started as a dare between friends.", intro: "My first lo-fi flow, annotated with notes and open questions from the pitch, next to an early sketch.",
      main: { src: "assets/digital/gamify/pitch-board.jpg", ratio: "16/9", caption: "Lo-fi flow with handwritten notes" },
      side: [
        { src: "assets/digital/gamify/sketch-1.jpg?v=202611161855", ratio: "1500/2000", caption: "Early sketch" }
      ],
      // outro: short paragraph under the images
      outro: "Starting off, I knew I wanted an app centered around quick, thrilling tasks under timer pressure. A **\"now or never\"** push. I wanted it to feel less like dating and more like a dare between friends: a little scary, a little silly, and over before you can back out. My pitch board mapped out that first rush: a surprise alert, a dare you can't predict, and 15 minutes to go for it." },
    // Research: why endless swiping falls short (sources verified 2026-11-28; see mockups/gfi-research/)
    { group: "Early Exploration", type: "research", heading: "Why Not Just Swipe?",
      intro: "I wanted to know if the burnt-out swiping feeling was just me. It wasn't. The problem isn't the swipe itself (my dare cards use one!). It's an endless pile of people you never actually meet.",
      leftTag: "Other dating apps", leftCap: "An endless pile of profiles",
      rightTag: "Go For It", rightCap: "One dare, one person, right now",
      dare: { level: "Hard · 400 pts", text: "Ask someone cute to go on a spontaneous 10-minute date.", timer: "15:00" },
      items: [
        { stat: "−27%", short: "The more profiles people saw, the less likely they were to say yes.", cite: "Pronk & Denissen, 2020" },
        { stat: "24 vs 6", short: "People who picked from 24 profiles were less satisfied a week later than people who picked from 6.", cite: "D'Angelo & Toma, 2017" },
        { stat: "46%", short: "of U.S. adults who've used dating apps say it's been a negative experience.", cite: "Pew Research Center, 2023" }
      ]},
    { group: "Early Exploration", type: "swipenote", hand: "Using the swipe mechanism to my advantage",
      body: "The literal swiping gesture itself was never the problem, the endless pile was. So I kept the swipe and threw out the pile: one card at a time, right to go for it, left to pass. A familiar swipe, so there\'s nothing to learn. You\'re swiping on a dare, not a person." },
    { group: "Making It a Game", type: "text", heading: "Why would anyone come back to something this scary?", wide: true,
      body: "Here's where I hit a wall: why would anyone keep coming back to do something so nerve-racking? My solution was a ++**leaderboard with friends**++ — join with a group and compete for points. The points depend on the task's difficulty, how fast you finish, and how many cards you accept versus pass. The \"++**Winner of the Week**++\" then unlocks the Task Generator and *writes the dares* for everyone else's next round, so passing has a real cost: you might get stuck with whatever the winner dreams up." },
    { group: "Making It a Game", type: "image", heading: "Harder dares are worth more.", src: "assets/digital/gamify/difficulty-cards.jpg", ratio: "3200/1440", caption: "Easy 150, Medium 250, Hard 400, plus 50 for finishing in under 5 minutes. Passing costs part of the card, and running out of time earns nothing." },
    { group: "Making It a Game", type: "altnote", hand: "Other visuals I tried", note: "Flames instead of bars, to match the flirty, spicy feel of a dating app.", scale: [{ name: "Easy", color: "#ffc81f", pts: 150 }, { name: "Medium", color: "#ff3d8b", pts: 250 }, { name: "Hard", color: "#5a46f0", pts: 400 }] },
    { group: "Making It a Game", type: "duo", layout: "note", items: [
      { heading: "Profile", src: "assets/digital/gamify/screen-profile-c.png", video: "assets/digital/gamify/loop-profile-7.mp4", poster: "assets/digital/gamify/loop-profile-7-poster.jpg", caption: "Photo proof staged with friends :)", tag: "Profile sheet", body: "__**Keeps a history**__ of every card, and becomes a little portfolio of the people you met by taking a chance.", points: ["Photo proof with the time it was taken and points earned", "Their name and number, how fast you finished, and the difficulty", "Going on a date? Yes or no, plus a 1–10 rating"], color: "magenta" },
      { heading: "Task Generator", src: "assets/digital/gamify/screen-generator-locked-c.png", video: "assets/digital/gamify/loop-gen-4.mp4", poster: "assets/digital/gamify/loop-gen-4-poster.jpg", tag: "Locked state", body: "__**The tab everyone wants.**__ It stays locked unless you're Winner of the Week.", points: ["Blurred form hints at what you're missing", "Progress bar shows how far behind first place you are", "Gives a reason to accept harder cards instead of passing"] }
    ]},
    { group: "Making It a Game", type: "image", heading: "User Flow", bleed: true, intro: "Accept, race the timer, snap proof, climb the leaderboard", introSmall: true,
      src: "assets/digital/gamify/user-flow-v4.jpg", ratio: "3200/1449" },
    { group: "Making It a Game", type: "safety", heading: "No one should feel stuck.",
      intro: "Every dare involves a real person, so I made sure no one ever feels stuck doing something they don't want to do.",
      items: [
        { title: "You can always pass", body: "Every card has a pass button. It costs a few points: just enough that passing isn't free, but never so much that a nervous player wants to quit." },
        { title: "Not every dare is face to face", body: "Some dares happen over DMs, and proof can be a screenshot instead of a photo together." },
        { title: "Dares come from friends", body: "Cards are written by your own group's Winner of the Week, not by strangers or an algorithm." }
      ]},
    // 2026-11-30 (bob's pick B): separate "Lo-fi Wireframes" image dropped (its screens repeat in this top row); trimmed image runs wider, 2 rows of 3 on phones
    // 2026-11-30 (bob's pick B): separate "Lo-fi Wireframes" image dropped (its screens repeat in this top row); trimmed image runs wider, 2 rows of 3 on phones
    { group: "From Low-Fidelity to High-Fidelity", type: "image", src: "assets/digital/gamify/lofi-to-hifi-wide-v13.jpg", ratio: "2876/1882", phoneSrc: "assets/digital/gamify/lofi-to-hifi-phone-v13.jpg", phoneRatio: "1340/3780" }, // hang + caption removed (bob 2026-12-21): fits the content column
    { group: "From Low-Fidelity to High-Fidelity", type: "system", heading: "Less swipe pile, more game night.",
      intro: "I wanted Go For It to feel like a game night, not another dating app. My first hi-fi used loud arcade colors that fought each other, and my soft pastel pass felt too sweet to dare anyone. The final look is charcoal with indigo glowing at the edges and clear glass cards, so the dare itself stands out. Indigo means go for it and you, warm honey means winning. The timer drains from lilac to deep indigo as time runs out.",
      colors: [
        { name: "Charcoal", hex: "#121215", role: "Background" },
        { name: "White", hex: "#FFFFFF", role: "Text, glass edges" },
        { name: "Indigo", hex: "#5A46F0", role: "Go for it" },
        { name: "Glow", hex: "#6854FF", role: "Aura, you" },
        { name: "Lilac", hex: "#C9C2FF", role: "Highlights, timer" },
        { name: "Honey", hex: "#FFC777", role: "Leader" }
      ],
      keep: { name: "Night glass", colors: ["#121215", "#5a46f0", "#6854ff", "#c9c2ff", "#ffc777"], note: "Dark and confident, with one strong color for the main action and clear glass so the dare reads first." },
      alts: [
        { name: "Soft arcade", colors: ["#5a46f0", "#ff3d8b", "#dcd6ff", "#ffe28a", "#ffe3ee"], note: "Calm and readable, but too pastel to feel like going for it." },
        { name: "Bold arcade", colors: ["#ff3d8b", "#5a46f0", "#ffc81f", "#6f8cff", "#0f100d"], note: "My first hi-fi. Fun, but four loud colors fought for attention." },
        { name: "Sunset", colors: ["#ff5a3c", "#c2305f", "#ffb84d", "#ff9e7a", "#4a1a32"], note: "Warm and flirty, but it read like any other dating app." },
        { name: "Fresh mint", colors: ["#ff6b5a", "#0f8a5f", "#d8f25a", "#4cc9a8", "#0d3b2c"], note: "Energetic, but green felt more like a fitness app." }
      ]},
    { group: "From Low-Fidelity to High-Fidelity", type: "altnote", hand: "My soft arcade version", indent: "19.6%", shots: ["assets/digital/gamify/screen-task-centered-b.png", "assets/digital/gamify/screen-countdown-b.png", "assets/digital/gamify/screen-leaderboard-b.png", "assets/digital/gamify/screen-generator-b.png"] },
    { group: "Testing with Peers", type: "testing", layout: "C", heading: "What 14 peers taught me.",
      intro: "I tested Go For It with 14 peers. Two pieces of feedback shaped the final game.",
      ideas: ["Compliment a stranger's outfit", "Ask someone for a song rec", "Get the barista's name and their go-to order", "Swap Instagrams with someone in your class", "Ask a stranger to rate your fit 1–10", "Start a conversation in the elevator", "Ask someone to grab coffee right now", "High-five someone you don't know"],
      findings: [
        { label: "Coming up with tasks", title: "Where do the dares come from?", body: "I asked my peers to help come up with tasks, and they spit out a bunch of random ideas. Here are a few of them." },
        { label: "Motivation", title: "Other ideas I tried to keep people playing", body: "Going up to a stranger is nerve-racking, so the game needed a reason to come back. I tried a few ideas before landing on the leaderboard:",
          tried: [
            { idea: "Daily streaks", flaw: "While effective, missing one day felt like failing, and you can't force a good moment to talk to someone on a schedule." },
            { idea: "Badges", flaw: "Fun to collect once, but people stopped caring after the first few." },
            { idea: "A solo score", flaw: "Points meant nothing with no one to compare them to." },
            { idea: "Real prizes", flaw: "Made it about the reward instead of the people, and isn't realistic to fund." },
            { idea: "Matching with strangers", flaw: "Turned it back into a dating app, and felt less safe." }
          ],
          after: "A ++**leaderboard with friends**++ stuck: it's social, it resets every week so anyone can win, and the Winner of the Week writing the next dares makes first place worth fighting for." }
      ],
      shot: "assets/digital/gamify/screen-leaderboard-c.png" },
    // Clickable prototype (proto/gamify.html). To use a Figma link instead, swap this for:
    // { type: "figma", heading: "Interactive Prototype", url: "https://www.figma.com/..." },
    // live: tag on the phone; tapNote: handwritten hint; shift: page background fades to light lilac here
    // Clickable prototype (proto/gamify.html). To use a Figma link instead, swap this for:
    // { type: "figma", heading: "Interactive Prototype", url: "https://www.figma.com/..." },
    // live: tag on the phone; tapNote: handwritten hint; shift: page background fades to light lilac here
    { group: "Try It", type: "embed", heading: "Try the Prototype", src: "proto/gamify.html?v=202612311520", title: "Go For It clickable prototype",
      live: "Live · tap to play", tapNote: "start here! tap the notification", shift: true, titleBeside: true,
      aside: [
        { label: "01 · Alert", body: "Tap the notification to open your card." },
        { label: "02 · Card", body: "Drag the card left to pass or right to go for it, or use the buttons. Passing costs points and deals the next dare." },
        { label: "03 · Countdown", body: "The 15-minute timer runs for real. Snap a photo, then submit your proof. Finish in under 5 minutes for a +50 speed bonus." },
        { label: "04 · Tabs", body: "Watch the leaderboard update. Skip to Sunday on the Task Generator to unlock it as Winner of the Week, then open a past card on your profile to rate the date." }
      ]},
    { group: "Reflection", type: "learnings", heading: "What I learned:",
      items: [
        { title: "Design for the nervous player", body: "The hardest part of meeting someone new is the first step, so every screen had to make going for it feel easier than backing out. To take it further, I'd test that first moment in the real world, watching people open a card and decide on the spot. These same dares could also work for making friends, not just dates!" },
        { title: "Make the reward worth the risk", body: "My first version was just scary dares. It only became a game once there was something to win: points, a leaderboard, and the power to write next week's cards. The question truly is: is the reward worth the risk?" }
      ]},
  ]
});
