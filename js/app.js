/* Renders the whole site from content/site.js + content/projects/*.js.
   You shouldn't need to edit this file to add content. */
(function () {
  const PROJECTS = window.__PROJECTS || {};
  window.addProject = (p) => { PROJECTS[p.slug] = p; };

  const S = window.SITE;
  // One-page home (bob 2026-12-27): small cover on top, the three project covers right under it; past the end it swipes on to Art & Making, then About.
  // The original swipe-through home (full cover > Design > Art & Making > About) is kept below, untouched:
  // set ONE_PAGE to false to bring it back, or open the site with ?layout=old to look at it.
  const ONE_PAGE = !/[?&]layout=old\b/.test(location.search);
  document.documentElement.classList.toggle("one-page", ONE_PAGE);
  if (!ONE_PAGE && S.tabs.digital.oldProjects) S.tabs.digital.projects = S.tabs.digital.oldProjects;
  let app;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- load every project file listed in site.js ----------
  const slugs = [...new Set([...S.tabs.digital.projects, ...S.tabs.physical.projects, ...(S.tabs.physical.children || [])])];
  let pending = slugs.length;
  if (window.__PROJECTS_INLINE) addEventListener("DOMContentLoaded", () => boot());
  else
  slugs.forEach((slug) => {
    const s = document.createElement("script");
    s.src = "content/projects/" + slug + ".js?v=" + (window.SITE_VERSION || "");
    s.onload = s.onerror = () => { if (--pending === 0) boot(); };
    document.head.appendChild(s);
  });

  // ---------- media: real image, or a labeled placeholder ----------
  function ph(src, ratio, label) {
    const r = (ratio || "16/10").replace("/", ":");
    return `<div class="ph" style="aspect-ratio:${esc(ratio || "16/10")}"><span><b>${esc(label || "Image")}</b>${esc(src || "add image path")} · ${esc(r)}</span></div>`;
  }
  // Go For It's designed cover, built live so it can animate: the title slides in from the left and the
  // three phones rise from the bottom each time it comes into view (see liveCovers()).
  const GFI = "assets/digital/gamify/";
  function liveCover(img) {
    if (img.live !== "gfi") return "";
    const ph = (c, f) => `<div class="gfi-ph ${c}"><img src="${GFI}screen-${f}-c.png" alt="" loading="lazy"></div>`;
    return `<div class="gfi-cover" role="img" aria-label="${esc(img.alt || "Go For It cover")}">
      <div class="gfi-t"><b>Go For It.</b><i>Gamify the Mundane Challenge</i></div>
      ${ph("l", "countdown")}${ph("m", "task-centered")}${ph("r", "leaderboard")}</div>`;
  }
  function media(img, label) {
    if (img && img.live) return `<div class="media" style="aspect-ratio:16/10">${liveCover(img)}</div>`;
    if (!img) return ph("", "16/10", label);
    const ratio = img.ratio || "16/10";
    if (!img.src) return ph("", ratio, label);
    // phoneSrc/phoneRatio: a rearranged image for narrow screens (e.g. Go For It Lo-fi to Hi-fi in 2 rows of 3)
    // loop: muted looping video that plays like a gif (src = its poster still, shown until the video is added). Hexchange, 2026-12-24
    if (img.loop) return `<div class="media" style="aspect-ratio:${esc(ratio)}"><video src="${esc(img.loop)}" poster="${esc(img.src)}"${img.wait ? " data-wait" : " autoplay data-scrollplay"} muted loop playsinline preload="auto" aria-label="${esc(img.alt || img.caption || label || "Video")}" style="width:100%;height:100%;object-fit:cover;display:block"></video></div>`;
    if (img.phoneSrc) return `<div class="media has-phone" style="aspect-ratio:${esc(ratio)};--pr:${esc(img.phoneRatio || ratio)}"><picture><source media="(max-width: 700px)" srcset="${esc(img.phoneSrc)}"><img src="${esc(img.src)}" alt="${esc(img.alt || img.caption || "")}" loading="lazy"
      data-ratio="${esc(ratio)}" data-label="${esc(label || "Image")}" onerror="window.__ph(this)"></picture></div>`;
    // tiles: { box: [w, h], items: [{ src, x, y, w, h }] } swatches laid out on the page background that rise in one by one (Statler materials, 2026-12-01)
    if (img.tiles) { const [W, H] = img.tiles.box; const pc = (v, t) => (v / t * 100).toFixed(3) + "%";
      return `<div class="media has-tiles" style="aspect-ratio:${W}/${H}" role="img" aria-label="${esc(img.alt || img.caption || "Materials")}">${img.tiles.items.map((t, i) => `<img class="tile" src="${esc(t.src)}" alt="" loading="lazy" decoding="async" style="left:${pc(t.x, W)};top:${pc(t.y, H)};width:${pc(t.w, W)};height:${pc(t.h, H)};--i:${i}">`).join("")}</div>`; }
    // arrows: { "0 0 w h", paths: [[line, head], ...] } solid arrows that draw in one after another when scrolled into view (MakerHub, 2026-12-01)
    if (img.arrows) return `<div class="media has-arrows" style="aspect-ratio:${esc(ratio)}"><img src="${esc(img.src)}" alt="${esc(img.alt || img.caption || "")}" loading="lazy" decoding="async"><svg class="arw" viewBox="${esc(img.arrows.box)}" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${img.arrows.paths.map((a, i) => a.map((d, k) => `<path class="${k ? "hd" : "ln"}" style="--i:${i}" pathLength="1" d="${esc(d)}"/>`).join("")).join("")}</svg></div>`;
    // draw: { layer, dist } arrows that draw themselves across the plan when it scrolls into view (Statler, 2026-11-30)
    const drawCv = img.draw ? `<canvas class="draw-cv" data-layer="${esc(img.draw.layer)}" data-dist="${esc(img.draw.dist)}" aria-hidden="true"></canvas>` : "";
    if (drawCv) return `<div class="media has-draw" style="aspect-ratio:${esc(ratio)}"><img src="${esc(img.src)}" alt="${esc(img.alt || img.caption || "")}" loading="lazy" decoding="async">${drawCv}</div>`;
    return `<div class="media" style="aspect-ratio:${esc(ratio)}"><img src="${esc(img.src)}" alt="${esc(img.alt || img.caption || "")}" loading="lazy"
      data-ratio="${esc(ratio)}" data-label="${esc(label || "Image")}" onerror="window.__ph(this)"></div>`;
  }
  // cover drawing (bob's line drawing, 2026-11-23): her raised hand waves gently every few seconds.
  // girl-draw.png packs the art: alpha = the line, green 128 = the waving arm, green 255 = a neckline dot
  // (red = which dot, for the rainbow), blue = the white shine in her eyes. Colours come from CSS so dark mode follows the page.
  // bob 2026-12-08: the girl (mirrored, small) stands just right of the "i" in "Choi", waving, cut off cleanly at the
  // baseline and on her left side. Sizes are in the name's font size so she scales with it; re-placed on resize.
  // soft dots on an even grid that fade in only within a small round patch around the mouse; how fast
  // and how deeply they breathe follows the mouse speed, and they settle back out about a second after it stops (bob 2026-12-08)
  // covers: selector of the project covers on the one-page home. Dots spill over a cover's edges and fizzle out
  // toward its middle, same size and brightness as everywhere else (bob 2026-12-29: no boost near the edges)
  // avoid: selector the dots stay away from altogether (menu, side dots, the other screens)
  function cursorDots(home, covers, avoid) {
    const cv = document.createElement("canvas"); cv.className = "cdots"; cv.setAttribute("aria-hidden", "true");
    home.insertBefore(cv, home.firstChild);
    // dots over a cover need their own layer on top; the rest stay behind the text
    const top = covers ? cv.cloneNode() : null, EDGE = 84; // EDGE: how far in from a cover's edge the dots reach, px
    if (top) { top.classList.add("over"); home.appendChild(top); }
    const tctx = top?.getContext("2d"); let rects = [], rectAt = 0;
    const measure = () => {
      const h = home.getBoundingClientRect();
      rects = [...home.querySelectorAll(covers)].map((el) => { const b = el.getBoundingClientRect(); return { l: b.left - h.left, t: b.top - h.top, r: b.right - h.left, b: b.bottom - h.top }; });
    };
    const ctx = cv.getContext("2d"), CELL = 28, MAXA = 0.68; // was .55; a touch more saturated (bob 2026-12-13)
    let W = 0, H = 0, DPR = 1, dots = [], cols = [];
    const size = () => {
      const r = home.getBoundingClientRect(); W = r.width; H = r.height; DPR = Math.min(2, devicePixelRatio || 1);
      cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      if (top) { top.width = cv.width; top.height = cv.height; tctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
      const cs = getComputedStyle(document.documentElement);
      cols = ["--d-1", "--d-2", "--d-3", "--d-4"].map((v) => cs.getPropertyValue(v).trim() || "#888");
      dots = [];
      for (let y = 0; y < H; y += CELL) for (let x = 0; x < W; x += CELL)
        dots.push({ x: x + CELL / 2, y: y + CELL / 2, a: 0, c: Math.floor(Math.random() * 4), ph: Math.random() * 6.28, s: 1 }); // even grid (bob liked the grid)
    };
    size(); addEventListener("resize", size);
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => setTimeout(size, 30));
    let mx = -999, my = -999, lx = null, ly = null, energy = 0, beat = 0, last = performance.now();
    let cx = null, cy = null;
    const track = (el) => {
      if (avoid && el?.closest?.(avoid)) { mx = my = -999; lx = ly = null; return; }
      const r = home.getBoundingClientRect(); mx = cx - r.left; my = cy - r.top;
      if (lx !== null) energy = Math.min(1, energy + Math.hypot(mx - lx, my - ly) / 300);
      lx = mx; ly = my;
    };
    home.addEventListener("pointermove", (e) => { cx = e.clientX; cy = e.clientY; track(e.target); });
    // on a scrolling page the dots keep following the mouse while the page moves under it
    const onScroll = () => { if (!cv.isConnected) removeEventListener("scroll", onScroll, true); else if (cx !== null) track(document.elementFromPoint(cx, cy)); };
    if (covers) addEventListener("scroll", onScroll, { passive: true, capture: true }); // capture: the screen scrolls, not the window
    home.addEventListener("pointerleave", () => { cx = cy = lx = ly = null; mx = my = -999; });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = (now) => {
      if (!cv.isConnected) { removeEventListener("resize", size); return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now; energy *= Math.pow(0.3, dt);
      beat += dt * (1.2 + energy * 7); // breathes faster the faster the mouse moves
      const depth = calm ? 0 : 0.12 + energy * 0.45, R = 52 + energy * 58; // a tight round patch (bob: thinner)
      const rest = 1 - energy; // 1 when the mouse sits still: dots there are drawn a bit bigger, ~40% (bob 2026-12-30: were too tiny)
      ctx.clearRect(0, 0, W, H); tctx?.clearRect(0, 0, W, H);
      if (covers && cx !== null && now - rectAt > 300) { rectAt = now; measure(); }
      for (const g of dots) {
        const d = Math.hypot(g.x - mx, g.y - my);
        let target = 0;
        if (d < R) { const f = 1 - d / R; target = f * f * (3 - 2 * f) * (0.45 + 0.55 * energy); }
        g.a += (target - g.a) * (target > g.a ? 0.22 : 0.05);
        if (g.a < 0.01) continue;
        const on = rects.find((q) => g.x > q.l && g.x < q.r && g.y > q.t && g.y < q.b), c = on ? tctx : ctx;
        let k = 1; // 1 at the cover's edge, 0 once EDGE px in
        if (on) { k = 1 - Math.min(g.x - on.l, on.r - g.x, g.y - on.t, on.b - g.y) / EDGE; if (k <= 0) continue; k = k * (2 - k); }
        const br = 1 + depth * Math.sin(beat + g.ph);
        c.globalAlpha = Math.min(1, g.a * MAXA * (0.8 + 0.2 * br)) * k; c.fillStyle = cols[g.c];
        c.beginPath(); c.arc(g.x, g.y, Math.max(0.4, (1.2 + g.a * 2.4 + rest * (0.4 + g.a * 1.2)) * g.s * br), 0, 6.2832); c.fill();
      }
      ctx.globalAlpha = 1; requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  function girlByI(cv) {
    const sp = [...document.querySelectorAll(".cover2 .nm > span, .op-name .nm > span")].pop(); if (!sp) return;
    const wrap = document.createElement("div"); wrap.className = "gi-wrap"; wrap.setAttribute("aria-hidden", "true");
    const slide = document.createElement("div"); slide.className = "gi-slide";
    cv.dataset.thick = cv.dataset.small ? "1" : "2"; // small one-page girl: thin lines so her face stays open (4 clogged it, bob 2026-12-27); bolder lines at this small size (bob 2026-12-08)
    slide.appendChild(cv); wrap.appendChild(slide); sp.appendChild(wrap); sp.classList.add("has-girl");
    const place = () => {
      if (!wrap.isConnected) { removeEventListener("resize", place); return; }
      const tn = [...sp.childNodes].find((n) => n.nodeType === 3); if (!tn || !tn.length) return;
      const r = document.createRange(); r.setStart(tn, tn.length - 1); r.setEnd(tn, tn.length);
      const ir = r.getBoundingClientRect(), sr = sp.getBoundingClientRect(), fs = parseFloat(getComputedStyle(sp).fontSize);
      const m = document.createElement("span"); m.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
      sp.insertBefore(m, wrap); const base = m.getBoundingClientRect().top; m.remove();
      const gh = fs * 0.72 * 2, gw = gh * 1119 / 1160, vis = gh * 0.55; // she is 2x the cap height; her lower 45% sits below the baseline, hidden
      const left = ir.right + fs * 0.02 - sr.left;
      Object.assign(wrap.style, { left: left + "px", top: (base - vis - sr.top) + "px", width: (gw * 0.67 + 24) + "px", height: vis + "px" });
      Object.assign(slide.style, { left: (-gw * 0.33) + "px", width: gw + "px", height: gh + "px" });
    };
    place(); document.fonts?.ready.then(place); addEventListener("resize", place);
  }

  function peekGirl(cv) {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      // data-small (one-page home): drawn big off screen, then scaled down in steps so the lines stay smooth at that size
      const small = !!cv.dataset.small, k = devicePixelRatio >= 1.5 ? 5 : 9, vw = small ? Math.round(w / k) : w, vh = small ? Math.round(h / k) : h;
      cv.width = vw; cv.height = vh;
      const o = document.createElement("canvas"); o.width = w; o.height = h;
      const oc = o.getContext("2d"); oc.drawImage(img, 0, 0);
      const src = oc.getImageData(0, 0, w, h).data;
      const layer = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
      const body = layer(), arm = layer();
      const rgb = (v) => { const x = String(v).trim();
        if (x[0] === "#") return [1, 3, 5].map((k) => parseInt(x.slice(k, k + 2), 16) || 0);
        return (x.match(/\d+/g) || [0, 0, 0]).slice(0, 3).map(Number); };
      const paintLayers = () => {
        const cs = getComputedStyle(cv), ink = rgb(cs.color), hl = rgb(cs.getPropertyValue("--pg-hl") || "#fff");
        const rainbow = ["--d-1", "--d-2", "--d-3", "--d-4"].map((v) => rgb(cs.getPropertyValue(v) || "#888"));
        const bd = body.getContext("2d").createImageData(w, h), ad = arm.getContext("2d").createImageData(w, h);
        for (let j = 0; j < src.length; j += 4) {
          const a = src[j + 3]; if (!a) continue;
          const g = src[j + 1], isDot = g > 200, isArm = g > 100 && g <= 200, b = src[j + 2] / 255;
          let c = isDot ? rainbow[(Math.max(1, src[j]) - 1) % 4] : ink;
          c = [0, 1, 2].map((k) => c[k] + (hl[k] - c[k]) * b);
          const t = isArm ? ad.data : bd.data;
          t[j] = c[0]; t[j + 1] = c[1]; t[j + 2] = c[2]; t[j + 3] = a;
        }
        body.getContext("2d").putImageData(bd, 0, 0); arm.getContext("2d").putImageData(ad, 0, 0);
      };
      const big = small ? layer() : cv, half = small ? layer() : null, ctx = big.getContext("2d"), px = 0.25 * w, py = 0.4886 * h; // pivot where the arm meets her side
      const draw = (deg) => {
        // data-thick (image px) stamps each layer around a small ring so the lines read bolder when she is drawn small
        const T = +cv.dataset.thick || 0, offs = T ? [[0, 0], ...Array.from({ length: 12 }, (_, k) => [T * Math.cos(k * Math.PI / 6), T * Math.sin(k * Math.PI / 6)])] : [[0, 0]];
        const stamp = (lay) => { for (let k = offs.length - 1; k >= 0; k--) ctx.drawImage(lay, offs[k][0], offs[k][1]); };
        ctx.clearRect(0, 0, w, h); stamp(body);
        ctx.save(); ctx.translate(px, py); ctx.rotate((deg * Math.PI) / 180); ctx.translate(-px, -py); stamp(arm); ctx.restore();
        if (small) { const hx = half.getContext("2d"), out = cv.getContext("2d");
          hx.clearRect(0, 0, w, h); hx.drawImage(big, 0, 0, w / 2, h / 2); hx.globalCompositeOperation = "copy"; hx.drawImage(half, 0, 0, w / 2, h / 2, 0, 0, w / 4, h / 4); hx.globalCompositeOperation = "source-over";
          out.clearRect(0, 0, vw, vh); out.drawImage(half, 0, 0, w / 4, h / 4, 0, 0, vw, vh); }
      };
      paintLayers(); draw(0);
      matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => setTimeout(() => { paintLayers(); draw(0); }, 30));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // two small waves (about 1.4s), then a longer pause; eased in and out so it never snaps (toned down 2026-11-23)
      const t0 = performance.now() + 2300; // after the fade-in (CSS girl-swoop, .35s + 1.8s)
      const step = (now) => {
        if (!cv.isConnected) return;
        const t = ((now - t0) / 1000) % 7;
        const env = t > 0 && t < 1.4 ? Math.sin((Math.PI * t) / 1.4) : 0;
        draw(-4 * env * Math.sin((2 * Math.PI * t) / 0.7));
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    img.src = cv.dataset.src;
  }
  // floorplan flip (Statler before plan). 2026-11-28 (bob): on every device it flips to my notes on its own once it scrolls into view,
  // and turns back when scrolled away so it plays again. Click, tap, Enter or Space still toggle it.
  const planSet = (f, on) => { f.classList.toggle("flipped", on); f.setAttribute("aria-pressed", on); f.closest("figure")?.classList.toggle("pf-on", on); };
  const planFlip = (f) => { f._manual = true; clearTimeout(f._t); planSet(f, !f.classList.contains("flipped")); };
  document.addEventListener("click", (e) => { const f = e.target.closest && e.target.closest(".plan-flip, .pf-hint"); if (f) planFlip(f.classList.contains("pf-hint") ? f.closest("figure").querySelector(".plan-flip") : f); });
  function planAuto() {
    const plans = document.querySelectorAll(".plan-flip");
    const verb = matchMedia("(hover: hover) and (pointer: fine)").matches ? "Click" : "Tap";
    plans.forEach((f) => { const fig = f.closest("figure"); const a = fig?.querySelector(".pf-a"), b = fig?.querySelector(".pf-b");
      if (a && b) { a.textContent = "↻ " + verb + " to see my notes"; b.textContent = "↻ My notes. " + verb + " to flip back"; } });
    if (!("IntersectionObserver" in window) || !plans.length) return;
    // show the clean plan for a beat once it is mostly on screen, then turn it to my notes; reset when it scrolls away
    const io = new IntersectionObserver((es) => es.forEach((en) => { const f = en.target; if (f._manual) return;
      clearTimeout(f._t);
      if (en.intersectionRatio >= 0.6) f._t = setTimeout(() => { if (!f._manual) planSet(f, true); }, f.querySelector(".draw-cv") ? DRAW_WAIT + DRAW_MS + 1400 : 900);
      else if (en.intersectionRatio < 0.15) planSet(f, false);
    }), { threshold: [0, 0.15, 0.6] });
    plans.forEach((f) => io.observe(f));
  }
  // self-drawing plan arrows (Statler, 2026-11-30). The arrows are cut out of the plan into their own layer; a second
  // image holds, for every arrow pixel, how far along the strokes it is from the start (0-255). Revealing pixels in that
  // order makes the hand-drawn arrows sprawl out from the start and draw themselves. Replays each time it scrolls back in.
  const DRAW_MS = 1300, DRAW_WAIT = 250; // was 2400/600, bob wanted the arrows faster (2026-12-01)
  function drawAuto() {
    const cvs = document.querySelectorAll("canvas.draw-cv");
    if (!cvs.length) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
    const prep = (cv) => cv._p || (cv._p = Promise.all([load(cv.dataset.layer), load(cv.dataset.dist)]).then(([L, D]) => {
      const w = L.naturalWidth, h = L.naturalHeight; cv.width = w; cv.height = h;
      const t = document.createElement("canvas"); t.width = w; t.height = h; const c = t.getContext("2d", { willReadFrequently: true });
      c.drawImage(L, 0, 0); const lay = c.getImageData(0, 0, w, h).data;
      c.clearRect(0, 0, w, h); c.drawImage(D, 0, 0, w, h); const dd = c.getImageData(0, 0, w, h).data;
      const lv = Array.from({ length: 256 }, () => []);
      for (let i = 0, n = w * h; i < n; i++) if (lay[i * 4 + 3] && dd[i * 4]) lv[dd[i * 4]].push(i);
      cv._s = { w, h, lay, lv, ctx: cv.getContext("2d") };
    }));
    const reset = (cv) => { cancelAnimationFrame(cv._raf); cv._on = false; if (cv._s) cv._s.ctx.clearRect(0, 0, cv._s.w, cv._s.h); };
    const play = (cv) => prep(cv).then(() => {
      const S = cv._s; reset(cv); cv._on = true;
      const out = S.ctx.createImageData(S.w, S.h), o = out.data; let done = 0; const t0 = performance.now();
      const step = (now) => {
        const k = still ? 1 : Math.min(1, (now - t0) / DRAW_MS), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const upto = Math.round(e * 255);
        let x0 = S.w, y0 = S.h, x1 = -1, y1 = -1;
        for (let l = done + 1; l <= upto; l++) for (const i of S.lv[l]) {
          const j = i * 4; o[j] = S.lay[j]; o[j + 1] = S.lay[j + 1]; o[j + 2] = S.lay[j + 2]; o[j + 3] = S.lay[j + 3];
          const x = i % S.w, y = (i / S.w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
        done = upto;
        if (x1 >= 0) S.ctx.putImageData(out, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
        if (k < 1 && cv._on) cv._raf = requestAnimationFrame(step);
      };
      cv._raf = requestAnimationFrame(step);
    }).catch(() => {});
    if (!("IntersectionObserver" in window)) { cvs.forEach(play); return; }
    const io = new IntersectionObserver((es) => es.forEach((en) => { const cv = en.target;
      // wait for the section's slide-in to settle before drawing
      if (en.intersectionRatio >= 0.55) { if (!cv._on && !cv._t) cv._t = setTimeout(() => { cv._t = 0; play(cv); }, DRAW_WAIT); }
      else if (en.intersectionRatio < 0.1) { clearTimeout(cv._t); cv._t = 0; reset(cv); }
    }), { threshold: [0, 0.1, 0.55] });
    cvs.forEach((cv) => { cv._play = () => play(cv); prep(cv); io.observe(cv); });
  }
  // scroll-play videos (Statler flythrough, 2026-11-30): start from the beginning each time they scroll into view, pause when they leave
  // Go For It swipe note: draw the arrow + slide the text in once the note is well inside the viewport
  // jump-to-prototype (2026-12-10): while the page glides down, reveal animations are held back so they still play
  // when someone scrolls back up. Each reveal registers a hook that re-checks what is on screen once the glide ends.
  let JUMPING = false; const jumpHooks = [];
  function startJump(top) {
    JUMPING = true; let done = false;
    const end = () => { if (done) return; done = true; JUMPING = false; removeEventListener("scrollend", onEnd); jumpHooks.forEach((f) => f()); };
    // only the scrollend that lands on the target counts (an earlier scroll can still be settling)
    const onEnd = () => { if (Math.abs(scrollY - Math.min(top, document.documentElement.scrollHeight - innerHeight)) < 6) end(); };
    if ("onscrollend" in window) addEventListener("scrollend", onEnd);
    setTimeout(end, 3000);
  }
  function swipeNote() {
    const els = document.querySelectorAll(".swn, .has-arrows, .has-tiles");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("go")); return; }
    const io = new IntersectionObserver((es) => { if (JUMPING) return; es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("go"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -15% 0px", threshold: 0.35 });
    els.forEach((e) => io.observe(e));
    jumpHooks.push(() => els.forEach((e) => { if (!e.classList.contains("go")) { io.unobserve(e); io.observe(e); } }));
  }
  // notebox swipe (Hexchange 2026-12-26): the box slides in from the left only once the section above it has been
  // scrolled past into view and the box itself comes on screen; its video (data-wait) starts playing as it lands
  function nbxSwipe() {
    document.querySelectorAll(".nbx-swipe").forEach((box) => {
      const item = box.closest(".grp-item") || box; const prev = item.previousElementSibling;
      const show = () => { box.classList.add("go"); const v = box.querySelector("video[data-wait]"); if (v) { v.currentTime = 0; setTimeout(() => v.play().catch(() => {}), 350); } };
      if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { show(); return; }
      let prevSeen = !prev, inView = false;
      const check = () => { if (prevSeen && inView && !box.classList.contains("go")) show(); };
      if (prev) { const po = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { prevSeen = true; po.disconnect(); check(); } }), { threshold: 0.4 }); po.observe(prev); }
      const io = new IntersectionObserver((es) => es.forEach((e) => { inView = e.isIntersecting; check(); }), { rootMargin: "0px 0px -12% 0px", threshold: 0.3 });
      io.observe(box);
    });
  }
  function videoAuto() {
    const vids = document.querySelectorAll("video[data-scrollplay]");
    vids.forEach((v) => { v.playbackRate = +v.dataset.rate || 1; v.addEventListener("loadedmetadata", () => { v.playbackRate = +v.dataset.rate || 1; }); });
    if (!("IntersectionObserver" in window) || !vids.length) return;
    const io = new IntersectionObserver((es) => es.forEach((en) => { const v = en.target;
      if (en.intersectionRatio >= 0.5) { if (!v._in) { v._in = true; v.currentTime = 0; v.playbackRate = +v.dataset.rate || 1; v.play().catch(() => {}); } }
      else if (en.intersectionRatio < 0.1 && v._in) { v._in = false; v.pause(); }
    }), { threshold: [0, 0.1, 0.5] });
    vids.forEach((v) => io.observe(v));
  }
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("plan-flip")) { e.preventDefault(); planFlip(e.target); } });
  // flip cards: tap to flip on touch screens (hover and keyboard focus are handled in CSS)
  document.addEventListener("click", (e) => {
    const f = e.target.closest && e.target.closest(".flip");
    if (f && !e.target.closest("a") && matchMedia("(hover: none)").matches) f.classList.toggle("flipped");
  });
  // 2026-12-13 (bob): a hint that the My Communities cards flip. When a board scrolls into view, its first card tips
  // partway over and settles back (CSS .pinned.flip-hint, the whole card), and plays again each time the board comes back on screen.
  // Hover (desktop) and tap (phones) still turn a card all the way. FLIP_PEEK = false turns the hint off.
  const FLIP_PEEK = true, PEEK_WAIT = 700;
  function flipAuto() {
    const cards = [...document.querySelectorAll(".pins.flips")].map((g) => g.querySelector(".flip")).filter(Boolean);
    if (!FLIP_PEEK || !cards.length || !("IntersectionObserver" in window)) return;
    // on the home swipe the About screen can sit invisibly on screen (faded out) before it is the current one, so only count it once current
    const live = (f) => { const ph = f.closest(".phase"); return !ph || ph.classList.contains("is-cur"); };
    const peek = (f) => { if (f.classList.contains("flipped") || f.matches(":hover")) return;
      const c = f.closest(".pinned") || f; c.classList.remove("flip-hint"); void c.offsetWidth; c.classList.add("flip-hint"); };
    cards.forEach((f) => { const c = f.closest(".pinned") || f; c.addEventListener("animationend", (e) => { if (e.target === c) c.classList.remove("flip-hint"); }); });
    const io = new IntersectionObserver((es) => es.forEach((en) => { const f = en.target;
      clearTimeout(f._t);
      if (en.intersectionRatio >= 0.6 && live(f) && !f._peeked) { f._peeked = true; const img = f.querySelector(".flip-front img");
        // wait for the photo to load first (it is lazy loaded), so the tip shows the picture, not an empty frame
        const go = () => { clearTimeout(f._t); f._t = setTimeout(() => peek(f), PEEK_WAIT); };
        if (img && !img.complete) img.addEventListener("load", go, { once: true }); else go(); }
      else if (!en.isIntersecting) f._peeked = false;
    }), { threshold: [0, 0.6] });
    cards.forEach((f) => io.observe(f));
    // when the About screen becomes (or stops being) the current one, look again
    new Set(cards.map((f) => f.closest(".phase")).filter(Boolean)).forEach((ph) => {
      let was = ph.classList.contains("is-cur");
      new MutationObserver(() => { const now = ph.classList.contains("is-cur"); if (now === was) return; was = now;
        cards.filter((f) => ph.contains(f)).forEach((f) => { clearTimeout(f._t); f._peeked = false; io.unobserve(f); io.observe(f); });
      }).observe(ph, { attributes: true, attributeFilter: ["class"] });
    });
  }
  // lightbox for tiles: click a tile to see the whole piece; click anywhere or press Esc to close
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".art-btn");
    if (!t) return;
    const box = document.createElement("div");
    box.className = "lightbox" + (t.dataset.plain != null ? " plain" : ""); // plain: upright sans caption (no italics)
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", t.dataset.title || "Artwork");
    box.innerHTML = `<figure><img src="${t.dataset.full}" alt="${t.dataset.title || ""}">${t.dataset.title ? `<figcaption>${t.dataset.title}</figcaption>` : ""}</figure><button class="lb-x" type="button" aria-label="Close">×</button>`;
    const close = () => { box.classList.remove("on"); setTimeout(() => box.remove(), 250); document.removeEventListener("keydown", esc); t.focus(); };
    const esc = (k) => { if (k.key === "Escape") close(); };
    box.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add("on"));
    box.querySelector(".lb-x").focus();
  });
  window.__ph = (el) => {
    const box = el.parentElement;
    box.outerHTML = ph(el.getAttribute("src"), el.dataset.ratio, el.dataset.label);
  };
  const isPlaceholder = (t) => /^\[.*\]$/.test(String(t || "").trim());
  // **bold** and *italic* in content text (bob 2026-12-01)
  const md = (h) => h.replace(/\+\+\*\*([^*]+)\*\*\+\+/g, '<b class="ind">$1</b>').replace(/__\*\*([^*]+)\*\*__/g, '<b class="ul">$1</b>').replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
  const txt = (t) => `<span${isPlaceholder(t) ? ' class="muted"' : ""}>${md(esc(t))}</span>`;

  // ---------- chrome ----------
  // Same bar as the overview screens (brand left, plain mono links right), kept on screen while the page scrolls
  // the doodle peeks out from behind the left end of the menu on every page but the home screen, and waves when the menu is hovered (bob 2026-12-28)
  const MENU_GIRL = false; // off for now, bob may bring her back (2026-12-29)
  const menuGirl = !MENU_GIRL ? "" : `<span class="menu-girl" aria-hidden="true"><span class="mg-in"><i class="mg-body"></i><i class="mg-arm"></i></span></span>`;
  function header(active) {
    const tab = (id, label) => `<a href="#${id}"${active === id ? ' class="on" aria-current="page"' : ""}>${label}</a>`;
    return `<header class="ph-bar is-page"><a class="brand" href="#" data-home="0">${esc(S.name)}</a>
      <nav class="mono" aria-label="Sections">${tab("digital", esc(S.tabs.digital.label))}${tab("physical", esc(S.tabs.physical.label))}${tab("about", "About")}${menuGirl}</nav></header>`;
  }
  const footer = () => `<footer><div class="wrap mono muted">
    <span>${esc(S.name)} · ${esc(S.role)}</span><span>${esc(S.email)}</span></div></footer>`;

  // ---------- views ----------
  function indexList(tabId) {
    return S.tabs[tabId].projects.filter((s) => PROJECTS[s]).map((s) => {
      const p = PROJECTS[s];
      // "locked": shown as In progress, not clickable
      const tag = p.locked ? "span" : "a";
      return `<li${p.locked ? ' class="locked"' : ""}><${tag} ${p.locked ? 'aria-disabled="true"' : `href="#${p.slug}"`} data-cover="${esc(p.cover?.src || "")}" data-ratio="${esc(p.cover?.ratio || "16/10")}">
        <span class="t"><canvas class="seal" data-seal="${esc(p.slug)}" aria-hidden="true"></canvas>${esc(p.title)}</span><span class="k mono muted">${esc(p.kicker)}</span>
        <span class="y mono muted">${p.locked ? "In progress" : esc(p.year)}</span><span class="arrow">${p.locked ? "" : "→"}</span></${tag}></li>`;
    }).join("");
  }

  // ---------- collections: one Art & Making card that opens a page of several projects, like a folder (bob, 2026-12-13) ----------
  // A collection is a project file with "items" (slugs). Each item's own file sets parent: "<collection slug>".
  const kids = (p) => (p.items || []).map((k) => PROJECTS[k]).filter(Boolean);
  function collPage(p) {
    const ks = kids(p);
    return header(p.tab) + `<main class="view project-view coll-view">
      <section class="wrap p-head"><a class="crumb mono muted" href="#${p.tab}">← ${esc(S.tabs[p.tab].label)}</a>
        <span class="mono muted">${esc(p.kicker)}</span>
        <div class="p-intro"><div class="p-title"><span class="dot p-dot" aria-hidden="true"></span><h1>${esc(p.title)}</h1></div>${p.summary ? `<p class="summary">${txt(p.summary)}</p>` : ""}</div></section>
      <section class="wrap"><div class="c-files">${ks.map((k, i) => `<a class="c-file" href="#${k.slug}"><div class="c-img"><img src="${esc(k.cover?.src || "")}" alt="${esc(k.title)}"></div>
        <div class="c-meta"><span class="mono muted">${String(i + 1).padStart(2, "0")}</span><b>${esc(k.title)}</b><span class="mono muted">${esc(k.kicker)} · ${esc(k.year)}</span><span class="c-go mono">Open →</span></div></a>`).join("")}</div></section>
      <section class="wrap proj-end"><a class="back-all" href="#${p.tab}"><span class="mono muted">Done with this one?</span><span class="t">← Back</span></a></section>
    </main>` + footer();
  }

  // Home is a stack of full-screen phases: cover → Design → Art & Making. Each swipe/scroll swooshes to the next,
  // and one more past Art & Making goes to the About page.
  let homePhase = 0;
  const FEAT_IMG_ONLY = true; // Design screen shows cover images only (bob, 2026-11-30)
  function home() {
    const parts = S.name.trim().split(" ");
    const last = parts.length > 1 ? parts.pop() : "";
    // Art & Making cards get the same white title + details over the photo as Statler/MakerHub (bob 2026-12-08); the text under them is hidden by CSS
    const card = (p) => `<a class="pcard" href="#${p.slug}"><div class="pc-img"><img src="${esc(p.cover?.src || "")}" alt="${esc(p.title)} cover" loading="lazy">${FEAT_IMG_ONLY ? `<div class="ov" aria-hidden="true"><b>${esc(p.label || p.title)}</b><span>${esc(p.tags || p.kicker).replace(/\n/g, " · ")}</span></div>` : ""}</div>
        <div class="pc-meta"><b>${esc(p.title)}</b><span class="mono muted">${esc(p.year)}</span></div>
        <span class="mono muted pc-k">${esc(p.kicker)}</span></a>`;
    // Design screen: Go For It as the big featured piece, the other two side by side underneath.
    // Each shows only its details (tags · year), and Go For It fades in first.
    const featured = (id, n) => {
      const t = S.tabs[id], list = t.projects.map((s) => PROJECTS[s]).filter((p) => p && !p.locked);
      const [hero, ...rest] = list;
      const img = (p, extra = "") => `<div class="pc-img">${p.cover?.live ? liveCover(p.cover) : `<img src="${esc(p.cover?.src || "")}" alt="${esc(p.title)} cover">`}${extra}</div>`;
      // white title + details on a light fade over the photo (Statler, MakerHub); Go For It's cover already has its name (E6, bob 2026-11-30)
      const ov = (p) => FEAT_IMG_ONLY ? `<div class="ov" aria-hidden="true"><b>${esc(p.label || p.title)}</b><span>${esc(p.tags || p.kicker).replace(/\n/g, " · ")}</span></div>` : "";
      const det = (p) => `<span class="mono muted">${esc(p.tags || p.kicker).replace(/\n/g, "<br>")}${p.noYearDot ? " " : " · "}${esc(p.year)}</span>`;
      // 2026-11-30 (bob, option A): covers only. Titles/details stay in the markup but are hidden by .imgonly;
      // a small label shows on hover (always on phones). Set FEAT_IMG_ONLY = false to bring the text back.
      const hl = (p) => FEAT_IMG_ONLY ? `<span class="hl">${esc(p.label || p.title)}<em>View →</em></span>` : "";
      return `<section class="phase ph-work ph-${id}" aria-label="${esc(t.label)}"><div class="ph-in feat${FEAT_IMG_ONLY ? " imgonly" : ""}">
        <div class="ph-head" style="--o:0"><h2>${esc(t.label)}</h2>${t.blurb ? `<p>${esc(t.blurb)}</p>` : ""}<span class="mono muted">0${n} / 02</span></div>
        <a class="f-hero" href="#${hero.slug}" style="--o:0">${img(hero)}<div class="f-txt">
          <h3>${esc(hero.title)}</h3>${det(hero)}<span class="cta mono"><i>→</i>View case study</span></div>${hl(hero)}</a>
        <div class="f-row">${rest.map((p, k) => `<a class="f-sm" href="#${p.slug}" style="--o:${k + 1}">${img(p, ov(p))}<div>
          <h4>${esc(p.title)}</h4>${det(p)}</div>${hl(p)}</a>`).join("")}</div>
      </div></section>`;
    };
    const phase = (id, n) => {
      const t = S.tabs[id], list = t.projects.map((s) => PROJECTS[s]).filter((p) => p && !p.locked);
      const head = (cls) => `<div class="ph-head${cls}"><h2>${esc(t.label)}</h2><p>${esc(t.blurb)}</p><span class="mono muted">0${n} / 02</span></div>`;
      // an odd number of projects: the title takes the first (top-left) cell of the grid instead of sitting on top
      const inCell = list.length % 2 === 1;
      return `<section class="phase ph-work ph-${id}" aria-label="${esc(t.label)}"><div class="ph-in">
        ${inCell ? "" : head("")}
        <div class="pgrid">${inCell ? head(" cell") : ""}${list.map(card).join("")}</div></div></section>`;
    };
    return `<main class="view phases">
      <section class="phase home cover2" aria-label="Cover">
        <canvas class="streams" id="streams" aria-hidden="true"></canvas>
        <nav class="cover-nav mono" aria-label="Sections"><a href="#digital" data-go="1">Work</a><a href="#about" data-go="3">About</a></nav>
        <div class="hero">
          <h1 class="name"><span class="hi">Hi, I'm</span><span class="nm">${parts.map((w) => `<span>${esc(w)}</span>`).join("")}${last ? `<span>${esc(last)}</span>` : ""}</span></h1>
          <p class="tagline">${txt(S.tagline)}</p>
          <div class="facts"><span class="dot"></span>${esc(S.school)}</div>
        </div>
        <a class="scroll-cue mono" href="#" data-go="1"><i></i>Scroll to see my work</a>
        ${COVER_GIRL ? `<canvas class="peek-girl" data-src="assets/girl-draw.png?v=202611231210d" aria-hidden="true"></canvas>` : ""}
      </section>
      ${featured("digital", 1)}
      ${phase("physical", 2)}
      <section class="phase ph-about" aria-label="About">${aboutBody()}${footer()}</section>
      <div class="ph-bar"><a class="brand" href="#" data-go="0">${esc(S.name)}</a>
        <nav class="mono" aria-label="Sections"><a href="#digital" data-go="1">${esc(S.tabs.digital.label)}</a><a href="#physical" data-go="2">${esc(S.tabs.physical.label)}</a><a href="#about" data-go="3">About</a>${menuGirl}</nav></div>
      <nav class="ph-dots" aria-label="Screens">${["Cover", S.tabs.digital.label, S.tabs.physical.label, "About"].map((l, k) => `<a href="#" data-go="${k}" aria-label="${esc(l)}"><i></i><span class="mono">${esc(l)}</span></a>`).join("")}</nav>
    </main>`;
  }

  // Hexchange app cover (phone on a pale teal ombre): used on the home card and at the top of the Hexchange page. hexCover() animates it.
  // The ring around "Hold", drawn exactly over the one in the home screen picture so it can fill up (hexCover()).
  const HOLD_RING = `<svg class="op-hold" viewBox="0 0 236 236" aria-hidden="true"><path pathLength="600" d="M22.96,118 Q22.96,111.14 26.92,104.28 L60.58,45.98 Q68.5,32.26 84.34,32.26 L151.66,32.26 Q167.5,32.26 175.42,45.98 L209.08,104.28 Q217,118 209.08,131.72 L175.42,190.02 Q167.5,203.74 151.66,203.74 L84.34,203.74 Q68.5,203.74 60.58,190.02 L26.92,131.72 Q22.96,124.86 22.96,118"/></svg>`;
  const hexPic = () => `<div class="op-ph"><div class="op-scr"><div class="op-strip">${["hexchange-home-7", "hexchange-4", "hexchange-reflect-7", "hexchange-home-7"].map((f) => `<img src="assets/home/${f}.jpg" alt="">`).join("")}${HOLD_RING}</div></div></div>`;

  // ---------- one-page home (ONE_PAGE) ----------
  // Covers carry no text of their own: app screens on a soft ombre, or the render. White title fades in on hover, always on where there is no hover.
  function onePage() {
    const parts = S.name.trim().split(" "), last = parts.length > 1 ? parts.pop() : "";
    const pic = {
      "gamify-the-mundane": ["gfi", ["l", "m", "r"].map((c, k) => `<div class="op-ph ${c}">${c === "m" ? `<div class="op-deck"><img src="assets/home/gfi-2-base-c.jpg" alt="">${[3, 2, 1].map((n) => `<div class="op-dare" data-n="${n}"><img src="assets/home/gfi-dare-c${n}.webp" alt=""><i class="x"></i></div>`).join("")}</div>` : `<img src="assets/home/gfi-${k + 1}c.jpg" alt="">`}</div>`).join("")],
      "hexchange": ["hex", hexPic()],
      "statler-hotel-redesign": ["photo op-stl", STL_PIC]
    };
    const card = (p) => { const [cls, inner] = pic[p.slug] || ["photo", `<img src="${esc(p.cover?.src || "")}" alt="">`];
      return `<a class="op-card op-${cls}" href="#${p.slug}"><div class="op-pic">${inner}</div><div class="op-ov"><b>${esc(p.label || p.title)}</b><span>${esc(p.tags || p.kicker).replace(/\n/g, " · ").replace(/^[^·]+(?= ·)/, "<strong>$&</strong>")}</span></div></a>`; }; // first part (what it is) in bold, tools after it lighter
    // Art & Making and About are the same screens as the old swipe home; scrolling past the last project swipes on to them
    // (phases() lets a tall screen scroll to its end first). A <template> is inert, so the old covers don't download.
    const t = document.createElement("template"); t.innerHTML = home();
    const old = (c) => t.content.querySelector(c).outerHTML;
    const tabs = [["digital", S.tabs.digital.label], ["physical", S.tabs.physical.label], ["about", "About"]];
    return `<main class="view phases">
      <section class="phase ph-one" aria-label="${esc(S.tabs.digital.label)}"><div class="op-page"><div class="op-main">
      <section class="op-top" aria-label="Intro">
        <h1 class="op-name"><span class="hi">Hi, I'm</span><span class="nm">${parts.map((w) => `<span>${esc(w)}</span>`).join("")}${last ? `<span>${esc(last)}</span>` : ""}</span></h1>
        <p class="op-tag">${txt(S.tagline)}</p><p class="op-facts"><i></i>${esc(S.school)}</p>
        ${COVER_GIRL ? `<canvas class="peek-girl" data-small="1" data-src="assets/girl-draw.png?v=202611231210d" aria-hidden="true"></canvas>` : ""}
      </section>
      <section class="op-grid" aria-label="${esc(S.tabs.digital.label)}">${S.tabs.digital.projects.map((s) => PROJECTS[s]).filter((p) => p && !p.locked).map(card).join("")}</section>
      <a class="op-next" href="#physical" data-go="1">Scroll down for ${esc(S.tabs.physical.label)}<i aria-hidden="true">↓</i></a>
    </div></div></section>
      ${old(".ph-physical")}
      ${old(".ph-about")}
      <div class="ph-bar"><a class="brand" href="#" data-go="0">${esc(S.name)}</a>
        <nav class="mono" aria-label="Sections">${tabs.map(([k, l], n) => `<a href="#${k}" data-go="${n}"${n === homePhase ? ' class="on"' : ""}>${esc(l)}</a>`).join("")}${menuGirl}</nav></div>
      <nav class="ph-dots" aria-label="Screens">${tabs.map(([k, l], n) => `<a href="#${k}" data-go="${n}" aria-label="${esc(l)}"><i></i><span class="mono">${esc(l)}</span></a>`).join("")}</nav>
    </main>`;
  }
  // Hexchange cover: hovering walks through the app (home > Speak > Reflect, looping); at rest it sits on home, the Hold screen (bob 2026-12-30, was Speak).
  // Where there is no mouse it plays through once when the cover scrolls into view. (bob 2026-12-27)
  const HEX_STEP = 2800, HEX_FIRST = 1350; // bob wanted it slower (was 1700); HEX_FIRST = the hold ring filling fast (.85s in CSS) before the first slide (bob 2026-12-30)
  // Early wireframes (bob 2026-12-31): the options that weren't picked, in the style of bob's own Go For It Figma wireframes
  // (gray boxes, bold caps, thick black arrows), the same 390 x 844 size as the finished phones.
  const WF_HEX = "M-95.04 0Q-95.04 -6.86 -91.08 -13.72L-57.42 -72.02Q-49.5 -85.74 -33.66 -85.74H33.66Q49.5 -85.74 57.42 -72.02L91.08 -13.72Q99 0 91.08 13.72L57.42 72.02Q49.5 85.74 33.66 85.74H-33.66Q-49.5 85.74 -57.42 72.02L-91.08 13.72Q-95.04 6.86 -95.04 0Z";
  const wf = (inner) => `<svg class="wf" viewBox="0 0 390 844" aria-hidden="true">${inner}</svg>`;
  const wfScr = (x, y, w, h, inner) => `<g transform="translate(${x} ${y})"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="${w * .13}" class="p"/>${inner}</g>`;
  const wfRow = (y, l, r) => `<circle cx="50" cy="${y}" r="22" class="c"/><text x="84" y="${y + 7}">${l}</text><text x="350" y="${y + 7}" text-anchor="end">${r}</text><path d="M28 ${y + 34}H362" class="l"/>`;
  const wfMini = (x, y, t, inner) => wfScr(x, y, 170, 368, `<text x="85" y="62" class="m t" style="font-size:22px">${t}</text>${inner}`);
  const WF = {
    last: () => wf(wfScr(0, 0, 390, 844, `<text x="195" y="92" class="m t">TALK OVER</text><path d="${WF_HEX}" transform="translate(195 186) scale(.64)" class="h"/><text x="195" y="194" class="m u">22 min</text><rect x="24" y="268" width="342" height="226" rx="18" class="b"/>${[[0, 168, 290], [1, 196, 340], [0, 132, 390], [1, 152, 440]].map(([r, w, y]) => `<rect x="${r ? 346 - w : 44}" y="${y}" width="${w}" height="36" rx="18" class="${r ? "g" : "w"}"/>`).join("")}${[["Sophie", 24], ["Elliot", 201]].map(([t, x]) => `<rect x="${x}" y="514" width="165" height="118" rx="18" class="b"/><text x="${x + 20}" y="550" class="u" style="font-size:20px">${t}</text><path d="M${x + 20} 580H${x + 142}M${x + 20} 604H${x + 104}" class="l"/>`).join("")}${wfRow(676, "Remind us", "Daily")}${[["Share", 24], ["Save", 201]].map(([t, x]) => `<rect x="${x}" y="738" width="165" height="62" rx="31" class="g s"/><text x="${x + 82}" y="777" class="m u">${t}</text>`).join("")}`)),
    home: () => wf(wfScr(0, 0, 390, 844, `<text x="195" y="100" class="m t">HEXCHANGE</text>${wfRow(168, "Living room", "On")}<rect x="24" y="240" width="342" height="306" rx="18" class="b"/>${wfRow(596, "Talk 1", "Agreed")}${wfRow(670, "Talk 2", "Paused")}<path d="M3 742H387V792A49 49 0 0 1 338 841H52A49 49 0 0 1 3 792Z" class="b"/><path d="M66 770L46 787V806A5 5 0 0 0 51 811H60V797H72V811H81A5 5 0 0 0 86 806V787Z" class="d r"/><path d="M133 781A21 21 0 1 1 131 796M131 769V782H144M152 779V792L161 798" class="x i"/><path d="${WF_HEX}" transform="translate(238 791) scale(.235)" class="d"/><circle cx="324" cy="780" r="10.5" class="d"/><path d="M304 812A20 18 0 0 1 344 812Z" class="d r"/>`)),
    turn: () => wf(wfScr(0, 0, 390, 844, `<text x="195" y="112" class="m t">TURN TO</text><text x="195" y="154" class="m t">CONNECT</text><rect x="24" y="204" width="342" height="342" rx="18" class="b"/><path d="${WF_HEX}" transform="translate(186 384) scale(1.12)" class="h"/><path d="M252 258A138 138 0 0 1 324 340M301 325L325 344L342 317" class="a"/>${wfRow(596, "Hexchange", "Found")}`)),
    steps: () => wf(`${wfMini(0, 0, "FIND IT", `<rect x="18" y="100" width="134" height="134" rx="10" class="b"/><path d="${WF_HEX}" transform="translate(85 167) scale(.48)" class="h"/><text x="85" y="272" class="m" style="font-size:15px">Searching</text>`)}${wfMini(220, 0, "TURN IT", `<rect x="18" y="100" width="134" height="134" rx="10" class="b"/><path d="${WF_HEX}" transform="translate(79 174) scale(.46)" class="h"/><path d="M112 115A60 60 0 0 1 140 148M129 142L141 151L149 137" class="a" style="stroke-width:4"/>`)}${wfMini(220, 476, "SHARE IT", [122, 172, 222].map((y, n) => `<circle cx="36" cy="${y}" r="14" class="c"/><text x="58" y="${y + 5}" style="font-size:15px"${n ? "" : ` class="u"`}>${n ? "Friend " + "AB"[n - 1] : "USER"}</text><path d="M21 ${y + 24}H149" class="l" style="stroke-width:2.5"/>`).join("") + `<path d="M36 262V286M24 274H48" class="x" style="stroke-width:4"/>`)}<path d="M178 184H212M197 168L213 184L197 200M305 392V452M287 435L305 453L323 435" class="a"/>`)
  };
  const ASK_UI = {
    tap: `<div class="ask-scr"><span class="ask-av">E</span><b class="ask-t">Talk with Elliot</b><p aria-live="polite"></p><button class="ask-btn ask-pill" type="button"></button></div>`,
    turnLofi: `<div class="ask-scr"><button class="ask-btn ask-obj" type="button" aria-label="Turn the Hexchange to ask Elliot to talk"><span><svg viewBox="-118 -118 236 236" aria-hidden="true"><path d="${WF_HEX}"/><circle cx="-54" cy="-31" r="10"/></svg></span></button><svg class="ask-arc" viewBox="0 0 342 306" aria-hidden="true"><path d="M252 46 A112 112 0 0 1 285 108"/><path d="M273 99 L286 110 L294 95"/></svg><p aria-live="polite"></p></div>`,
    turn: `<div class="ask-scr"><button class="ask-btn ask-obj" type="button" aria-label="Turn the Hexchange to ask Elliot to talk"><span><img src="assets/home/hexchange-white.webp" alt="" draggable="false"><i></i></span></button><svg class="ask-arc" viewBox="0 0 342 306" aria-hidden="true"><path d="M252 46 A112 112 0 0 1 285 108"/><path d="M273 99 L286 110 L294 95"/></svg><p aria-live="polite"></p></div>`,
    hold: `<div class="ask-scr"><button class="ask-btn" type="button" aria-label="Hold to ask Elliot to talk"><svg viewBox="0 0 236 236" aria-hidden="true"><path d="M22.96,118 Q22.96,111.14 26.92,104.28 L60.58,45.98 Q68.5,32.26 84.34,32.26 L151.66,32.26 Q167.5,32.26 175.42,45.98 L209.08,104.28 Q217,118 209.08,131.72 L175.42,190.02 Q167.5,203.74 151.66,203.74 L84.34,203.74 Q68.5,203.74 60.58,190.02 L26.92,131.72 Q22.96,124.86 22.96,118"/><path pathLength="600" stroke-dasharray="100 700" d="M22.96,118 Q22.96,111.14 26.92,104.28 L60.58,45.98 Q68.5,32.26 84.34,32.26 L151.66,32.26 Q167.5,32.26 175.42,45.98 L209.08,104.28 Q217,118 209.08,131.72 L175.42,190.02 Q167.5,203.74 151.66,203.74 L84.34,203.74 Q68.5,203.74 60.58,190.02 L26.92,131.72 Q22.96,124.86 22.96,118"/></svg><span class="ask-in"><b></b><span></span></span></button><p aria-live="polite"></p></div>`
  };
  // Designing the ring: starts at the darkest side and adds one lighter side per rotation, then rests full and starts over.
  function ringBuild(root) {
    const names = JSON.parse(root.dataset.names), sd = [...root.querySelectorAll(".sd")], lb = [...root.querySelectorAll(".rg-l")], big = root.querySelector(".rg-n"), sm = root.querySelector(".rg-k"); let t = null;
    const show = (n) => { root.classList.toggle("off", !n); sd.forEach((e, i) => e.classList.toggle("on", i < n)); lb.forEach((e, i) => e.classList.toggle("on", i < n)); big.textContent = n ? names[n - 1] : ""; sm.textContent = n ? `Stage ${n} of 6` : ""; };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show(6);
    const go = (n) => { show(n); t = setTimeout(() => go(n === 6 ? 0 : n + 1), n === 6 ? 3400 : n ? 1500 : 450); };
    new IntersectionObserver((es) => { const on = es[es.length - 1].isIntersecting; clearTimeout(t); t = null; if (on) go(1); }, { threshold: .4 }).observe(root.querySelector("svg"));
  }

  // Scrolling opens the gaps one by one while the section holds still. Clicking a gap jumps to it.
  // Phones: every gap is open with its own screen. Windows too short for the section: plain click version.
  function gapPin(pin) {
    const root = pin.querySelector(".gpc"), strip = root.querySelector(".gpc-strip"), li = [...root.querySelectorAll(".gpc-list li")], list = root.querySelector(".gpc-list");
    const small = matchMedia("(max-width: 760px)"), main = strip.querySelector("video"); let k = -1, live = false, seen = false;
    const play = () => { if (seen && k === 0 && !small.matches) { main.currentTime = 0; main.play().catch(() => {}); } else main.pause(); };
    const show = (n) => { if (n === k) return; k = n; strip.style.transform = `translateX(${-100 / li.length * n}%)`; mark(); play(); };
    const mark = () => li.forEach((e, i) => { const on = small.matches || i === k; e.classList.toggle("on", on); e.querySelector(".gpc-h").setAttribute("aria-expanded", on); });
    const run = () => pin.offsetHeight - root.offsetHeight, start = () => pin.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(pin).getPropertyValue("--top"));
    const scroll = () => { if (live) show(Math.max(0, Math.min(li.length - 1, Math.floor((scrollY - start()) / run() * li.length)))); };
    const fit = () => {
      const tall = Math.max(...li.map((e) => e.querySelector(".gpc-d > div").scrollHeight));
      if (!small.matches) list.style.minHeight = li.reduce((s, e) => s + e.querySelector(".gpc-h").offsetHeight + 1, 1) + tall + "px";
      const h = root.offsetHeight, nav = 72; live = !small.matches && innerHeight >= h + nav + 16;
      pin.style.setProperty("--h", h + "px"); pin.style.setProperty("--top", Math.round(nav + (innerHeight - nav - h) / 2) + "px"); pin.classList.toggle("live", live); mark(); scroll();
    };
    li.forEach((e, i) => e.querySelector(".gpc-h").addEventListener("click", () => { if (live) scrollTo({ top: start() + run() * (i + .5) / li.length, behavior: "smooth" }); else show(i); }));
    new IntersectionObserver((es) => { const on = es[es.length - 1].isIntersecting; if (on !== seen) { seen = on; play(); } }, { threshold: .4 }).observe(root.querySelector(":scope > .sol-ph"));
    const own = pin.querySelector(".gpc-shot video"); if (own) new IntersectionObserver((es) => es[0].isIntersecting ? own.play().catch(() => {}) : own.pause(), { threshold: .4 }).observe(own);
    show(0); fit(); 
    const off = new AbortController(), on = (f) => () => pin.isConnected ? f() : off.abort(); // stops listening once you leave the page
    addEventListener("scroll", on(scroll), { passive: true, signal: off.signal }); addEventListener("resize", on(fit), { signal: off.signal }); if (document.fonts) document.fonts.ready.then(fit);
  }

  // The ring of one early style, redrawn from dir-*.jpg so it stays sharp. c = background, first sides, current side, empty sides, text, small text
  function lookRing({ c, glow }) {
    const g = glow ? ' class="glow"' : "";
    return `<svg viewBox="0 196 534 372" aria-hidden="true"><g fill="none" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"><path d="M427 386 347 526H186L108 386" stroke="${c[3]}"/><path d="M108 386 186 247H347" stroke="${c[1]}"${g}/><path d="M347 247 427 386" stroke="${c[2]}"${g}/></g><g text-anchor="middle"><text x="267" y="335" class="s" fill="${c[5]}">YOUR TURN</text><text x="268" y="414" class="n" fill="${c[4]}">02:14</text><text x="267" y="457" class="e" fill="${c[5]}">Elliot is listening</text></g></svg>`;
  }

  // Three ways to ask, one per phone: a plain button (tap), the object itself (turn), the ring that fills (hold).
  function askDemo(it) {
    const kind = it.dataset.ask, btn = it.querySelector(".ask-btn"), note = it.querySelector(".ask-scr p"), GOT = "The light at home is pulsing, and Elliot got a gentle note.";
    let done = false, t = null;
    const send = (show, back) => { done = true; btn.classList.remove("down"); it.classList.add("wait"); show(); clearTimeout(t); t = setTimeout(() => { done = false; it.classList.remove("wait"); back(); }, 4200); };
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
    const ends = (f) => ["pointerup", "pointercancel", "lostpointercapture", "blur"].forEach((n) => btn.addEventListener(n, f));
    const grab = (e) => { try { btn.setPointerCapture(e.pointerId); } catch (_) {} };

    if (kind === "tap") {
      const rest = () => { btn.textContent = "Ask to talk"; note.textContent = "He'll get a gentle note."; }; rest();
      btn.addEventListener("click", () => { if (!done) send(() => { btn.textContent = "Sent"; note.textContent = "The light at home is pulsing."; }, rest); });
      return;
    }

    if (kind === "turn") {
      const obj = btn.querySelector("span"); let a = 0, at = null;
      const set = (v, ease) => { a = v; obj.style.transition = ease ? "transform .45s cubic-bezier(.22,1,.36,1)" : "none"; obj.style.transform = `rotate(${v}deg)`; };
      const say = (s) => { note.textContent = s; }, rest = () => say("Turn it one side to ask Elliot to talk.");
      const ang = (e) => { const r = btn.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
      const sent = () => { at = null; set(60, true); send(() => say(GOT), () => { set(0, true); rest(); }); };
      btn.addEventListener("pointerdown", (e) => { if (done || e.button) return; clearTimeout(t); grab(e); btn.classList.add("down"); at = ang(e); say("Keep turning."); });
      btn.addEventListener("pointermove", (e) => { if (at === null) return; const n = ang(e); let d = n - at; if (d > 180) d -= 360; if (d < -180) d += 360; at = n; set(Math.max(0, a + d)); if (a >= 55) sent(); });
      ends(() => { if (at === null) return; at = null; btn.classList.remove("down"); set(0, true); say("Not quite a full side, so nothing was sent."); t = setTimeout(rest, 2800); });
      btn.addEventListener("click", (e) => { if (!done && !e.detail) sent(); }); // keyboard
      rest(); return;
    }

    const line = btn.querySelectorAll("path")[1], box = btn.querySelector(".ask-in"), START = 100, FULL = 602, FILL = 1900; let v = START, dir = 0, last = 0, raf = 0;
    const say = (b, s, n, sm) => { box.querySelector("b").innerHTML = b; box.querySelector("span").textContent = s; note.textContent = n; box.classList.toggle("sm", !!sm); };
    const rest = () => say("Hold", "to ask Elliot to talk", "The light at home starts to pulse, and Elliot gets a gentle note.");
    const tick = (now) => { const dt = Math.min(50, now - last); last = now; v += dir > 0 ? dt * (FULL - START) / FILL : -dt * 1.6;
      if (v >= FULL) { v = FULL; dir = 0; send(() => say("Waiting<br>for Elliot", "", GOT, true), () => { rest(); go(-1); }); } else if (v <= START) { v = START; dir = 0; }
      line.setAttribute("stroke-dasharray", `${v} 700`); raf = dir ? requestAnimationFrame(tick) : 0; };
    const go = (d) => { dir = d; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const down = () => { if (done) return; clearTimeout(t); btn.classList.add("down"); say("Keep holding", "to ask Elliot to talk", "Let go any time before the line closes.", true); go(1); };
    const up = () => { if (done || !btn.classList.contains("down")) return; btn.classList.remove("down"); say("Hold", "to ask Elliot to talk", "You let go, so nothing was sent."); go(-1); t = setTimeout(rest, 3200); };
    btn.addEventListener("pointerdown", (e) => { if (e.button) return; grab(e); down(); }); ends(up);
    btn.addEventListener("keydown", (e) => { if (e.key !== " " && e.key !== "Enter") return; e.preventDefault(); if (!e.repeat) down(); });
    btn.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") up(); });
    rest();
  }
  function hexCover() {
    const card = document.querySelector(".op-hex"), strip = card && card.querySelector(".op-strip"); if (!strip) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let k = 0, t = null, snap = null; // k = screen shown: 0 home, 1 speak, 2 reflect, 3 home again (jumps back to 0 unseen)
    const show = (n, still) => { k = n; strip.style.transition = still ? "none" : ""; strip.style.transform = `translateX(${-25 * n}%)`; if (still) void strip.offsetWidth; };
    const ring = strip.querySelector(".op-hold path");
    const fill = (on, still) => { ring.style.transition = still ? "none" : ""; ring.classList.toggle("full", on); if (still) void ring.getBoundingClientRect(); };
    const next = () => { if (!card.isConnected) return stop(); t = setTimeout(next, HEX_STEP); show(k + 1); if (k === 1) snap = setTimeout(() => fill(false, true), 1300); if (k === 3) snap = setTimeout(() => { show(0, true); fill(true); }, 1300); };
    const stop = () => { clearTimeout(t); clearTimeout(snap); t = null; };
    const rest = () => { stop(); fill(false); if (k === 1) show(0); if (k === 2) show(3); }; // 3 is home too, so from Reflect it just slides on
    const play = () => { if (t) return; if (k === 3) show(0, true); fill(true); t = setTimeout(next, HEX_FIRST); };
    if (matchMedia("(hover: hover)").matches) {
      card.addEventListener("mouseenter", play); card.addEventListener("mouseleave", rest);
      card.addEventListener("focus", () => { if (card.matches(":focus-visible")) play(); }); card.addEventListener("blur", rest);
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => { if (!es[0].isIntersecting) return; io.disconnect(); play(); setTimeout(() => { if (card.isConnected) rest(); }, HEX_STEP * 3); }, { threshold: 0.6 });
      io.observe(card);
    }
  }

  // Go For It cover: on hover the X on the top dare is tapped, the card slides off to the left (left = pass, like in the app)
  // and the next dare comes up. Taps alternate no, yes, no, yes: a yes (.yes) taps the check and slides right, and the timer never opens. Loops through three; leaving puts the first dare back. Without a mouse it plays two passes once in view. (bob 2026-12-27)
  const DARE_READ = 1500, DARE_TAP = 650, DARE_FLY = 1300; // ms: read the card, X pressed, card leaving
  function dareCover() {
    const card = document.querySelector(".op-gfi"), deck = card && card.querySelector(".op-deck"); if (!deck) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dares = [1, 2, 3].map((n) => deck.querySelector(`[data-n="${n}"]`)); let k = 0, on = false, t = null, flying = false, yes = false;
    const top = (n) => { k = n; flying = false; dares.forEach((d, j) => { d.classList.remove("fly", "tap"); d.classList.toggle("top", j === n); d.classList.toggle("under", j === (n + 1) % 3); }); };
    const tap = () => { if (!card.isConnected) return; dares.forEach((d) => d.classList.remove("yes")); dares[k].classList.toggle("yes", yes); yes = !yes; dares[k].classList.add("tap"); t = setTimeout(fly, DARE_TAP); };
    const fly = () => { flying = true; dares[k].classList.add("fly"); t = setTimeout(() => { top((k + 1) % 3); if (on) t = setTimeout(tap, DARE_READ); else if (k) back(); }, DARE_FLY); };
    const back = () => { dares[0].classList.add("in"); top(0); setTimeout(() => dares[0].classList.remove("in"), 400); };
    const play = () => { if (on) return; on = true; if (!flying) { yes = false; clearTimeout(t); t = setTimeout(tap, 900); } };
    const rest = () => { on = false; if (!flying) { clearTimeout(t); dares[k].classList.remove("tap"); if (k) back(); } };
    top(0);
    if (matchMedia("(hover: hover)").matches) {
      card.addEventListener("mouseenter", play); card.addEventListener("mouseleave", rest);
      card.addEventListener("focus", () => { if (card.matches(":focus-visible")) play(); }); card.addEventListener("blur", rest);
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => { if (!es[0].isIntersecting) return; io.disconnect(); setTimeout(() => { play(); setTimeout(rest, 900 + 2 * (DARE_TAP + DARE_FLY) + DARE_READ * 1.8); }, 1500); }, { threshold: 0.6 });
      io.observe(card);
    }
  }

  // Statler home cover: the final floor plan in a made-up design app (bob, 2026-12-28)
  const STL_PIC = "<div class=\"sc A\"><div class=\"win\"><div class=\"w-bar\"><i></i><i></i><i></i><span class=\"w-t\">Regent Lounge</span><span class=\"tab on\">Floor plan</span><span class=\"tab\">3D view</span></div><div class=\"w-body\"><div class=\"w-tools\"><b class=\"on\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 3l12 9-6 1-3 6z\" fill=\"currentColor\"/></svg></b><b class=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 20L20 4\"/><circle cx=\"4\" cy=\"20\" r=\"1.6\"/><circle cx=\"20\" cy=\"4\" r=\"1.6\"/></svg></b><b class=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"6\" width=\"16\" height=\"12\"/></svg></b><b class=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 14l7 4 7-4M12 14V3M8.5 6.5L12 3l3.5 3.5\"/></svg></b><b class=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 9h18v6H3zM7 9v3M11 9v3M15 9v3M19 9v3\"/></svg></b><b class=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 12l8-8 7 7-8 8zM19 14c1.500 2 2 3 2 4a2 2 0 01-4 0c0-1 .5-2 2-4\"/></svg></b><b class=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"9\"/></svg></b></div><div class=\"cv\"><div class=\"plan\"><img src=\"assets/home/stl-plan.webp\" alt=\"\"><canvas class=\"draw-cv\" data-layer=\"assets/home/stl-arrows.png\" data-dist=\"assets/home/stl-dist.png\" aria-hidden=\"true\"></canvas><span class=\"lab\" style=\"left:24.60%;top:31.45%;\">Café</span><span class=\"lab\" style=\"left:19.22%;top:68.92%;\">Stairs</span><span class=\"lab\" style=\"left:87.76%;top:64.20%;\">Bar</span><div class=\"sel\" style=\"left:30.69%;top:40.33%;width:14.93%;height:25.53%\"><u style=\"left:0%;top:0%\"></u><u style=\"left:0%;top:100%\"></u><u style=\"left:100%;top:0%\"></u><u style=\"left:100%;top:100%\"></u></div></div><svg class=\"cur\" viewBox=\"0 0 24 24\"><path d=\"M5 2l14 11.500-6.300.7L9.300 20z\" fill=\"#1d1a17\" stroke=\"#fff\" stroke-width=\"1.600\" stroke-linejoin=\"round\"/></svg></div><div class=\"w-side\"><h6>3D view</h6><img class=\"pv\" src=\"assets/digital/statler/cover-lounge-crop-v3.jpg\" alt=\"\"><h6>Materials</h6><div class=\"sw\"><img src=\"assets/digital/statler/mat-tile-3-amber.jpg\" alt=\"\"><img src=\"assets/digital/statler/mat-tile-2-cream.jpg\" alt=\"\"><img src=\"assets/digital/statler/mat-tile-5-leather.jpg\" alt=\"\"><img src=\"assets/digital/statler/mat-tile-4.jpg\" alt=\"\"><img src=\"assets/digital/statler/mat-tile-9-leather.jpg\" alt=\"\"></div><h6>Layers</h6><p class=\"on\"><em></em>Lounge</p><p><em></em>Café</p><p><em></em>Bar</p></div></div></div></div>";
  // Statler cover: bob's own walking-path arrows draw across the plan in view (drawAuto) and again on hover
  function stlCover() {
    const card = document.querySelector(".op-stl"), cv = card && card.querySelector(".draw-cv"); if (!cv) return;
    card.addEventListener("mouseenter", () => { if (cv._play) cv._play(); });
  }

  let phasesOff = null;
  const COVER_GIRL = true; // bob's line-drawn girl: hidden 2026-12-04, back 2026-12-08 small + mirrored beside the "i" in Choi (girlByI); false hides her
  const CURSOR_DOTS = true; // desktop cover: dots appear under the mouse instead of the dot columns (bob 2026-12-08)
  const PHASE_FADE = true; // flip to false to bring back the card slide between home sections
  function phases() {
    if (phasesOff) { phasesOff(); phasesOff = null; }
    const root = document.querySelector(".phases");
    document.documentElement.classList.toggle("phased", !!root);
    if (!root) return;
    const els = [...root.querySelectorAll(".phase")], last = els.length - 1;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, DUR = reduce ? 200 : 750;
    let i = Math.min(homePhase, last), busy = false;
    const set = (n) => {
      i = n; homePhase = n;
      els.forEach((e, k) => { e.classList.toggle("is-past", k < n); e.classList.toggle("is-cur", k === n); e.classList.toggle("is-next", k > n); if (k !== n) e.classList.remove("is-peek", "play"); e.inert = k !== n; });
      // "play" starts the entrance animations (Design text slides in, Go For It cover builds); a swipe adds it
      // part-way through the slide, otherwise it's added as the screen arrives
      const cur = els[n]; if (!cur.classList.contains("play")) requestAnimationFrame(() => requestAnimationFrame(() => { if (i === n) cur.classList.add("play"); }));
      root.dataset.phase = n;
      root.querySelectorAll("[data-go]").forEach((a) => a.classList.toggle("on", +a.dataset.go === n));
    };
    // project screens: shrink the cards until the screen fits without scrolling (desktop only)
    const fit = (k = i) => {
      const el = els[k]; if (!el.classList.contains("ph-work")) return;
      const g = el.querySelector(".pgrid"); if (!g) return; g.style.removeProperty("--cw");
      if (innerWidth <= 760) return;
      for (let j = 0; j < 12 && el.scrollHeight > el.clientHeight; j++) {
        const w = g.firstElementChild.getBoundingClientRect().width; g.style.setProperty("--cw", Math.floor(w * 0.96) + "px");
      }
    };
    const onResize = () => fit();
    addEventListener("resize", onResize);
    const HASH = ONE_PAGE ? ["", "physical", "about"] : ["", "digital", "physical", "about"];
    const land = (n) => {
      set(n);
      history.replaceState(null, "", HASH[n] ? "#" + HASH[n] : location.pathname + location.search);
      document.title = (n ? ({ digital: S.tabs.digital.label, physical: S.tabs.physical.label, about: "About" })[HASH[n]] + " · " : "") + S.name;
    };
    const afterMove = () => { busy = false; const d = pending; pending = 0; if (d && edge(d)) go(i + d); };
    // can the current screen still scroll in this direction? then let it scroll first
    const edge = (dir) => { const e = els[i]; return dir > 0 ? e.scrollTop + e.clientHeight >= e.scrollHeight - (ONE_PAGE && i === 0 ? 3 : 12) : e.scrollTop <= 12; };

    // Hard stop at the end of the projects (one-page home, bob 2026-12-27): the scroll that gets you to the bottom always stops
    // there and a "Scroll down for Art & Making" cue fades in. Only a NEW scroll, started after the cue has been up for HOLD ms, moves on.
    const HOLD = 700, stopEl = ONE_PAGE ? els[0] : null; let endAt = 0;
    const atEnd = () => stopEl.scrollTop + stopEl.clientHeight >= stopEl.scrollHeight - 3;
    const watchEnd = () => { const on = i === 0 && atEnd(); if (on && !endAt) endAt = performance.now(); if (!on) endAt = 0; stopEl.classList.toggle("at-end", on); };
    const held = (dir) => !!stopEl && i === 0 && dir > 0 && !(endAt && performance.now() - endAt > HOLD);
    if (stopEl) { stopEl.addEventListener("scroll", watchEnd, { passive: true }); addEventListener("resize", watchEnd); }

    // --- Motion: every move between neighbouring screens runs on one requestAnimationFrame loop ---
    // drag.t is where the swipe wants the slide to be (0 = this screen, 1 = the next one); drag.v is what's
    // shown, eased toward t each frame so uneven trackpad/wheel input still moves smoothly. Only transform and
    // opacity change. Letting go hands over to a timed ease from the exact spot shown, and the screens' classes
    // are swapped only once the slide has fully arrived, so nothing jumps at the hand-off.
    const SNAP = reduce ? 200 : 520, FULL = reduce ? 200 : 720;
    let drag = null, anim = null, raf = 0;
    const SCRUB = () => Math.max(440, innerHeight * 0.62); // wheel distance for a full screen change (was 360 / 0.5)
    // after a screen lands, ignore input briefly so a fast swipe can't fire off another change mid-landing (bob 2026-12-13)
    const COOL = reduce ? 150 : 480; let coolUntil = 0;
    const easeOut = (x) => 1 - Math.pow(1 - x, 3);
    // Home section transition: true = soft fade + drift up (bob, 2026-11-28); false = the old card slide-over
    const FADE = PHASE_FADE; root.classList.toggle("fade", FADE);
    const SH = "0 -24px 60px -20px rgba(30,25,60,.22)"; // soft edge on the screen sliding over
    const paint = () => {
      const { dir, a, b, v } = drag;
      root.querySelectorAll(".ph-bar nav").forEach((n) => n._scrubPill && n._scrubPill(i, drag.n, v)); // menu tab glides with the swipe
      if (v > 0.35 && !b.classList.contains("play")) b.classList.add("play");
      if (FADE) {
        // 2026-11-28 (bob): sections fade into each other instead of one card sliding over the other. The incoming
        // screen still drifts up a little; whichever screen is on top does the fading, so the page never dips to blank.
        const e = v * v * (3 - 2 * v);
        if (dir > 0) { a.style.transform = `translate3d(0,${-6 * v}%,0)`; a.style.opacity = 1 - 0.5 * e; b.style.transform = `translate3d(0,${14 * (1 - v)}%,0)`; b.style.opacity = e; }
        else { a.style.transform = `translate3d(0,${14 * v}%,0)`; a.style.opacity = 1 - e; b.style.transform = `translate3d(0,${-6 * (1 - v)}%,0)`; b.style.opacity = 0.5 + 0.5 * e; }
        return;
      }
      // old card-slide transition (kept so it's easy to switch back: set PHASE_FADE to false)
      if (dir > 0) { a.style.transform = `translate3d(0,${-12 * v}%,0)`; a.style.opacity = 1 - 0.4 * v; b.style.transform = `translate3d(0,${100 * (1 - v)}%,0)`; }
      else { a.style.transform = `translate3d(0,${100 * v}%,0)`; b.style.transform = `translate3d(0,${-12 * (1 - v)}%,0)`; b.style.opacity = 0.6 + 0.4 * v; }
    };
    const loop = (now) => {
      raf = 0; if (!drag) return;
      if (anim) {
        const k = Math.min(1, (now - anim.start) / anim.dur);
        drag.v = anim.from + (anim.to - anim.from) * easeOut(k); paint();
        if (k >= 1) { finish(anim.to === 1); return; }
      } else {
        drag.v += (drag.t - drag.v) * 0.3;
        if (Math.abs(drag.t - drag.v) < 0.0005) drag.v = drag.t;
        paint();
        if (drag.v === drag.t) return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const begin = (dir) => {
      const n = i + dir; if (busy || drag || n < 0 || n > last) return false;
      const a = els[i], b = els[n];
      b.scrollTop = ONE_PAGE && dir < 0 ? b.scrollHeight : 0; fit(n); // swiping back up lands at the end of the projects, where you left them
      b.classList.add("is-peek"); // the incoming screen shows fully formed while it slides
      [a, b].forEach((e) => { e.style.transition = "none"; e.style.visibility = "visible"; e.style.willChange = "transform, opacity"; });
      if (!FADE) (dir > 0 ? b : a).style.boxShadow = SH;
      drag = { dir, a, b, n, t: 0, v: 0 }; anim = null; busy = true;
      return true;
    };
    const scrub = (t) => { drag.t = Math.min(1, Math.max(0, t)); kick(); };
    const settleTo = (commit, dur) => {
      if (!drag) return;
      const to = commit ? 1 : 0, dist = Math.abs(to - drag.v);
      anim = { from: drag.v, to, start: performance.now(), dur: dur || Math.max(200, SNAP * Math.sqrt(dist)) };
      drag.t = to; kick();
    };
    const finish = (commit) => {
      const d = drag; drag = null; anim = null; if (raf) { cancelAnimationFrame(raf); raf = 0; }
      els.forEach((e) => { e.style.transition = "none"; });
      [d.a, d.b].forEach((e) => { e.style.transform = ""; e.style.opacity = ""; e.style.boxShadow = ""; e.style.visibility = ""; e.style.willChange = ""; });
      if (commit) { land(d.n); if (stopEl) { endAt = 0; watchEnd(); } coolUntil = performance.now() + COOL; } else d.b.classList.remove("is-peek", "play");
      void root.offsetHeight; // apply the final classes with no transition, then turn transitions back on
      requestAnimationFrame(() => els.forEach((e) => { e.style.transition = ""; }));
      afterMove();
    };
    // jump straight to a screen (nav, dots, keys, mouse wheel clicks): neighbours slide on the same loop
    const go = (n, top) => {
      if (busy || n < 0 || n > last || n === i) return;
      if (Math.abs(n - i) === 1) { if (begin(n - i)) { if (top) els[n].scrollTop = 0; settleTo(true, FULL); } return; }
      busy = true; els[n].scrollTop = 0; fit(n); land(n);
      setTimeout(afterMove, DUR);
    };
    set(i); fit(); if (stopEl) watchEnd();

    // Wheel / trackpad
    // - the first few px are a dead zone, so a tiny accidental nudge does nothing
    // - after that the slide follows the scroll; once the scroll stops it settles to the nearer screen
    //   (past a third of the way, or a quick flick, finishes it)
    // - if it's sliding back and you swipe again, it catches the slide where it is and keeps following
    // - reaching the next screen ends the gesture: leftover trackpad momentum is swallowed, so it can't skip two
    // - a NEW swipe is recognised by a short pause, a change of direction, or the scroll speeding up again
    // - a classic mouse wheel click just moves one screen
    // - if a gesture scrolled the About page's own content, it stops at the edge; the next gesture moves on
    const WHEEL_MIN = 45, QUIET = 170, SPEEDUP_AFTER = 300, SETTLE = 150, DEAD = 14; // DEAD was 6 (bob 2026-12-13: less sensitive)
    let lastT = 0, stopped = false, swallow = false, moved = false, acc = 0, lastDir = 0, fireT = 0, lo = Infinity, pending = 0, peak = 0, settleT = null;
    els.forEach((el) => el.addEventListener("scroll", () => { if (!busy) moved = true; }, { passive: true }));
    const endGesture = (now) => { swallow = true; acc = 0; fireT = now; lo = Infinity; };
    const fire = (dir) => {
      endGesture(performance.now());
      if (busy) { pending = dir; return; }
      go(i + dir);
    };
    const settle = () => {
      settleT = null; if (!drag || anim) return;
      const c = (drag.damp || 1) < 1 ? drag.t > 0.5 : drag.t > 0.33 || (peak >= 30 && drag.t > 0.06);
      settleTo(c); if (c) endGesture(performance.now());
    };
    const follow = (e, dy, mag, now) => {
      e.preventDefault(); peak = Math.max(peak, mag);
      scrub(drag.t + (dy * drag.dir * (drag.damp || 1)) / SCRUB());
      clearTimeout(settleT); settleT = null;
      if (drag.t >= 1) { settleTo(true); endGesture(now); return; }
      settleT = setTimeout(settle, SETTLE);
    };
    const onWheel = (e) => {
      const now = performance.now(), gap = now - lastT; lastT = now;
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      if (!dy) return;
      const dir = dy > 0 ? 1 : -1, mag = Math.abs(dy);
      if (!drag && now < coolUntil) { e.preventDefault(); endGesture(now); lastDir = dir; return; } // still landing
      if (drag && !anim) { lastDir = dir; follow(e, dy, mag, now); return; }
      if (drag && anim && anim.to === 0) { // sliding back: catch it and keep following
        anim = null; drag.t = drag.v; peak = mag; swallow = false; lastDir = dir; follow(e, dy, mag, now); return;
      }
      // is this the start of a new swipe?
      const sped = swallow && now - fireT > SPEEDUP_AFTER && mag > lo * 2 + 10;
      if (gap > QUIET || dir !== lastDir || sped) { swallow = false; moved = false; acc = 0; lo = Infinity; stopped = held(dir) || (stopped && stopEl && i === 0 && dir > 0 && gap < 450); } // stopped: this scroll began before the hard stop was up
      lastDir = dir;
      if (swallow) { e.preventDefault(); if (now - fireT > 120) lo = Math.min(lo, mag); return; }
      if (busy) { e.preventDefault(); acc = 0; return; } // a screen is still arriving: ignore (used to queue one more change, which felt glitchy when swiping fast)
      if (!edge(dir)) { acc = 0; if (stopEl && i === 0 && dir > 0) stopped = true; return; } // let the page's own content scroll
      if (stopped && dir > 0 && i === 0) { e.preventDefault(); acc = 0; return; } // hard stop: wait for a new scroll
      e.preventDefault();
      if (e.deltaMode !== 0 || (acc === 0 && gap > QUIET && mag >= 90)) { fire(dir); return; } // mouse wheel click
      if (Math.sign(acc) !== dir) acc = 0;
      acc += dy;
      if (Math.abs(acc) < DEAD) return;
      // a gesture that has just scrolled a long page (About, a tall Art & Making) to its edge carries straight on
      // into the slide like any other, but damped, so leftover momentum only peeks and a real push finishes it
      if (begin(dir)) { drag.damp = moved ? 0.3 : stopEl && i === 0 ? 0.65 : 1; /* leaving the projects takes a longer scroll */ peak = mag; scrub(((Math.abs(acc) - DEAD) * drag.damp) / SCRUB()); acc = 0; settleT = setTimeout(settle, SETTLE); }
    };

    // Touch: from the top/bottom edge of a screen's content, the next/previous screen follows the finger.
    // Let go past ~30% (or flick) and it finishes; otherwise it slides back (and can be caught again).
    let y0 = null, x0 = 0, okUp = false, okDown = false, ty = 0, tt = 0, tv = 0;
    const onStart = (e) => {
      const y = e.touches[0].clientY;
      y0 = ty = y; x0 = e.touches[0].clientX; tt = performance.now(); tv = 0;
      okDown = edge(1) && !held(1); okUp = edge(-1);
      if (drag && anim && anim.to === 0) { anim = null; drag.t = drag.v; y0 = y + drag.dir * (drag.v * innerHeight + 10); }
    };
    const onMove = (e) => {
      if (y0 == null) return;
      const y = e.touches[0].clientY, dy = y0 - y, dx = Math.abs(x0 - e.touches[0].clientX), now = performance.now();
      if (now > tt) { tv = 0.6 * tv + 0.4 * ((ty - y) / (now - tt)); ty = y; tt = now; }
      if (drag && anim) { e.preventDefault(); return; }
      if (!drag) {
        if (busy || now < coolUntil) return;
        const dir = dy > 0 ? 1 : -1;
        const ok = (dir > 0 && okDown && edge(1)) || (dir < 0 && okUp && edge(-1));
        if (!ok) return;
        e.preventDefault(); // at an edge, stop the page rubber-banding so the swipe reads as a screen change
        if (Math.abs(dy) < 10 || dx > Math.abs(dy)) return;
        if (!begin(dir)) return;
      }
      e.preventDefault();
      scrub((dy * drag.dir - 10) / innerHeight);
    };
    const onEnd = () => {
      if (y0 == null) return; y0 = null;
      if (performance.now() - tt > 100) tv = 0; // held still before letting go: not a flick
      if (drag && !anim) settleTo(drag.t > 0.3 || tv * drag.dir > 0.45);
    };
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea")) return;
      if (["ArrowDown", "PageDown", " "].includes(e.key) && edge(1)) { e.preventDefault(); if (!held(1) && !(e.repeat && stopEl && i === 0)) go(i + 1); }
      else if (["ArrowUp", "PageUp"].includes(e.key) && edge(-1)) { e.preventDefault(); go(i - 1); }
    };
    const onClick = (e) => {
      const a = e.target.closest("[data-go]"); if (!a || !root.contains(a)) return;
      e.preventDefault(); const n = +a.dataset.go; if (n === i) { if (ONE_PAGE) els[i].scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
      if (drag) return; busy = false; pending = 0; go(n, true);
    };
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("touchstart", onStart, { passive: true });
    addEventListener("touchmove", onMove, { passive: false });
    addEventListener("touchend", onEnd, { passive: true });
    addEventListener("touchcancel", onEnd, { passive: true });
    addEventListener("keydown", onKey);
    root.addEventListener("click", onClick);
    phasesOff = () => { removeEventListener("wheel", onWheel); removeEventListener("touchstart", onStart); removeEventListener("touchend", onEnd); removeEventListener("touchcancel", onEnd); removeEventListener("touchmove", onMove); removeEventListener("resize", onResize); if (stopEl) removeEventListener("resize", watchEnd); removeEventListener("keydown", onKey); };
  }
  // the name in the top bar always starts home from the cover
  document.addEventListener("click", (e) => { if (e.target.closest?.('a.brand[data-home="0"]')) homePhase = 0; });

  function tabView(id) {
    const t = S.tabs[id];
    const cards = t.projects.filter((s) => PROJECTS[s]).map((s) => {
      const p = PROJECTS[s];
      if (p.locked) return `<div class="card locked" aria-disabled="true"><div class="lock-wrap">${media(p.cover, p.title + " cover")}<span class="lock-badge mono">In progress</span></div>
        <div class="card-meta"><h3><canvas class="seal" data-seal="${esc(p.slug)}" aria-hidden="true"></canvas>${esc(p.title)}</h3><span class="mono muted">Coming soon</span></div>
        <span class="mono muted">${esc(p.kicker)}</span>${p.blurb ? `<p>${esc(p.blurb)}</p>` : ""}</div>`;
      return `<a class="card" href="#${p.slug}">${media(p.cover, p.title + " cover")}
        <div class="card-meta"><h3><canvas class="seal" data-seal="${esc(p.slug)}" aria-hidden="true"></canvas>${esc(p.title)}</h3><span class="mono muted">${esc(p.year)}</span></div>
        <span class="mono muted">${esc(p.kicker)}</span><p>${esc(p.blurb || p.summary)}</p></a>`;
    }).join("");
    return header(id) + `<main class="view"><section class="wrap tab-head">
      <h1>${esc(t.label)}</h1><p>${esc(t.blurb)}</p>
      <canvas class="field strip" data-field="${id}" aria-hidden="true"></canvas></section>
      <section class="wrap grid">${cards}</section></main>` + footer();
  }

  // research section (Go For It "Why Not Just Swipe?", 2026-11-28): dating-app pile vs one dare card, stats beside
  function research(s) {
    const head = `${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}`;
    const stack = Array.from({ length: 6 }, (_, i) => `<div class="pc" style="--i:${i}"><i></i><b></b><b></b></div>`).join("");
    const d = s.dare || {};
    return `<div class="s-block rv-b">${head}<div class="rv-body"><div class="vs">
      <div class="vs-side vs-swipe"><span class="mono vs-tag">${esc(s.leftTag || "Dating apps")}</span><div class="pile" aria-hidden="true">${stack}<div class="pc top" style="--i:6"><i></i><b></b><b></b><span class="sw x">✕</span><span class="sw x2">✕</span></div></div>
        <p class="vs-cap">${esc(s.leftCap || "")}</p></div>
      <div class="vs-mid mono">vs</div>
      <div class="vs-side vs-dare"><span class="mono vs-tag">${esc(s.rightTag || "Go For It")}</span><div class="dare"><span class="mono d-lv">${esc(d.level || "")}</span><p>${esc(d.text || "")}</p><span class="d-t">${esc(d.timer || "15:00")}</span></div>
        <p class="vs-cap">${esc(s.rightCap || "")}</p></div></div>
      <div class="chips">${s.items.map((it) => `<div class="chip"><b>${esc(it.stat)}</b><span>${txt(it.short)}</span><small class="mono">${esc(it.cite)}</small></div>`).join("")}</div></div></div>`;
  }

  // caption "Label: name" -> bold one part. boldCap: "label" (Today/Final) or "name" (the area)
  const capSplit = (c, mode) => {
    if (!mode) return esc(c);
    const i = c.indexOf(": ");
    if (i < 0) return mode === "label" ? `<b>${esc(c)}</b>` : esc(c);
    const a = esc(c.slice(0, i + 1)), b = esc(c.slice(i + 2));
    return mode === "label" ? `<b>${a}</b> ${b}` : `${a} <b>${b}</b>`;
  };
  // progress table (Statler "From Today to Final", 2026-11-30): stage names across the top, area names down the left
  // cols: ["Today", "First concept", "Final"]; rows: [{ name, images: [{ src, alt, note }] }]
  function progress(s) {
    const n = s.cols.length;
    const head = `<div class="pg-head mono"><span></span>${s.cols.map((c) => `<span>${esc(c)}</span>`).join("")}</div>`;
    const rows = s.rows.map((r) => `<div class="pg-row"><span class="pg-name">${esc(r.name)}</span>${r.images.map((im, k) =>
      `<figure><button class="art-btn pg-btn" type="button" data-plain data-full="${esc(im.src)}" data-title="${esc(r.name + " · " + s.cols[k])}" aria-label="Enlarge ${esc(r.name)}, ${esc(s.cols[k])}"><img src="${esc(im.src)}" alt="${esc(im.alt || r.name)}" loading="lazy" decoding="async"></button>${im.note ? `<figcaption class="mono">${esc(im.note)}</figcaption>` : ""}</figure>`).join("")}</div>`).join("");
    return `<div class="s-block pg" style="--pg-n:${n}">${s.heading ? `<h2>${esc(s.heading)}<span class="pg-hint mono muted">${matchMedia("(hover: hover)").matches ? "Click" : "Tap"} any image to enlarge</span></h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}${head}${rows}</div>`;
  }

  // testing section (Go For It, mockup 2026-11-28): peer task ideas + leaderboard change + reflection. layout: A notes | B cards | C lean
  function testing(s) {
    const L = s.layout || "A";
    const head = `${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}`;
    const tilt = [-2.5, 1.8, -1, 2.4, -1.8, 1.2, -2.2, 2];
    const ideas = `<div class="ts-ideas">${s.ideas.map((t, i) => `<span class="ts-note${/^\[/.test(t) ? " ph" : ""}" style="--r:${tilt[i % 8]}deg;--c:${i % 4}">${esc(t)}</span>`).join("")}</div>`;
    const f = s.findings;
    const shot = `<figure class="ts-shot">${media({ src: s.shot, ratio: "780/1688", alt: "Leaderboard screen" }, "Leaderboard screen")}</figure>`;
    const lbl = (x, n) => `<span class="mono ts-k">${String(n).padStart(2, "0")} · ${esc(x.label)}</span>`;
    // tried: [{ idea, flaw }] = ideas considered and why each fell short, then optional "after" text (bob 2026-12-01)
    const tried = (x) => x.tried ? `<ul class="ts-tried">${x.tried.map((t) => `<li><b>${esc(t.idea)}</b><span>${txt(t.flaw)}</span></li>`).join("")}</ul>${x.after ? `<p>${txt(x.after)}</p>` : ""}` : "";
    const refl = s.reflection ? `<div class="ts-refl"><span class="mono ts-k">${esc(s.reflection.label || "Reflection")}</span><p>${txt(s.reflection.body)}</p></div>` : "";
    let body;
    if (L === "A") body = `<div class="ts-row">${ideas}<div class="ts-t">${lbl(f[0], 1)}<h3>${esc(f[0].title)}</h3><p>${txt(f[0].body)}</p></div></div>
      <div class="ts-row ts-row2"><div class="ts-t">${lbl(f[1], 2)}<h3>${esc(f[1].title)}</h3><p>${txt(f[1].body)}</p></div>${shot}</div>${refl}`;
    else if (L === "B") body = `<div class="ts-cards"><div class="ts-card">${lbl(f[0], 1)}<h3>${esc(f[0].title)}</h3><p>${txt(f[0].body)}</p>${ideas}</div>
      <div class="ts-card ts-card2">${lbl(f[1], 2)}<h3>${esc(f[1].title)}</h3><p>${txt(f[1].body)}</p>${shot}</div></div>${refl}`;
    else body = `<div class="ts-lean"><div class="ts-li">${lbl(f[0], 1)}<div><h3>${esc(f[0].title)}</h3><p>${txt(f[0].body)}</p>${ideas}</div></div>
      <div class="ts-li">${lbl(f[1], 2)}<div><h3>${esc(f[1].title)}</h3><p>${txt(f[1].body)}</p>${tried(f[1])}</div></div></div>${refl}`;
    return `<div class="s-block ts ts-${esc(L)}">${head}${body}</div>`;
  }
  // solution preview: items [{ title, body, src }] = one phone screen + short text each (Go For It, mockup 2026-12-01)
  function solution(s) {
    return `<div class="s-block sol"${s.id ? ` id="${esc(s.id)}"` : ""}>${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<div class="sol-row">${s.items.map((it, i) => `<div class="sol-it"><div class="sol-ph"><img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy"></div><span class="mono sol-n">0${i + 1}</span><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`).join("")}</div></div>`;
  }
  // label: small uppercase eyebrow above a section's heading, so the heading itself can be a sentence (mockup 2026-12-01)
  function section(s) {
    const out = section0(s);
    if (!s.label || !out || out.indexOf("<h2>") < 0) return out;
    const a = out.indexOf("<h2>"), b = out.indexOf("</h2>", a) + 5;
    return out.slice(0, a) + `<div class="h-wrap"><span class="h-eye mono">${esc(s.label)}</span>${out.slice(a, b)}</div>` + out.slice(b);
  }
  function section0(s) {
    switch (s.type) {
      case "text":
        // wide: text starts closer to the heading and runs further right
        // points: optional bullets under the body, each { lead (bold), text } (Statler First Ideas, 2026-11-30)
        if (s.points) return `<div class="s-text${s.wide ? " wide" : ""}"><h2>${esc(s.heading || "")}</h2><div class="s-text-body">${s.body ? `<p>${txt(s.body)}</p>` : ""}<ul class="s-pts">${s.points.map((pt) => `<li>${pt.lead ? `<b>${esc(pt.lead)}</b> ` : ""}${esc(pt.text || "")}</li>`).join("")}</ul></div></div>`;
        // body may be an array of paragraphs (Statler reflection, 2026-11-30)
        if (Array.isArray(s.body)) return `<div class="s-text${s.wide ? " wide" : ""}"><h2>${esc(s.heading || "")}</h2><div class="s-text-body">${s.body.map((b) => `<p>${txt(b)}</p>`).join("")}</div></div>`;
        return `<div class="s-text${s.wide ? " wide" : ""}"><h2>${esc(s.heading || "")}</h2><p>${txt(s.body)}</p></div>`;
      case "image": {
        const fig = `<figure${s.hang ? ' class="hang"' : ""}${s.maxWidth ? ` style="max-width:${esc(s.maxWidth)}${s.center ? ";margin-inline:auto;text-align:center" : ""}"` : ""}>${media(s, s.caption)}${s.caption ? `<figcaption class="mono">${esc(s.caption)}</figcaption>` : ""}</figure>`;
        return s.heading ? `<div class="s-block${s.bleed ? " bleed" : ""}${s.bleed === "wide" ? " wide" : ""}"><h2>${esc(s.heading)}</h2>${s.intro ? `<p class="s-intro${s.introSmall ? " mono small" : ""}">${txt(s.intro)}</p>` : ""}${fig}</div>` : fig;
      }
      case "pair":
        // two sections side by side (e.g. two images with their own headings)
        return `<div class="pair"${s.fit ? " data-fit" : ""}${s.cols ? ` style="--pair-cols:${s.cols.split(" ").map((r) => { const [w, h] = r.split("/").map(Number); return (w / (h || 1)).toFixed(3) + "fr"; }).join(" ")}"` : ""}>${s.items.map((it) => `<div>${section(it)}</div>`).join("")}</div>`;
      case "gallery":
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}
          <div class="gallery ${s.justify ? "just" : "c" + (s.columns === 3 ? 3 : s.columns === 1 ? 1 : 2)}">${s.images.map((im) =>
            `<figure${s.justify ? ` style="flex:${(([a, b]) => (+a / (+b || 1)) || 1)(String(im.ratio || "1").split("/"))} 1 0"` : ""}>${media(im, im.caption)}${im.caption ? `<figcaption class="mono">${im.capMd ? txt(im.caption) : capSplit(im.caption, s.boldCap)}</figcaption>` : ""}</figure>`).join("")}</div></div>`;
      case "stats":
        return `<div class="stats">${s.items.map((i) => `<div class="stat"><span class="mono muted">${esc(i.label)}</span><b>${esc(i.value)}</b></div>`).join("")}</div>`;
      case "rows":
        // text on the left, image on the right, one row per item, all in one section (Statler before/after plans)
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}
          <div class="rows">${s.items.map((it) => `<div class="row"><div class="row-txt">${it.label ? `<span class="mono muted">${esc(it.label)}</span>` : ""}${it.title ? `<h3>${esc(it.title)}</h3>` : ""}${it.body ? `<p>${txt(it.body)}</p>` : ""}${it.points ? `<ul class="row-pts">${it.points.map((t) => `<li>${txt(t)}</li>`).join("")}</ul>` : ""}</div>
            <figure>${it.back
              // "back": click (or tap) the image to flip it over to a second image, e.g. the annotated version
              ? `<div class="plan-flip" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(it.flipLabel || "Flip image")}"><div class="pf-in"><div class="pf-front">${media(it, it.caption || it.title)}</div><div class="pf-back">${media(it.back, it.back.alt || it.title)}</div></div></div>
                <span class="pf-hint mono"><span class="pf-a">${esc(it.flipHint || "Click to flip")}</span><span class="pf-b">${esc(it.flipBackHint || "Click to flip back")}</span></span>`
              : media(it, it.caption || it.title)}${it.caption ? `<figcaption class="mono">${esc(it.caption)}</figcaption>` : ""}</figure></div>`).join("")}</div></div>`;
      case "split": {
        // one main image on the left, a column of small images (e.g. sketches) on the right
        const cap = (im) => im.caption ? `<figcaption class="mono">${esc(im.caption)}</figcaption>` : "";
        // sideFirst: one sketch on the left, main on the right, both full (uncropped) at the same height
        if (s.sideFirst && s.side?.length === 1) {
          const r = (x) => { const [w, h] = String(x || "4/3").split("/").map(Number); return w / (h || 1); };
          const sk = s.side[0];
          return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}
          <div class="split-pair" style="grid-template-columns: ${r(sk.ratio).toFixed(4)}fr ${r(s.main.ratio).toFixed(4)}fr"><figure>${media(sk, sk.caption)}${cap(sk)}</figure><figure>${media(s.main, s.main.caption)}${cap(s.main)}</figure></div>${s.outro ? `<p class="s-outro">${txt(s.outro)}</p>` : ""}</div>`;
        }
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}
          <div class="split"><figure class="split-main">${media(s.main, s.main.caption)}${cap(s.main)}</figure>
          <div class="split-side">${(s.side || []).map((im) => `<figure>${media(im, im.caption)}${cap(im)}</figure>`).join("")}</div></div></div>`;
      }
      case "embed": {
        // a live page in a frame, e.g. the clickable prototype in proto/
        // live: tag on top of the phone; tapNote: handwritten hint beside it; the phone always fits the screen height
        const frame = `<iframe src="${esc(s.src)}" title="${esc(s.title || s.heading || "Prototype")}" loading="lazy"></iframe>`;
        const arrow = `<svg width="70" height="34" viewBox="0 0 70 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M66 6 C 46 2, 22 8, 6 26"/><path d="M6 26 L 8 13 M6 26 L 18 23"/></svg>`;
        const phone = s.live || s.tapNote
          ? `<div class="try-phone">${s.live ? `<span class="live-chip"><i></i>${esc(s.live)}</span>` : ""}${frame}${s.tapNote ? `<div class="tap-note">${arrow}${esc(s.tapNote)}</div>` : ""}</div>`
          : frame;
        // titleBeside: the heading sits big beside the phone, above the steps, instead of above the phone
        const head = s.heading ? `<h2>${esc(s.heading)}</h2>` : "";
        return `<div class="s-block${s.titleBeside ? " title-beside" : ""}" id="try-proto">${s.titleBeside ? "" : head}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}
          <div class="embed${s.live || s.tapNote ? " dressed" : ""}"${s.shift ? " data-shift" : ""}>${phone}${s.aside ? `<div class="embed-aside">${s.titleBeside ? head : ""}${s.aside.map((a) => `<div><span class="mono muted">${esc(a.label)}</span><p>${txt(a.body)}</p></div>`).join("")}</div>` : ""}</div></div>`;
      }
      case "screens": {
        // phone screens with their explanation beside each one
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}<div class="screens${s.wide ? " wide" : ""}">${s.items.map((it, i) => `<div class="screen-note">
          <figure>${media({ src: it.src, ratio: it.ratio || "390/844", alt: it.title }, it.title)}</figure>
          <div class="sn-text"><span class="sn-tag mono">${esc(it.label || String.fromCharCode(65 + i))}</span><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p>
          ${it.points ? `<ul>${it.points.map((pt) => `<li>${txt(pt)}</li>`).join("")}</ul>` : ""}</div></div>`).join("")}</div></div>`;
      }
      case "collage": {
        // mood board: cut-out pieces placed by x/y/w (percent of the board), tilted by r degrees
        const pieces = s.items.map((it, i) => `<figure class="piece${it.kind ? " " + it.kind : ""}" style="--x:${it.x}%;--y:${it.y}%;--w:${it.w}%;--r:${it.r || 0}deg;z-index:${it.z || i + 1}">
          ${it.tape ? `<span class="tape" aria-hidden="true"></span>` : ""}<img src="${esc(it.src)}" alt="${esc(it.label)}" loading="lazy" decoding="async">
          <figcaption><b>${esc(it.label)}</b>${it.note ? `<span>${esc(it.note)}</span>` : ""}</figcaption></figure>`).join("");
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<div class="collage" style="--ratio:${s.ratio || "16/10"}">${pieces}</div></div>`;
      }
      case "tiles": {
        // artwork as square pinned previews; click opens the full piece (see lightbox below)
        // per item: pos = which part stays in the square crop (CSS object-position), fit: "contain" = show the whole piece on a white mat
        const cols = Math.min(s.columns || s.items.length, 4);
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<div class="art-tiles" style="--n:${cols}">${s.items.map((it, i) => {
          const tilt = [-1.6, 1.2, -0.8, 1.6, -1.2][i % 5];
          return `<figure class="art-tile" style="--r:${tilt}deg"><button class="art-btn" type="button" data-full="${esc(it.src)}" data-title="${esc(it.title || "")}" aria-label="View ${esc(it.title || "artwork")} full size">
            <img src="${esc(it.src)}" alt="${esc(it.alt || it.title || "")}" loading="lazy" style="object-fit:${it.fit === "contain" ? "contain" : "cover"};object-position:${esc(it.pos || "50% 50%")}${it.fit === "contain" ? ";padding:6%" : ""}"></button>
            ${it.title ? `<figcaption>${esc(it.title)}</figcaption>` : ""}</figure>`;
        }).join("")}</div></div>`;
      }
      case "feature": {
        // one phone screen beside its own text (Go For It: The Profile, Task Generator). side: "right" (default) or "left";
        // body/points optional: with neither, it's just the heading and the screen
        const words = s.body || s.lead || s.points;
        const h = s.heading ? `<h2>${esc(s.heading)}</h2>` : "";
        const tag = s.tag ? `<span class="sn-tag mono ft-tag">${esc(s.tag)}</span>` : "";
        const t = words ? `<div class="ft-text">${tag}${h}${s.lead ? `<p class="ft-lead">${txt(s.lead)}</p>` : ""}${s.body ? `<p>${txt(s.body)}</p>` : ""}${s.points ? `<ul>${s.points.map((pt) => `<li>${txt(pt)}</li>`).join("")}</ul>` : ""}</div>` : "";
        const fig = `<figure class="ft-shot">${media({ src: s.src, ratio: s.ratio || "390/844", alt: s.alt || s.heading }, s.alt || s.heading)}${s.caption ? `<figcaption class="mono">${esc(s.caption)}</figcaption>` : ""}</figure>`;
        return `<div class="s-block feature${s.color ? " ft-" + esc(s.color) : ""}${s.lean ? " ft-lean-" + esc(s.lean) : ""} ft-${s.side === "left" ? "left" : "right"}${words ? "" : " ft-solo"}">${words ? "" : h}<div class="ft-body">${s.side === "left" ? fig + t : t + fig}</div></div>`;
      }
      case "duo": {
        // two features side by side (Go For It: The Profile + Task Generator). layout: "stack" | "note" | "mirror"
        const one = (it, i) => {
          // video: a looping screen recording from the prototype instead of a still (Go For It, 2026-12-01)
          const fig = it.video ? `<figure class="duo-shot"><div class="media duo-vid" style="aspect-ratio:${esc(it.ratio || "600/1298")}"><video src="${esc(it.video)}"${it.poster ? ` poster="${esc(it.poster)}"` : ""} data-scrollplay muted loop playsinline preload="auto" aria-label="${esc(it.heading)} screen recording"></video></div>${it.caption ? `<figcaption class="mono duo-cap">${esc(it.caption)}</figcaption>` : ""}</figure>` : `<figure class="duo-shot">${media({ src: it.src, ratio: it.ratio || "390/844", alt: it.heading }, it.heading)}</figure>`;
          const t = `<div class="duo-text">${it.tag ? `<span class="sn-tag mono">${esc(it.tag)}</span>` : ""}<h2>${esc(it.heading)}</h2>${it.body ? `<p>${txt(it.body)}</p>` : ""}${it.points ? `<ul>${it.points.map((pt) => `<li>${txt(pt)}</li>`).join("")}</ul>` : ""}</div>`;
          return `<div class="duo-item${it.color ? " duo-" + esc(it.color) : ""}">${(s.layout === "mirror" && i === 1) || (s.layout === "zig" && i === 0) ? fig + t : t + fig}</div>`;
        };
        return `<div class="s-block duo duo-${esc(s.layout || "stack")}">${s.items.map(one).join("")}</div>`;
      }
      case "safety": {
        // short numbered cards: items [{ title, body }] (Go For It safety & comfort, 2026-12-01)
        return `<div class="s-block sf">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<div class="sf-cards">${s.items.map((it, i) => `<div class="sf-card"><span class="sf-n mono">0${i + 1}</span><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`).join("")}</div></div>`;
      }
      case "system": {
        // visual system: colors [{ name, hex, role }], optional fonts [{ font, role, css }], pieces (chips/meter/buttons),
        // optional keep + alts [{ name, colors: [hex], note }] = the palette kept and others compared (Go For It, 2026-12-01)
        const sw = s.colors.map((c) => `<div class="vs-sw"><i style="background:${esc(c.hex)}"></i><b>${esc(c.name)}</b><span class="mono">${esc(c.hex)}</span><small>${esc(c.role)}</small></div>`).join("");
        const ty = s.fonts ? `<div class="vs-col"><h3 class="mono">Type</h3><div class="vs-tys">${s.fonts.map((t) => `<div class="vs-ty"><span class="vs-aa" style="${esc(t.css)}">Aa</span><div><b>${esc(t.font)}</b><small>${esc(t.role)}</small></div></div>`).join("")}</div></div>` : "";
        const parts = `<div class="vs-parts"><span class="vs-chip pink">New card</span><span class="vs-chip">+250 pts</span><span class="vs-chip ink">Winner</span>
          <div class="vs-meter"><i class="y"></i><i class="m"></i><i></i><span class="mono">Easy</span><span class="mono">Medium</span><span class="mono">Hard</span></div>
          <span class="vs-btn no"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f100d" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span><span class="vs-btn yes"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span></div>`;
        const pal = (pp, kept) => `<div class="vs-alt${kept ? " kept" : ""}"><div class="vs-strip">${pp.colors.map((c) => `<i style="background:${esc(c)}"></i>`).join("")}</div><b>${esc(pp.name)}${kept ? ` <span class="mono">Kept</span>` : ""}</b><small>${esc(pp.note)}</small></div>`;
        const alts = s.alts ? `<div class="vs-alts-wrap"><h3 class="mono">${esc(s.altsLabel || "Palettes I compared")}</h3><div class="vs-alts">${s.keep ? pal(s.keep, true) : ""}${s.alts.map((a) => pal(a)).join("")}</div></div>` : "";
        return `<div class="s-block vsys">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}
          <div class="vs-grid${s.fonts ? "" : " no-type"}"><div class="vs-col"><h3 class="mono">Color</h3><div class="vs-sws">${sw}</div></div>
          ${ty}<div class="vs-col"><h3 class="mono">Pieces</h3>${parts}</div></div>${alts}</div>`;
      }
      case "progress": return progress(s);
      case "research": return research(s);
      // swipenote: handwritten note + arrow pointing back up at the dare card; arrow sits faint, then draws in with the text (Go For It, 2026-12-01)
      // stackarrow: images stacked with a small hand-drawn arrow pointing down between them (Hexchange 2026-12-26)
      case "stackarrow": return `<div class="s-block stk${s.row ? " stk-row" : ""}">${s.images.map((im) => `<figure style="${s.row ? `flex:${(([a, b]) => (+a / (+b || 1)) || 1)(String(im.ratio || "1").split("/"))} 1 0` : im.maxWidth ? `max-width:${esc(im.maxWidth)};margin-inline:auto` : ""}">${media(im, im.caption)}${im.caption ? `<figcaption class="mono">${esc(im.caption)}</figcaption>` : ""}</figure>`).join(s.row ? `<svg class="stk-arrow stk-arrow-r" viewBox="0 0 56 40" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 20 H48"/><path d="M38 10 L50 20 L38 30"/></svg>` : `<svg class="stk-arrow" viewBox="0 0 40 56" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4 C 17 20, 23 34, 20 50"/><path d="M11 41 L20 51 L29 41"/></svg>`)}</div>`;
      // notebox: soft rounded box (same as the brief) with a handwritten title, paragraphs left, image right (Hexchange 2026-12-24)
      case "notebox": return `<div class="s-block nbx${s.swipe ? " nbx-swipe" : ""}"><div class="nbx-in"><div class="nbx-text"><span class="swn-hand">${esc(s.hand)}</span>${(s.paras || []).map((t) => `<p>${txt(t)}</p>`).join("")}</div>${s.image ? `<figure class="nbx-img">${media(s.image, s.image.caption)}${s.image.caption ? `<figcaption class="mono">${esc(s.image.caption)}</figcaption>` : ""}</figure>` : ""}</div></div>`;
      // swipenote dir:"right": arrow on the left drawing down and pointing right, note to its right (Hexchange, 2026-12-24)
      case "swipenote": if (s.dir === "right") return `<div class="s-block swn swn-r"><div class="swn-in"><svg class="swn-arrow" viewBox="0 40 150 90" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="ghost" d="M64 44 C 58 88, 88 106, 140 106"/><path class="ghost" d="M123 92 L142 106 L123 120"/><path class="ink" pathLength="1" d="M64 44 C 58 88, 88 106, 140 106"/><path class="ink head" pathLength="1" d="M123 92 L142 106 L123 120"/></svg><div class="swn-text"><span class="swn-hand">${esc(s.hand)}</span>${s.body ? `<p>${txt(s.body)}</p>` : ""}</div></div></div>`;
        return `<div class="s-block swn"><div class="swn-in"><svg class="swn-arrow" viewBox="0 0 150 130" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="ghost" d="M74 4 C 84 70, 54 106, 10 106"/><path class="ghost" d="M27 92 L8 106 L27 120"/><path class="ink" pathLength="1" d="M74 4 C 84 70, 54 106, 10 106"/><path class="ink head" pathLength="1" d="M27 92 L8 106 L27 120"/></svg><div class="swn-text"><span class="swn-hand">${esc(s.hand)}</span>${s.body ? `<p>${txt(s.body)}</p>` : ""}</div></div></div>`;
      // altnote: hand-drawn arrow that draws in from the left edge to a handwritten note, then a row of alternate visuals
      // (Go For It flame difficulty scale under "Harder dares are worth more", bob 2026-12-09). Shares the .swn draw-in trigger.
      case "altnote": {
        const fl = '<svg viewBox="0 0 20 24"><path d="M10 1c1 4 6 6.5 6 13a6 6 0 0 1-12 0c0-3 1.5-5 3-6 0 2 1 3.5 2.5 3.5C9.5 8 8.5 5 10 1z"/></svg>';
        const shots = s.shots ? `<div class="alt-shots">${s.shots.map((f) => `<img src="${esc(f)}" alt="" loading="lazy">`).join("")}</div>` : ""; // altnote shots: earlier screens under a palette (Go For It soft arcade, bob 2026-12-31)
        const tiles = (s.scale || []).map((t, i) => `<div class="alt-tile" style="--c:${esc(t.color)};--i:${i}"><span class="alt-fl">${[0, 1, 2].map((k) => `<i class="${k <= i ? "on" : ""}">${fl}</i>`).join("")}</span><b>${esc(t.name)}</b><small class="mono">+${esc(String(t.pts))}</small></div>`).join("");
        return `<div class="s-block swn alt${s.shots ? " alt-sh" : ""}"${s.indent ? ` style="--alt-in:${esc(s.indent)}"` : ""}><div class="alt-head"><svg class="alt-arrow" viewBox="0 0 170 70" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="ghost" d="M4 4 C 8 44, 40 56, 160 54"/><path class="ghost" d="M144 43 L162 54 L144 66"/><path class="ink" pathLength="1" d="M4 4 C 8 44, 40 56, 160 54"/><path class="ink head" pathLength="1" d="M144 43 L162 54 L144 66"/></svg><div class="swn-text"><span class="swn-hand">${esc(s.hand)}</span>${s.body ? `<p>${txt(s.body)}</p>` : ""}</div></div>${tiles ? `<div class="alt-tiles">${tiles}</div>` : ""}${shots}${s.note ? `<p class="alt-note">${txt(s.note)}</p>` : ""}</div>`;
      }
      // link card: photo + short intro + button to another project page (Hexchange app -> object page, 2026-12-21)
      // feature: big clickable picture on top, question + how it works + button on a teal panel under it (Hexchange physical product, bob 2026-12-29)
      case "link": if (s.feature) return `<div class="s-block lkf"><div class="lkf-card"><a class="lkf-img" href="#${esc(s.to)}" aria-label="${esc(s.button || "Read more")}"><img src="${esc(s.src)}" alt="${esc(s.alt || "")}" loading="lazy" decoding="async"></a>
        <div class="lkf-txt"><div class="lkf-l"><h2>${esc(s.heading)}</h2><p>${txt(s.body)}</p><a class="lk-btn" href="#${esc(s.to)}">${esc(s.button || "Read more")} <span aria-hidden="true">→</span></a></div>
        <ol>${s.points.map((t) => `<li><span>${txt(t)}</span></li>`).join("")}</ol></div></div></div>`;
        return `<div class="s-block lk">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}<div class="lk-card">${s.src ? `<figure class="lk-img">${media({ src: s.src, ratio: s.ratio || "4/3", alt: s.alt || s.heading }, s.heading)}</figure>` : ""}<div class="lk-txt">${s.kicker ? `<span class="mono lk-k">${esc(s.kicker)}</span>` : ""}${s.body ? `<p>${txt(s.body)}</p>` : ""}${s.points ? `<ul>${s.points.map((t) => `<li>${txt(t)}</li>`).join("")}</ul>` : ""}<a class="lk-btn" href="#${esc(s.to)}">${esc(s.button || "Read more")} <span aria-hidden="true">→</span></a></div></div></div>`;
      // decisions: "on the object" -> "in the app" pairs, one card each (Hexchange app, 2026-12-21)
      case "decisions": return `<div class="s-block dc">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<div class="dc-list">${s.items.map((it, i) => `<div class="dc-it"><span class="mono dc-n">0${i + 1}</span><h3>${esc(it.title)}</h3><div class="dc-pair"><div class="dc-a"><span class="mono dc-k">${esc(s.leftLabel || "On the object")}</span><p>${txt(it.object)}</p></div><span class="dc-arrow" aria-hidden="true">→</span><div class="dc-b"><span class="mono dc-k">${esc(s.rightLabel || "In the app")}</span><p>${txt(it.app)}</p></div></div></div>`).join("")}</div></div>`;
      // youtube: embedded video (privacy-enhanced). url = any YouTube watch/share link; no url = placeholder box + optional channel link (Hexchange, 2026-12-21)
      // gaps: each gap from testing beside the screen that fixes it, sides alternating (Hexchange app, 2026-12-29)
      case "gaps": { // scrolling opens the gaps one by one beside one phone, see gapPin() (bob 2026-12-31)
        const pic = (it, main) => it.video ? `<video src="${esc(it.video)}" poster="${esc(it.src)}" muted loop playsinline preload="auto" aria-label="${esc(it.alt || it.title)}"></video>` : `<img src="${esc(it.src)}" alt="${esc(it.title)}"${main ? "" : ` loading="lazy"`}>`;
        return `<div class="s-block gpc-pin"${s.id ? ` id="${esc(s.id)}"` : ""}><div class="gpc"><div class="gpc-t"><h2>${esc(s.heading)}</h2>${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<ol class="gpc-list">${s.items.map((it, i) => `<li><button class="gpc-h" type="button"><span>Gap ${i + 1}</span><b>${esc(it.gap)}</b></button><div class="gpc-d"><div><p class="pf">${txt(it.proof)}</p><i aria-hidden="true">↓</i><div class="gpc-f"><span>In the app</span><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div><div class="gpc-shot"><div class="sol-ph"><div class="gpc-scr">${pic(it)}</div></div></div></div></div></li>`).join("")}</ol></div><div class="sol-ph"><div class="gpc-scr"><div class="gpc-strip">${s.items.map((it) => pic(it, true)).join("")}</div></div></div></div></div>`;
      }
      // flow: the same talk step by step, before and after; stuck: true marks where it breaks, fix: true where the app steps in
      case "flow": return `<div class="s-block fl"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p>${s.lanes.map((l, n) => `<div class="fl-lane${n ? " fl-new" : ""}"><b class="fl-h">${esc(l.title)}</b><ol>${l.steps.map((t) => `<li class="${t.stuck ? "stuck" : t.fix ? "fix" : ""}"><p>${txt(t.text)}</p>${t.stuck || t.fix ? `<span>${esc(t.stuck || t.fix)}</span>` : ""}</li>`).join("")}</ol></div>`).join("")}</div>`;
      // ring: the six stages around the hexagon, dark to light from the start, then one change shown as two cropped cards; ringBuild() fills it in (bob 2026-12-31)
      case "ring": {
        const RP = "M22.96,118 Q22.96,111.14 26.92,104.28 L60.58,45.98 Q68.5,32.26 84.34,32.26 L151.66,32.26 Q167.5,32.26 175.42,45.98 L209.08,104.28 Q217,118 209.08,131.72 L175.42,190.02 Q167.5,203.74 151.66,203.74 L84.34,203.74 Q68.5,203.74 60.58,190.02 L26.92,131.72 Q22.96,124.86 22.96,118", AT = [[32, 66, "end"], [118, 15, "middle"], [204, 66, "start"], [204, 179, "start"], [118, 229, "middle"], [32, 179, "end"]], c = s.card;
        const crop = (it) => `<figure><div class="brk-c"><img src="${esc(it.src)}" style="top:${-it.y * 602.8}%" alt="${esc(it.label)}" loading="lazy"></div><figcaption>${esc(it.label)}</figcaption></figure>`;
        return `<div class="s-block rgs"><div class="rg" data-names="${esc(JSON.stringify(s.stages.map((g) => g.name)))}"><div class="rg-t"><h2>${esc(s.heading)}</h2>${s.body.map((p) => `<p>${txt(p)}</p>`).join("")}</div><svg viewBox="-42 0 320 238" role="img" aria-label="${esc(s.alt)}"><path d="${RP}" stroke="#e6e5e4"/>${s.stages.map((g, i) => `<path class="sd" d="${RP}" pathLength="600" stroke="${esc(g.color)}" stroke-dashoffset="${-100 * i}"/>`).join("")}${AT.map(([x, y, t], i) => `<text class="rg-l" x="${x}" y="${y}" text-anchor="${t}">${esc(s.stages[i].name)}</text>`).join("")}<text class="rg-s" x="5" y="122.5" text-anchor="end">Start →</text><text class="rg-n" x="118" y="123"></text><text class="rg-k" x="118" y="142"></text></svg></div><ol class="stl">${s.stages.map((g) => `<li><i style="background:${esc(g.color)}"></i><h3>${esc(g.name)}</h3><p>${txt(g.text)}</p></li>`).join("")}</ol><div class="brk"><div class="brk-r"><div class="brk-t"><h2>${esc(c.heading)}</h2>${c.body.map((p) => `<p>${txt(p)}</p>`).join("")}</div><div class="brk-s">${crop(c.before)}<i aria-hidden="true">→</i>${crop(c.after)}</div></div></div></div>`;
      }
      // connect: words beside one phone, with a small note underneath; steps3: three numbered phones in a row (Hexchange 2026-12-29)
      case "connect": return `<div class="s-block cnx"><div class="cnx-t"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><ul>${s.points.map((p) => `<li><b>${esc(p.lead)}</b>${txt(p.text)}</li>`).join("")}</ul></div><div class="sol-ph"><img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy"></div>${s.note ? `<p class="cnx-note">${txt(s.note)}</p>` : ""}</div>`;
      // ask: options side by side; demo = you can try it, wire = an early gray wireframe instead of a real screen, src = a finished screen
      case "ask": {
        const cell = (it) => `<div class="ask-it${it.wire ? " lofi" : ""}${it.pick ? " top" : ""}"${it.demo ? ` data-ask="${esc(it.demo)}"` : ""}><div class="sol-ph">${it.wire ? WF[it.wire]() : `<img src="${esc(it.src || s.screen)}" alt="${esc(it.alt || "")}" loading="lazy">`}${it.demo ? ASK_UI[it.wire && ASK_UI[it.demo + "Lofi"] ? it.demo + "Lofi" : it.demo] : ""}</div><div class="ask-cap"><h3>${it.pick ? `<span class="won">${esc(it.title)}</span>` : esc(it.title)}</h3><p>${txt(it.body)}</p></div></div>`;
        const note = s.note ? `<p class="cnx-note ask-note">${txt(s.note)}</p>` : "";
        // big: the pick is one large phone, the other options sit small beside it
        if (s.big) return `<div class="s-block ask ask-big${s.wide ? " wide" : ""}${s.flip ? " flip" : ""}"><div class="ask-side"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="ask-small">${s.items.filter((it) => !it.pick).map(cell).join("")}</div>${note}</div>${s.items.filter((it) => it.pick).map(cell).join("")}</div>`;
        return `<div class="s-block ask"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="ask-row">${s.items.map(cell).join("")}</div>${note}</div>`;
      }
      // meet: one person's phone on each side, the real Hexchange between them
      case "meet": {
        const dots = `<span class="mt-dots" aria-hidden="true"><b></b><b></b><b></b></span>`; // small by the phone, big by the Hexchange
        const cap = (it) => `<div class="mt-cap"><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`, phone = (it) => `<div class="mt-it"><div class="sol-ph"><img src="${esc(it.src)}" alt="${esc(it.alt || it.title)}" loading="lazy"></div>${cap(it)}</div>`;
        return `<div class="s-block mt"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="mt-row">${phone(s.left)}<div class="mt-it mt-obj"><div class="mt-hex">${dots}<div class="mt-o"><i></i><img src="${esc(s.object.src)}" alt="${esc(s.object.alt)}" loading="lazy"></div>${dots}</div>${cap(s.object)}</div>${phone(s.right)}</div></div>`;
      }
      // notes: one phone in the middle, each decision pointing at its part of the screen (y = where, % of the phone's height)
      case "notes": return `<div class="s-block nt"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="nt-row"><div class="nt-ph"><div class="sol-ph"><img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy"><div class="nt-old">${WF[s.first]()}</div></div><button type="button" class="nt-btn" aria-pressed="false" data-on="${esc(s.back)}">${esc(s.toggle)}</button></div>${s.items.map((it, i) => `<div class="nt-it ${i % 2 ? "r" : "l"}" style="--y:${it.y};--y2:${it.was.y}"><div class="now"><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div><div class="was"><h3>${esc(it.was.title)}</h3><p>${txt(it.was.body)}</p></div></div>`).join("")}</div></div>`;
      // asked: the note and the two answers as big close-ups, no phones
      case "asked": return `<div class="s-block aq"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="aq-ui" role="img" aria-label="${esc(s.alt)}"><div class="aq-note"><p class="aq-app"><span class="aq-ic"><svg viewBox="-118 -118 236 236"><path d="${WF_HEX}"/></svg></span><span>${esc(s.note.app)}</span><span>${esc(s.note.when)}</span></p><b>${esc(s.note.title)}</b><p>${esc(s.note.text)}</p><p class="aq-live">${esc(s.note.live)}</p><div class="aq-ans"><span class="n">${esc(s.no)}</span><span class="y">${esc(s.yes)}</span></div></div></div><div class="aq-row">${s.items.map((it) => `<div><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`).join("")}</div></div>`;
      // hold: the ring in four states, no phones
      case "hold": return `<div class="s-block hd"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="hd-row">${s.items.map((it) => `<div class="hd-it${it.back ? " back" : ""}${it.fill === 1 ? " sent" : ""}"><div class="hd-ring"><svg viewBox="-118 -118 236 236" aria-hidden="true"><path pathLength="100" d="${WF_HEX}"/><path pathLength="100" d="${WF_HEX}" style="stroke-dasharray:${it.fill * 100} 200"/></svg><p><b>${esc(it.big)}</b>${esc(it.small)}</p></div><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`).join("")}</div></div>`;
      // looks: close-ups of each style instead of phones, the winner wide on top
      case "looks": return `<div class="s-block lk"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="lk-row">${s.items.map((it) => `<div class="lk-it${it.pick ? " pick" : ""}"><div class="lk-im" role="img" aria-label="The ring in the ${esc(it.title)} style" style="background:${esc(it.c[0])}">${lookRing(it)}</div><div class="lk-t opt-it"><h3>${it.pick ? `<span class="won">${esc(it.title)}</span>` : esc(it.title)}</h3><p class="pro">${txt(it.pro)}</p><p class="con">${txt(it.con)}</p></div></div>`).join("")}</div></div>`;
      case "steps3": return `<div class="s-block st3"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="st3-row">${s.items.map((it, i) => `<div class="st3-it"><div class="sol-ph"><img src="${esc(it.src)}" alt="${esc(it.alt || it.title)}" loading="lazy"></div><h3><i>${i + 1}</i>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`).join("")}</div></div>`;
      // options: versions side by side with a pro and a con each, the winner marked
      case "options": return `<div class="s-block opt"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="opt-row">${s.items.map((it) => `<div class="opt-it${it.pick ? " pick" : ""}">${s.phones ? `<div class="sol-ph"><img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy"></div>` : `<img class="opt-img" src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy">`}<h3>${esc(it.title)}${it.pick ? `<em>My pick</em>` : ""}</h3><p class="pro">${txt(it.pro)}</p><p class="con">${txt(it.con)}</p></div>`).join("")}</div></div>`;
      case "youtube": {
        const m = String(s.url || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
        // facade: thumbnail (s.poster, else YouTube's) + play button; click swaps in the player, autoplaying in place (Hexchange 2026-12-24)
        if (m && !s.inline) {
          const poster = s.poster || `https://i.ytimg.com/vi/${m[1]}/maxresdefault.jpg`;
          const fac = `<button type="button" class="media yt-fac" style="aspect-ratio:16/9" data-yt="${m[1]}" aria-label="Play ${esc(s.title || "video")}"><img src="${esc(poster)}" alt="" loading="lazy" decoding="async"><svg class="yt-play"${s.playX ? ` style="left:${esc(s.playX)}"` : ""} viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></button>`;
          const link = s.url || s.channel;
          return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}${fac}${link ? `<p class="mono" style="margin-top:12px"><a href="${esc(link)}" target="_blank" rel="noopener">${esc(s.linkLabel || "Watch on YouTube")} ↗</a></p>` : ""}</div>`;
        }
        const body = m ? `<div class="media yt" style="aspect-ratio:16/9"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="${esc(s.title || s.heading || "Video")}" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0;border-radius:12px"></iframe></div>` : ph("paste the YouTube link into this project file", "16/9", s.title || "YouTube video");
        const link = s.url || s.channel;
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}${body}${link ? `<p class="mono" style="margin-top:12px"><a href="${esc(link)}" target="_blank" rel="noopener">${esc(s.linkLabel || "Watch on YouTube")} ↗</a></p>` : ""}</div>`;
      }
      case "testing": return testing(s);
      case "solution": return solution(s);
      // wrong: what the app shows when the talk doesn't go to plan, one big tile + two small ones (no phones)
      case "wrong": {
        const sides = (n) => ["#2341ad", "#4b6bd8", "#7f9aea", "#a2b6f0", "#bfcdf6", "#d8e1fa"].slice(0, n).map((c, i) => `<path pathLength="600" d="${WF_HEX}" style="stroke:${c};stroke-dasharray:101 600;stroke-dashoffset:${-100 * i}"/>`).join("");
        const ui = {
          time: (u) => `<div class="wr-ring"><svg viewBox="-118 -118 236 236"><path d="${WF_HEX}"/></svg><p><b>${esc(u.big)}</b>${esc(u.small)}</p></div>`,
          wait: (u) => `<div class="wr-card"><b>${esc(u.title)}</b><p>${esc(u.text)}</p><div class="aq-ans"><span class="n">${esc(u.no)}</span><span class="y">${esc(u.yes)}</span></div></div>`,
          pause: (u) => `<div class="wr-card wr-pause"><svg viewBox="-118 -118 236 236"><path d="${WF_HEX}"/>${sides(3)}</svg><div><b>${esc(u.title)}</b><p>${esc(u.text)}</p></div></div>`
        };
        return `<div class="s-block wr"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><div class="wr-grid">${s.items.map((it) => `<div class="wr-it ${it.ui.kind}"><div class="wr-ui" aria-hidden="true">${ui[it.ui.kind](it.ui)}</div><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`).join("")}</div></div>`;
      }
      // works: what I'd measure (left) next to the apps that already exist (right)
      case "works": return `<div class="s-block wk"><div class="wk-m"><h2>${esc(s.heading)}</h2><p class="s-intro">${txt(s.intro)}</p><ol>${s.items.map((it) => `<li><svg viewBox="-118 -118 236 236" aria-hidden="true"><path d="${WF_HEX}"/></svg><div><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div></li>`).join("")}</ol></div><div class="wk-a"><h3 class="wk-h">${esc(s.apps.heading)}</h3><ul>${s.apps.items.map((it) => `<li><b>${esc(it.name)}</b><p>${txt(it.does)}</p><p class="us">${txt(it.us)}</p></li>`).join("")}</ul></div></div>`;
      case "learnings": return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<div class="lrn">${s.items.map((it) => `<div><h3>${esc(it.title)}</h3><p>${txt(it.body)}</p></div>`).join("")}</div></div>`;
      case "cols":
        // short labeled lists side by side (e.g. lighting layers)
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}<div class="cols">${s.items.map((it) => `<div class="col"><h3>${esc(it.title)}</h3><ul>${it.points.map((pt) => `<li>${txt(pt)}</li>`).join("")}</ul></div>`).join("")}</div></div>`;
      case "brief":
        {
          const dl = `<dl class="brief${s.heading ? "" : " bare"}">${s.items.map((i) => `<div><dt class="mono">${esc(i.label)}:</dt><dd${i.para ? ' class="brief-p"' : ""}>${i.points ? `<ul class="brief-pts">${i.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : esc(i.value)}</dd></div>`).join("")}</dl>`;
          return s.heading ? `<div class="s-block"><h2>${esc(s.heading)}</h2>${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}${dl}</div>` : dl;
        }
      case "figma": {
        const body = s.url
          ? `<iframe class="figma-frame" src="https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(s.url)}" allowfullscreen loading="lazy" title="Figma prototype"></iframe>
             <p class="mono"><a href="${esc(s.url)}" target="_blank" rel="noopener">Open in Figma ↗</a></p>`
          : ph("paste Figma share link into this project file", "16/10", "Figma prototype");
        return `<div class="s-block">${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${body}</div>`;
      }
      case "video":
        return s.src
          // heading/intro optional; poster shows before play (Statler flythrough, 2026-11-30)
          ? `${s.heading ? `<div class="s-block"><h2>${esc(s.heading)}</h2>${s.intro ? `<p class="s-intro">${txt(s.intro)}</p>` : ""}` : ""}<figure><video src="${esc(s.src)}"${s.poster ? ` poster="${esc(s.poster)}"` : ""}${s.scrollPlay ? ` data-scrollplay muted${s.rate ? ` data-rate="${esc(s.rate)}"` : ""}` : ""} controls playsinline preload="${s.scrollPlay ? "auto" : "metadata"}" style="width:100%;display:block"></video>${s.caption ? `<figcaption class="mono">${esc(s.caption)}</figcaption>` : ""}</figure>${s.heading ? "</div>" : ""}`
          : ph("", s.ratio || "16/9", "Video");
      default: return "";
    }
  }

  // Sections that share a "group" name are wrapped together and slide in as one chunk on scroll.
  function sectionsHTML(list) {
    const out = []; let n = 0;
    for (let i = 0; i < list.length; ) {
      const g = list[i].group;
      if (!g) { out.push(`<div class="grp solo">${section(list[i])}</div>`); i++; continue; }
      const items = []; while (i < list.length && list[i].group === g) items.push(list[i++]);
      n++;
      out.push(`<div class="grp"><div class="grp-head"><span class="mono">${String(n).padStart(2, "0")}</span><span class="grp-t">${esc(g)}</span></div>
        ${items.map((s, k) => `<div class="grp-item" style="--k:${k}">${section(s)}</div>`).join("")}</div>`);
    }
    return out.join("");
  }

  // stand-in poster for a film until a real poster image is added: title set in type on the film's colors
  function titleCard(im, ratio) {
    const m = /^(.*?)\s*\((\d{4})\)$/.exec(im.card || im.caption || "") || [0, im.card || im.caption || "", ""];
    const [c1, c2, ink] = im.tint;
    return `<div class="title-card" style="aspect-ratio:${esc(ratio)};--c1:${esc(c1)};--c2:${esc(c2)};--tc:${esc(ink || "#fff")}" role="img" aria-label="${esc(im.caption || "")}">
      <b>${esc(m[1])}</b>${m[2] ? `<span>${esc(m[2])}</span>` : ""}</div>`;
  }

  // coverFirst: the jump-to-prototype button sits right under the brief (Case / Challenge / Pain point), 2026-12-01
  function cfPlay(p, html) {
    if (!p.coverFirst || !p.play) return html;
    const i = html.indexOf('<dl class="brief'); const j = i < 0 ? -1 : html.indexOf("</dl>", i);
    if (j < 0) return html;
    return html.slice(0, j + 5) + `<div class="play-row cf-play"><button class="play-cta" type="button" data-jump="try-proto">${esc(p.play.label || "Jump to the prototype ↓")}</button></div>` + html.slice(j + 5);
  }

  function project(p) {
    if (p.items) return collPage(p);
    const par = p.parent && PROJECTS[p.parent] ? PROJECTS[p.parent] : null; // inside a collection: back goes to it, next stays in it
    // parent that isn't a collection (Hexchange object page -> Hexchange app, 2026-12-21): back and next both go to the parent
    const list = (par && par.items ? par.items : S.tabs[p.tab].projects).filter((s) => PROJECTS[s] && (!PROJECTS[s].locked || s === p.slug));
    const next = par && !par.items ? par : PROJECTS[list[(list.indexOf(p.slug) + 1) % list.length]];
    const spec = [["Role", p.role], ["Tools", p.tools], p.timeline ? ["Timeline", p.timeline] : ["Year", p.year]] // timeline replaces year when set (Statler, 2026-11-30)
      .map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${txt(v)}</dd></div>`).join("");
    // heroSplit: cover on the left, kicker + title + context + role/tools/timeline on the right, all at the top (Statler, bob 2026-12-01)
    if (p.heroSplit) return header(p.tab) + `<main class="view project-view">
      <section class="wrap p-head hs-head"><a class="crumb mono muted" href="#${p.tab}">← ${esc(S.tabs[p.tab].label)}</a>
        <div class="hero-split${p.heroSplit === "under" ? " hs-under" : ""}"><div class="hs-img">${media(p.cover, "Cover image")}</div>
          <div class="hs-txt"><div class="hs-top"><span class="mono muted">${esc(p.kicker)}</span>
            <div class="p-title"><h1>${esc(p.title)}</h1></div></div>
            <div class="hs-bot">${p.summaryLabel ? `<span class="summary-label mono muted">${esc(p.summaryLabel)}</span>` : ""}<p class="summary">${txt(p.summary)}</p></div>
            ${p.heroSplit === "under" ? "" : `<dl class="spec hs-spec">${spec}</dl>`}</div></div>${p.heroSplit === "under" ? `<dl class="spec hs-row">${spec}</dl>` : ""}
      </section>
      <section class="wrap sections">${sectionsHTML(p.sections || [])}</section>
      <section class="wrap proj-end">
        <a class="back-all" href="#${p.tab}"><span class="mono muted">Done with this one?</span><span class="t">← Back</span></a>
        ${next && next.slug !== p.slug ? `<a class="next-sm mono" href="#${next.slug}">Next project: ${esc(next.title)} →</a>` : ""}
      </section>
    </main>` + footer();
    // heroSide: the app screens cover on the left; title, role/tools/timeline, brief (first section) and jump button on the right (Hexchange, bob 2026-12-27)
    const side = p.heroSide && (p.sections || [])[0]?.type === "brief" ? p.sections[0] : null;
    const top = side ? `<section class="wrap p-head hs-head"><a class="crumb mono muted" href="#${p.tab}">← ${esc(S.tabs[p.tab].label)}</a>
        <div class="hero-side"><div class="op-card op-hex" role="img" aria-label="${esc(p.heroSide.alt || p.title)}"><div class="op-pic">${hexPic()}</div></div>
          <div class="hsd-txt"><div><h1>${esc(p.title)}</h1>${p.heroSide.line ? `<p class="hsd-line">${esc(p.heroSide.line)}</p>` : ""}</div>
            <dl class="spec">${spec}</dl>${section(side)}
            ${p.play ? `<button class="play-cta" type="button" data-jump="try-proto">${esc(p.play.label || "Jump to the prototype ↓")}</button>` : ""}</div></div>
      </section>
      <section class="wrap sections">${sectionsHTML(p.sections.slice(1))}</section>` : "";
    return header(p.tab) + `<main class="view project-view${p.coverFirst && !side ? " cover-first" : ""}">
      ${side ? top : `<section class="wrap p-head">
        <a class="crumb mono muted" href="#${par ? par.slug : p.tab}">← ${esc(par ? par.title : S.tabs[p.tab].label)}</a>
        <span class="mono muted">${esc(p.kicker)}</span>
        <div class="p-intro"><div class="p-title"><span class="dot p-dot" aria-hidden="true"></span><canvas class="seal big" data-seal="${esc(p.slug)}" aria-hidden="true"></canvas><h1>${esc(p.title)}</h1></div>${p.summaryLabel ? `<span class="summary-label mono muted">${esc(p.summaryLabel)}</span>` : ""}<p class="summary"${p.summaryExtend ? ` data-extend="${+p.summaryExtend}"` : ""}>${txt(p.summary)}</p>${p.hint ? `<span class="p-hint mono muted">${esc(p.hint)}</span>` : ""}${p.play ? `<div class="play-row"><button class="play-cta" type="button" data-jump="try-proto">${esc(p.play.label || "Jump to the prototype ↓")}</button></div>` : ""}</div>
      </section>
      <section class="wrap"><dl class="spec">${spec}</dl>${p.heroVideo ? `<div class="media hero-video" style="aspect-ratio:${esc(p.heroVideo.ratio || "16/9")}"><video src="${esc(p.heroVideo.src)}"${p.heroVideo.poster ? ` poster="${esc(p.heroVideo.poster)}"` : ""} autoplay muted loop playsinline preload="auto" aria-label="${esc(p.heroVideo.alt || p.title + " video")}"></video></div>` : p.hideCover ? "" : p.sideBrief ? `<div class="cover-brief">${media(p.cover, "Cover image")}<div class="cb-txt">${section(p.sideBrief)}</div></div>` : media(p.cover, "Cover image")}</section>
      <section class="wrap sections">${cfPlay(p, sectionsHTML(p.sections || []))}</section>`}
      <section class="wrap proj-end">
        <a class="back-all" href="#${par ? par.slug : p.tab}"><span class="mono muted">Done with this one?</span><span class="t">← Back</span></a>
        ${next && next.slug !== p.slug ? `<a class="next-sm mono" href="#${next.slug}">Next project: ${esc(next.title)} →</a>` : ""}
      </section>
    </main>` + (p.play && p.play.pill ? `<button class="float-pill" type="button" data-jump="try-proto" aria-label="${esc(p.play.pill)}">${p.play.thumb ? `<img src="${esc(p.play.thumb)}" alt="">` : ""}${esc(p.play.pill)}${p.play.time ? `<small>${esc(p.play.time)}</small>` : ""}</button>` : "") + footer();
  }

  function aboutBody() {
    const emails = (S.emails || [{ label: "Email", address: S.email }]).map((e, i) => `<li><div class="row">
        <span class="k">${esc(e.label)}</span><span class="v" id="email-${i}">${esc(e.address)}</span>
        <button class="copy copy-ic" type="button" data-copy="${i}" aria-label="Copy ${esc(e.address)}" title="Copy"><svg class="ic-copy" viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 5.5v-.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><svg class="ic-check" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></li>`).join("");
    const links = S.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">
        <span class="k">${esc(l.label)}</span><span class="v">${esc(l.handle || "")}</span><span>↗</span></a></li>`).join("");
    // "hidden: true" keeps a board saved in content/site.js without showing it
    const shown = (S.board || []).filter((b) => !b.hidden);
    const boards = shown.map((b, bi) => `<div class="pin-board${b.half ? " half" : ""}">
        <div class="pin-head"><span class="mono muted">${String(bi + 1).padStart(2, "0")}</span><h2>${esc(b.title)}</h2></div>
        <div class="pins${b.items.some((im) => im.back) ? " flips" : ""}" style="--n:${Math.min(b.items.length, 4)}">${b.items.map((im, i) => {
          const tilt = [-3, 2.2, -1.4, 3, -2.4, 1.6][(i + bi) % 6];
          const fix = (i + bi) % 2 ? `<span class="tape" aria-hidden="true"></span>` : `<canvas class="seal pin" data-seal="#${[237623, 245496, 110919, 142549][(i + bi) % 4]}" data-colors="${["1,1,1,3", "soft", "soft", "0,1"][(i + bi) % 4]}" aria-hidden="true"></canvas>`;
          return `<figure class="pinned ${b.shape || ""}${b.hand ? " hand" : ""}" style="--r:${tilt}deg">${fix}${(() => {
            const pic = !im.src && im.tint ? titleCard(im, im.ratio || b.ratio || "2/3") : media({ src: im.src, ratio: im.ratio || b.ratio || "4/5", alt: im.caption }, im.caption || b.title);
            // "back": the card flips on hover (tap on phones) to show this text
            if (im.review) {
              const m = String(im.caption || "").match(/^(.*?)\s*\((\d{4})\)$/) || [0, im.caption || "", ""];
              const stars = "★".repeat(Math.floor(im.stars || 0)) + (im.stars % 1 ? "½" : "");
              return `<div class="flip" tabindex="0" aria-label="${esc(m[1] + ": " + (im.stars || 0) + " stars. " + im.review)}"><div class="flip-in"><div class="flip-front">${pic}</div><div class="flip-back lb">
                <div class="lb-top"><span class="lb-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="lb-src">Letterboxd</span></div>
                <span class="lb-by">Review by Michelle</span>
                <b class="lb-title">${esc(m[1])} <span>${esc(m[2])}</span></b>
                <span class="lb-stars" aria-hidden="true">${stars}</span>
                <p>${txt(im.review)}</p>
                <span class="lb-foot">Imported from Letterboxd</span></div></div></div>`;
            }
            return im.back ? `<div class="flip" tabindex="0" aria-label="${esc((im.caption || "") + ": " + im.back)}"><div class="flip-in"><div class="flip-front">${pic}</div><div class="flip-back"><b>${esc(im.card || im.caption || "")}</b><p>${txt(im.back)}</p>${im.link ? `<a class="flip-link" href="${esc(im.link)}" target="_blank" rel="noopener">${esc(im.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))} ↗</a>` : ""}</div></div></div>` : pic;
          })()}${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ""}</figure>`;
        }).join("")}</div>${b.note ? `<span class="pin-note">${esc(b.note)}</span>` : ""}</div>`);
    // boards marked "half" sit two to a row (side by side) instead of each taking a full row
    let board = "";
    for (let i = 0; i < boards.length; i++) {
      const b = shown[i];
      if (b.half && shown[i + 1]?.half) { board += `<div class="pin-pair">${boards[i]}${boards[i + 1]}</div>`; i++; }
      else board += boards[i];
    }
    const snaps = (S.portrait || []).map((im, i) => `<figure class="snap snap-${i + 1}">${media({ src: im.src, ratio: im.ratio || "4/5", alt: im.label }, im.label)}</figure>`).join("");
    return `<section class="wrap about about-v3">
      <div class="about-text"><div class="about-dots" aria-hidden="true"><i></i><i></i><i></i></div><div class="about-marks" aria-hidden="true"><canvas class="seal mark" data-seal="michelle" data-colors="0,1"></canvas><canvas class="seal mark" data-seal="#237623" data-colors="1,1,1,3" data-scale="0.82"></canvas><canvas class="seal mark" data-seal="#245496" data-colors="soft" data-scale="0.62"></canvas></div><span class="mono muted">About</span><h1>Hi, I'm ${esc(S.name.split(" ")[0])}!</h1>
        ${String(S.about || "").split(/\n\s*\n/).map((para) => `<p>${txt(para)}</p>`).join("")}
        <ul class="links mono">${emails}${links}</ul>
        <div class="resume" id="resume-slot">
          <div><span class="mono muted">Resume</span><b>Michelle Choi · Resume</b><span class="muted small" id="resume-note">Coming soon</span></div>
          <a class="resume-btn mono" id="resume-btn" href="${esc(S.resume)}" target="_blank" rel="noopener" aria-disabled="true">View PDF ↗</a>
        </div></div>
      <div class="snaps">${snaps}</div>
    </section>
    ${board ? `<section class="wrap bulletin"><div class="b-title"><span class="mono muted">Off the clock</span><h2>Bulletin Board</h2></div>${board}</section>` : ""}`;
  }

  // ---------- router (plain #name hashes) ----------
  // home: as "Selected work" scrolls up, the cover recedes (moves up a little, shrinks, fades) underneath it
  let shiftOff = null;
  // sliding black pill behind the top menu: follows whichever link is .on (bob 2026-12-13). It remembers where it
  // was, so moving between home screens or opening a project page glides it from the old tab to the new one.
  let pillLast = null;
  addEventListener("resize", () => document.querySelectorAll(".ph-bar nav").forEach((n) => n._placePill && n._placePill(true)));
  function navPills() {
    document.querySelectorAll(".ph-bar nav").forEach((nav) => {
      if (nav.querySelector(".nav-pill")) return;
      const pill = document.createElement("i"); pill.className = "nav-pill"; pill.setAttribute("aria-hidden", "true");
      // the pill carries white copies of the labels, clipped to its shape, so a word turns white exactly where the
      // pill covers it while gliding (the real dark labels underneath never disappear)
      const ink = document.createElement("span"); ink.className = "np-ink";
      nav.querySelectorAll("a").forEach((a) => { const c = document.createElement("span"); c.textContent = a.textContent; ink.appendChild(c); });
      pill.appendChild(ink); nav.appendChild(pill);
      const sync = (x, top) => {
        [...ink.children].forEach((c, k) => { const a = nav.querySelectorAll("a")[k]; c.style.left = a.offsetLeft + "px"; c.style.top = a.offsetTop + "px"; c.style.width = a.offsetWidth + "px"; c.style.height = a.offsetHeight + "px"; });
        ink.style.transform = `translate(${-x}px, ${-top}px)`;
      };
      const place = (instant) => {
        const a = nav.querySelector("a.on");
        if (instant) pill.style.transition = "none";
        if (!a) { pill.style.opacity = "0"; }
        else {
          pill.style.opacity = "1";
          pill.style.transform = `translateX(${a.offsetLeft}px)`; pill.style.width = a.offsetWidth + "px"; pill.style.height = a.offsetHeight + "px"; pill.style.top = a.offsetTop + "px";
          sync(a.offsetLeft, a.offsetTop);
          pillLast = { x: a.offsetLeft, w: a.offsetWidth };
        }
        if (instant) { pill.offsetWidth; pill.style.transition = ""; }
      };
      // start where the pill last was (other page/screen), then slide to the current tab
      const a0 = nav.querySelector("a.on");
      if (pillLast && a0) {
        pill.style.transition = "none"; pill.style.opacity = "1"; pill.style.top = a0.offsetTop + "px"; pill.style.height = a0.offsetHeight + "px";
        pill.style.transform = `translateX(${pillLast.x}px)`; pill.style.width = pillLast.w + "px"; sync(pillLast.x, a0.offsetTop); pill.offsetWidth; pill.style.transition = "";
        requestAnimationFrame(() => place(false));
      } else place(true);
      new MutationObserver(() => place(false)).observe(nav, { subtree: true, attributes: true, attributeFilter: ["class"] });
      nav._placePill = place;
      // follow a swipe between home screens: glide from screen `from`'s tab to screen `to`'s tab as v goes 0 → 1
      // (the cover has no tab, so the pill fades in/out at the other end instead)
      nav._scrubPill = (from, to, v) => {
        const A = nav.querySelector(`a[data-go="${from}"]`), B = nav.querySelector(`a[data-go="${to}"]`);
        if (!A && !B) return;
        v = Math.min(1, Math.max(0, v)); const e = v * v * (3 - 2 * v), P = A || B, Q = B || A;
        const x = P.offsetLeft + (Q.offsetLeft - P.offsetLeft) * e, w = P.offsetWidth + (Q.offsetWidth - P.offsetWidth) * e;
        pill.style.transition = "none";
        pill.style.top = Q.offsetTop + "px"; pill.style.height = Q.offsetHeight + "px";
        pill.style.transform = `translateX(${x}px)`; pill.style.width = w + "px"; sync(x, Q.offsetTop);
        pill.style.opacity = String(!A ? e : !B ? 1 - e : 1);
        pillLast = { x, w };
        clearTimeout(nav._pt); nav._pt = setTimeout(() => { pill.style.transition = ""; }, 120);
      };
      if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => place(true)); // only while fonts load: otherwise this cut the glide short when changing pages
    });
  }

  function coverShift() {
    if (shiftOff) { shiftOff(); shiftOff = null; }
    if (document.querySelector(".phases")) return;
    const home = document.querySelector(".home");
    if (!home || !matchMedia("(min-width: 901px)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, scrollY / home.offsetHeight));
      const e = p * p * (3 - 2 * p);
      home.style.transform = `translateY(${-e * 8}vh) scale(${1 - e * 0.08})`;
      home.style.opacity = String(1 - e * 0.65);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    shiftOff = () => removeEventListener("scroll", onScroll);
  }

  function render() {
    const h = decodeURIComponent(location.hash.slice(1));
    let html;
    const PH = ONE_PAGE ? { digital: 0, physical: 1, about: 2 } : { digital: 1, physical: 2, about: 3 };
    if (ONE_PAGE && !PROJECTS[h]) { homePhase = PH[h] || 0; html = onePage(); }
    else if (h in PH) { homePhase = PH[h]; html = home(); }
    else if (PROJECTS[h] && PROJECTS[h].locked) { location.replace("#" + PROJECTS[h].tab); return; }
    else if (PROJECTS[h]) html = project(PROJECTS[h]);
    else { if (!h) homePhase = 0; html = home(); }
    app.innerHTML = html;
    app.dataset.page = PROJECTS[h] ? h : ""; // lets CSS style one project page (Statler rounded images, 2026-12-01)
    document.title = (PROJECTS[h]?.title ? PROJECTS[h].title + " · " : "") + S.name;
    if (ONE_PAGE && PH[h]) document.title = (h === "about" ? "About" : S.tabs.physical.label) + " · " + S.name;
    window.scrollTo(0, 0);
    wire();
    navPills();
    phases();
    hexCover(); document.querySelectorAll(".ask-it[data-ask]").forEach(askDemo); document.querySelectorAll(".gpc-pin").forEach(gapPin); document.querySelectorAll(".rg").forEach(ringBuild);
    document.querySelectorAll(".nt-btn").forEach((b) => { const off = b.textContent; b.addEventListener("click", () => { const on = b.closest(".nt").classList.toggle("old"); b.setAttribute("aria-pressed", on); b.textContent = on ? b.dataset.on : off; }); });
    dareCover();
    stlCover();
    liveCovers();
    coverShift();
    fitIntro();
    tryProto();
  }

  // prototype section: buttons that scroll to it, a floating "Try the prototype" pill shown while reading the
  // case study (hidden at the top and once the prototype is on screen), and the page background fading to light
  // lilac while the prototype section is in view, so it feels like its own space
  // the prototype tells the page when the notification is tapped (hide the "start here" note) or restarted (show it again)
  addEventListener("message", (e) => {
    const m = e.data && e.data.gfiProto; if (!m) return;
    document.querySelectorAll(".tap-note").forEach((n) => n.classList.toggle("gone", m === "started"));
  });
  let tryOff = null;
  function tryProto() {
    if (tryOff) { tryOff(); tryOff = null; }
    const root = document.documentElement;
    root.style.removeProperty("--paper"); root.style.removeProperty("--line");
    const target = document.getElementById("try-proto");
    if (!target) return;
    const jump = (e) => {
      const b = e.target.closest?.("[data-jump]"); if (!b) return;
      const el = document.getElementById(b.dataset.jump); if (!el) return;
      e.preventDefault();
      const bar = (document.querySelector(".bar")?.offsetHeight || 0) || (el.classList.contains("gpc-pin") ? 96 : 0); // the gaps: keep the heading clear of the menu
      const top = Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY - bar - 16));
      startJump(top);
      scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    document.addEventListener("click", jump);
    const pill = document.querySelector(".float-pill");
    const emb = target.querySelector(".embed");
    const grp = target.closest(".grp") || target;
    const shift = emb && emb.hasAttribute("data-shift");
    const hex = (c) => { c = c.trim().replace("#", ""); if (c.length === 3) c = [...c].map((x) => x + x).join(""); return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16)); };
    const cs = getComputedStyle(root);
    const P0 = hex(cs.getPropertyValue("--paper") || "#f4f2f0"), L0 = hex(cs.getPropertyValue("--line") || "#dcd7d6");
    const dark = P0[0] + P0[1] + P0[2] < 300;
    const P1 = dark ? [0x1d, 0x19, 0x30] : [0xec, 0xe6, 0xfb], L1 = dark ? [0x34, 0x2d, 0x52] : [0xd6, 0xcd, 0xf3];
    const mix = (a, b, t) => "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
    const clamp = (x) => Math.max(0, Math.min(1, x)), ease = (t) => t * t * (3 - 2 * t);
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight, g = grp.getBoundingClientRect(), e = (emb || target).getBoundingClientRect();
      if (shift) {
        const t = ease(clamp((vh * 0.9 - g.top) / (vh * 0.55))) * (1 - ease(clamp((vh * 0.45 - e.bottom) / (vh * 0.4))));
        if (t <= 0.001) { root.style.removeProperty("--paper"); root.style.removeProperty("--line"); }
        else { root.style.setProperty("--paper", mix(P0, P1, t)); root.style.setProperty("--line", mix(L0, L1, t)); }
      }
      if (pill) pill.classList.toggle("on", scrollY > vh * 0.6 && g.top > vh * 0.85);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    tryOff = () => { document.removeEventListener("click", jump); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }

  // animated covers play when at least ~40% is on screen, and reset once fully off screen so they replay
  let coverIO = null;
  function liveCovers() {
    if (coverIO) coverIO.disconnect();
    const els = [...document.querySelectorAll(".gfi-cover")].filter((e) => !e.closest(".phases")); if (!els.length) return; // home screens use the phase's play class
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("play")); return; }
    coverIO = new IntersectionObserver((list) => list.forEach((en) => {
      if (en.intersectionRatio >= 0.4) en.target.classList.add("play");
      else if (!en.isIntersecting) en.target.classList.remove("play");
    }), { threshold: [0, 0.4] });
    els.forEach((e) => coverIO.observe(e));
  }

  // project intro paragraph: right edge lines up with the end of the big title
  function fitIntro() {
    const intro = document.querySelector(".p-intro");
    if (!intro) return;
    const h1 = intro.querySelector("h1"), sum = intro.querySelector(".summary");
    if (!h1 || !sum) return;
    const set = () => {
      sum.style.maxWidth = "";
      const r = document.createRange(); r.selectNodeContents(h1);
      const right = r.getBoundingClientRect().right - intro.getBoundingClientRect().left;
      // data-extend: let the paragraph run this many px past the title (Statler Context, 2026-11-30)
      sum.style.maxWidth = Math.min(intro.clientWidth, Math.max(right, Math.min(560, intro.clientWidth)) + (+sum.dataset.extend || 0)) + "px";
    };
    set();
    document.fonts?.ready.then(set);
  }
  window.addEventListener("resize", () => fitIntro());

  function reveal() {
    // Hexchange app (2026-12-29): these sections come in piece by piece instead of as one block. The gaps
    // swipe in as text and phone side by side, or one gap at a time on phones.
    const stacked = matchMedia("(max-width: 760px)").matches;
    const PIECES = ".ask > h2, .ask > .s-intro, .ask-side > h2, .ask-side > .s-intro, .ask-it, .fl > h2, .fl > .s-intro, .fl-lane, .rg-t, .rg > svg, .stl > li, .brk-t, .brk-s, .opt > h2, .opt > .s-intro, .opt-it, .cnx-t, .cnx > .sol-ph, .cnx-note, .st3 > h2, .st3 > .s-intro, .st3-it, .mt > h2, .mt > .s-intro, .mt-it, .lk > h2, .lk > .s-intro, .lk-it, .nt > h2, .nt > .s-intro, .nt-ph, .nt-it, .aq > h2, .aq > .s-intro, .aq-ui, .aq-row > div, .hd > h2, .hd > .s-intro, .hd-it, .wr > h2, .wr > .s-intro, .wr-it, .wk-m > h2, .wk-m > .s-intro, .wk-m li, .wk-a, " + (stacked ? ".gpc-t > h2, .gpc-t > .s-intro, .gpc-list > li" : ".gpc-t, .gpc > .sol-ph");
    const items = [...document.querySelectorAll(".grp > *, .pin-board")].flatMap((el) => { const inner = el.querySelectorAll(PIECES); return inner.length ? [...inner] : [el]; });
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) return;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("reveal-on");
    items.forEach((el) => el.classList.add("rv"));
    // everything that enters in the same moment slides in one after another, top to bottom
    const seen = (es) => {
      if (JUMPING) return;
      es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((e, i) => { e.target.style.transitionDelay = (i * (rm ? 80 : 140)) + "ms"; e.target.classList.add("in"); ioFor(e.target).unobserve(e.target); });
    };
    const io = new IntersectionObserver(seen, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    // the gaps wait until a good part of them is on screen, so the swipe is seen
    const ioGap = new IntersectionObserver(seen, { threshold: 0.35 });
    const ioFor = (el) => el.closest(".gpc") ? ioGap : io;
    items.forEach((el) => ioFor(el).observe(el));
    jumpHooks.push(() => items.forEach((el) => { if (!el.classList.contains("in")) { ioFor(el).unobserve(el); ioFor(el).observe(el); } }));
    // fast scrolls can jump right past a section: show anything already above the screen
    // only on the way DOWN, and not during a jump, so sections skipped by the jump still slide in when scrolled back up
    let lastY = scrollY;
    const passed = () => { const down = scrollY > lastY; lastY = scrollY; if (JUMPING || !down) return; items.forEach((el) => { if (!el.classList.contains("in") && el.getBoundingClientRect().bottom < 0) { el.style.transitionDelay = "0ms"; el.classList.add("in"); ioFor(el).unobserve(el); } }); };
    addEventListener("scroll", passed, { passive: true });
  }

  function wire() {
    jumpHooks.length = 0;
    reveal();
    planAuto();
    flipAuto();
    drawAuto();
    videoAuto();
    swipeNote();
    nbxSwipe();
    if (window.Glyphs) {
      document.querySelectorAll("canvas[data-seal]").forEach((c) => Glyphs.seal(c, c.dataset.seal, c.dataset.colors === "soft" ? "soft" : c.dataset.colors ? c.dataset.colors.split(",").map(Number) : null));
      const cfg = {
        left: { seed: 7, cell: 20, soft: true, edge: "left" }, right: { seed: 31, cell: 20, soft: true, edge: "right" },
        digital: { seed: 11, cell: 13, colors: [0, 1] }, physical: { seed: 23, cell: 13, colors: [1, 3] }, about: { seed: 5, cell: 13, colors: [1, 3] }
      };
      document.querySelectorAll("canvas[data-field]").forEach((c) => Glyphs.field(c, cfg[c.dataset.field] || { seed: 3 }));
      const bg = document.getElementById("home-bg");
      if (bg && matchMedia("(min-width: 901px)").matches) {
        const home = bg.parentElement;
        const rel = (el) => { const r = el.getBoundingClientRect(), o = home.getBoundingClientRect(); return { left: r.left - o.left, right: r.right - o.left, top: r.top - o.top, bottom: r.bottom - o.top }; };
        Glyphs.field(bg, { seed: 53, cell: 20, soft: true, corners: {
          reach: 110,
          side: () => home.querySelector(".side").getBoundingClientRect().width,
          avoid: () => [rel(home.querySelector(".stage")), rel(home.querySelector(".scroll-cue"))]
        } });
      }
      const st = document.getElementById("streams");
      // bob 2026-12-08: on desktop (a real mouse) the dot columns give way to dots that appear under the cursor (cursorDots);
      // phones/tablets keep the dot row. CURSOR_DOTS = false brings the columns back everywhere.
      const fine = matchMedia("(hover: hover) and (pointer: fine)").matches, home0 = document.querySelector(".home.cover2");
      if (CURSOR_DOTS && fine && home0) { home0.classList.add("cdots-on"); cursorDots(home0); }
      else if (st && Glyphs.streams) Glyphs.streams(st, { count: 3 }); // 3 columns of dots, not 4 (bob 2026-11-24)
      const op = document.querySelector(".op-page");
      if (op && CURSOR_DOTS && fine) cursorDots(op, ".op-card", ".ph-bar, .ph-dots, .phase:not(.ph-one)"); // rainbow dots everywhere on the page; on the project covers only near the edges (bob 2026-12-29)
      const pg = document.querySelector(".peek-girl[data-src]");
      if (pg) { girlByI(pg); peekGirl(pg); }
      const orb = document.getElementById("orb");
      if (orb) Glyphs.orb(orb);
    }
    document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => {
      const el = document.getElementById("email-" + b.dataset.copy);
      navigator.clipboard?.writeText(el.textContent).then(() => { b.classList.add("done"); b.title = "Copied"; setTimeout(() => { b.classList.remove("done"); b.title = "Copy"; }, 1600); }).catch(() => {
        const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      });
    }));
    const rb = document.getElementById("resume-btn");
    if (rb) fetch(S.resume, { method: "HEAD" }).then((r) => {
      if (r.ok) { rb.removeAttribute("aria-disabled"); document.getElementById("resume-slot").classList.add("ready"); document.getElementById("resume-note").textContent = "PDF · opens in a new tab"; }
    }).catch(() => {});
    const btn = document.getElementById("copy-email");
    if (btn) btn.addEventListener("click", () => {
      navigator.clipboard?.writeText(S.email).then(() => { btn.textContent = "Copied"; }).catch(() => {
        const r = document.createRange(); r.selectNodeContents(document.getElementById("email"));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      });
    });
    // hover preview of the cover on the home index
    const peek = document.querySelector(".peek");
    if (!peek) return;
    document.querySelectorAll(".index a").forEach((a) => {
      a.addEventListener("mouseenter", () => { peek.innerHTML = media({ src: a.dataset.cover, ratio: a.dataset.ratio }, "Cover"); peek.classList.add("on"); });
      a.addEventListener("mouseleave", () => peek.classList.remove("on"));
      a.addEventListener("mousemove", (e) => { peek.style.left = e.clientX + 150 + "px"; peek.style.top = e.clientY + "px"; });
    });
  }

  function boot() {
    app = document.getElementById("app");
    window.addEventListener("hashchange", render);
    // intro animation plays once, on first open (see "intro" in style.css)
    document.documentElement.classList.add("intro");
    render();
    setTimeout(() => document.documentElement.classList.remove("intro"), 1400);
  }
})();

// YouTube facade: swap the thumbnail for the real player and start it, without leaving the page
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest(".yt-fac"); if (!b) return;
  const f = document.createElement("div"); f.className = "media yt"; f.style.aspectRatio = "16/9";
  f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1" title="${b.getAttribute("aria-label") || "Video"}" allow="autoplay; accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="width:100%;height:100%;border:0;border-radius:12px"></iframe>`;
  b.replaceWith(f);
});
