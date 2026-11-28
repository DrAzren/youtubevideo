/* Scenes 01–09: hook (manic → depressed → one illness?), title, ancient Greece, four humours, Aretaeus, forgotten, Paris 1854 */
(function () {
  const H = HF;
  const { tl, S, at, mk, box, img, letters, words, icon, paperCard, fadeIn, popIn, fadeOut, slideIn, revealLetters, wipeIn, drawLine, drawSVG, cam, flicker, dust, lowerThird, sfx, rng, E } = H;

  // ---------- extra icons ----------
  const I = (d) => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  Object.assign(H.ICON, {
    battery: I('<rect x="8" y="20" width="44" height="24" rx="4"/><path d="M52 28h4v8h-4"/>'),
    bolt: I('<path d="M36 6L14 36h16l-4 22 22-30H32z"/>'),
    money: I('<rect x="8" y="18" width="48" height="28" rx="4"/><circle cx="32" cy="32" r="7"/><path d="M14 24v.5M50 40v.5"/>'),
    bulb: I('<path d="M24 40c-6-4-9-10-8-17a16 16 0 0 1 32 0c1 7-2 13-8 17v6H24z"/><path d="M26 52h12M28 58h8"/>'),
    shower: I('<path d="M14 54V18a8 8 0 0 1 16 0"/><path d="M22 26h16l-2 6H24z"/><path d="M26 38v4M32 38v6M38 38v4M29 48v4M35 48v4"/>'),
    kidney: I('<path d="M24 10c-10 0-16 10-14 22s10 22 18 20c6-2 4-10 2-14s2-8 2-12-2-16-8-16z"/><path d="M40 10c10 0 16 10 14 22s-10 22-18 20c-6-2-4-10-2-14s-2-8-2-12 2-16 8-16z"/>'),
    thyroid: I('<path d="M32 22c-4-10-20-12-20 6 0 14 10 20 16 16 3-2 4-8 4-12 0 4 1 10 4 12 6 4 16-2 16-16 0-18-16-16-20-6z"/><path d="M32 8v14"/>'),
    sleep: I('<path d="M38 12a20 20 0 1 0 14 28 16 16 0 0 1-14-28z"/><path d="M44 10h8l-8 8h8"/>'),
    cycle: I('<path d="M50 26A20 20 0 0 0 14 22M14 38a20 20 0 0 0 36 4"/><path d="M14 12v10h10M50 52V42H40"/>'),
    hospital: I('<rect x="12" y="16" width="40" height="40" rx="2"/><path d="M28 30h8M32 26v8M24 56V46h16v10M22 16V8h20v8"/>'),
    question: I('<path d="M22 22a10 10 0 1 1 14 9c-3 2-4 4-4 8"/><path d="M32 48v.5"/>'),
  });

  // ---------- shared scene helpers ----------
  function plate(parent, src, t0, t1, from, to, cls) {
    const wrap = box(parent, 0, 0, 1920, 1080, "", null, { overflow: "hidden" });
    const inner = box(wrap, 0, 0, 1920, 1080, "");
    img(inner, src, cls || "plate");
    cam(inner, t0, t1, from || { scale: 1.0 }, to || { scale: 1.08 });
    return { wrap, inner };
  }
  function grade(parent, kind) {
    const g = box(parent, 0, 0, 1920, 1080, "", null, { pointerEvents: "none" });
    if (kind === "sepia") Object.assign(g.style, { background: "linear-gradient(rgba(120,82,40,0.16), rgba(60,36,18,0.22))", mixBlendMode: "multiply" });
    if (kind === "night") Object.assign(g.style, { background: "linear-gradient(rgba(10,20,45,0.28), rgba(5,10,25,0.4))", mixBlendMode: "multiply" });
    if (kind === "teal") Object.assign(g.style, { background: "linear-gradient(rgba(19,35,63,0.25), rgba(40,90,95,0.18))", mixBlendMode: "multiply" });
    if (kind === "cold") Object.assign(g.style, { background: "linear-gradient(rgba(40,60,80,0.35), rgba(20,30,45,0.45))", mixBlendMode: "multiply" });
    if (kind === "dim") Object.assign(g.style, { background: "rgba(8,14,28,0.62)" });
    return g;
  }
  // edge gradients: keep the class's own anchoring (shade-r is anchored right), only override the size
  function shade(parent, side, size) {
    const st = {};
    if (size) st[side === "b" ? "height" : "width"] = size;
    return mk("div", "shade-" + side, parent, null, st);
  }
  function text(parent, x, y, w, html, cls, style) {
    return box(parent, x, y, w, null, cls || "", html, style);
  }
  function chip(parent, x, y, iconName, label, opts = {}) {
    const c = box(parent, x, y, opts.w || null, null, "card chip " + (opts.cls || ""), null, opts.style || {});
    const ic = mk("div", "icon", c, H.ICON[iconName], { width: (opts.is || 54) + "px", height: (opts.is || 54) + "px", color: opts.ic || "var(--gold3)", flex: "none" });
    const l = mk("div", "", c, label);
    return { c, ic, l };
  }
  function ringPulse(parent, cx, cy, t0, n, color, maxR = 420, gap = 0.55) {
    for (let i = 0; i < n; i++) {
      const r = box(parent, cx - 20, cy - 20, 40, 40, "dot", null, { border: `2px solid ${color}` });
      tl.fromTo(r, { scale: 0.3, opacity: 0.9 }, { scale: maxR / 20, opacity: 0, duration: 2.2, ease: "power1.out" }, t0 + i * gap);
    }
  }
  function burst(parent, x, y, t, color = "var(--gold2)", n = 10, seed = 3) {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, d = 60 + r() * 60;
      const p = box(parent, x - 3, y - 3, 6, 6, "dot", null, { background: color });
      tl.fromTo(p, { x: 0, y: 0, opacity: 1, scale: 1 }, { x: Math.cos(a) * d, y: Math.sin(a) * d, opacity: 0, scale: 0.3, duration: 0.9, ease: "power3.out" }, t);
    }
  }
  function ornament(parent, x, y, w, t) {
    const l1 = box(parent, x, y, w / 2 - 22, 2, "rule");
    const l2 = box(parent, x + w / 2 + 22, y, w / 2 - 22, 2, "rule", null, { transformOrigin: "right center" });
    const d = box(parent, x + w / 2 - 8, y - 7, 16, 16, "", null, { background: "var(--gold)", transform: "rotate(45deg)" });
    drawLine(l1, t, 0.8); drawLine(l2, t, 0.8); popIn(d, t + 0.5, 0.5, 0);
    return [l1, l2, d];
  }
  // SVG path from a function f(u) in [-1, 1] over u in [0, 1]
  function wavePath(w, h, fn, n = 160) {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = u * w, y = h / 2 - fn(u) * (h / 2 - 6);
      d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  }
  // a mood line: gold above the midline (mania), teal below (depression)
  function moodWave(parent, x, y, w, h, fn, opts = {}) {
    const id = "mw" + Math.round(x + y * 7 + w * 3 + h);
    const g = box(parent, x, y, w, h, "", null, { overflow: "visible" });
    const d = wavePath(w, h, fn, opts.n || 160);
    g.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="${h}" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#e3c98f"/><stop offset="0.47" stop-color="#e3c98f"/><stop offset="0.53" stop-color="#7fb3ae"/><stop offset="1" stop-color="#7fb3ae"/></linearGradient></defs>
      ${opts.axis === false ? "" : `<path class="axis" d="M0 ${h / 2} H${w}" stroke="rgba(245,238,223,0.35)" stroke-width="2" stroke-dasharray="6 8"/>`}
      <path class="wave" d="${d}" fill="none" stroke="${opts.color || `url(#${id})`}" stroke-width="${opts.sw || 6}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    return { g, path: g.querySelector(".wave"), axis: g.querySelector(".axis") };
  }
  // engraved silhouette medallion (no AI faces of historical people)
  function medallion(parent, x, y, size, name, sub, opts = {}) {
    const m = box(parent, x, y, size, size + 110, "");
    const disc = box(m, 0, 0, size, size, "dot", null, { background: "radial-gradient(circle at 40% 35%, #2a4672, #0e1a30 75%)", border: "4px solid var(--gold)", boxShadow: "0 14px 34px rgba(0,0,0,.45), inset 0 0 0 10px rgba(201,164,92,.18)", overflow: "hidden" });
    const sil = mk("div", "abs", disc, `<svg viewBox="0 0 100 100" width="${size}" height="${size}"><path d="M50 22c-9 0-15 7-15 16 0 7 3 12 7 15-2 3-4 5-12 7-9 2-15 8-17 20h74c-2-12-8-18-17-20-8-2-10-4-12-7 4-3 7-8 7-15 0-9-6-16-15-16z" fill="rgba(227,201,143,0.30)" ${opts.flip ? 'transform="translate(100 0) scale(-1 1)"' : ""}/></svg>`, { left: "0", top: "0" });
    const n = text(m, -80, size + 18, size + 160, name, "serif", { textAlign: "center", fontSize: (opts.fs || 34) + "px", fontWeight: "700", color: "var(--ivory)" });
    const s = sub ? text(m, -80, size + 26 + (opts.fs || 34) * 1.3, size + 160, sub, "kicker", { textAlign: "center", fontSize: "18px" }) : null;
    return { m, disc, sil, n, s };
  }
  // hold the last frame of a clip after it ends, with a slow push
  function holdLast(parent, v, src, t1, to) {
    const w = box(parent, 0, 0, 1920, 1080, "", null, { overflow: "hidden", opacity: 0 });
    const inner = box(w, 0, 0, 1920, 1080, "");
    img(inner, src, "cover");
    tl.set(w, { opacity: 1 }, v.start + v.dur - 0.6);
    cam(inner, v.start + v.dur - 0.6, t1, { scale: 1.0 }, to || { scale: 1.08 });
    return { w, inner };
  }
  // count a number from a → b, formatting with fmt
  function counter(el, a, b, t, d, fmt) {
    const o = { v: a };
    el.textContent = fmt(a);
    tl.to(o, { v: b, duration: d, ease: "power2.inOut", onUpdate: () => { el.textContent = fmt(o.v); } }, t);
  }
  Object.assign(H, { plate, grade, shade, text, chip, ringPulse, burst, ornament, wavePath, moodWave, medallion, holdLast, counter });

  // ======================= S01 — hook: three nights without sleep =======================
  S.s01 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start);
    const v = PLAN.videos.v1;
    plate(b, "assets/img/b01_manic.jpg", 0, v.start + 0.6, { scale: 1.0 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/r1_manic_last.jpg", sc.end, { scale: 1.12, x: -60, y: -10 });
    box(b, 0, 0, 1920, 1080, "vignette");
    shade(f, "r", "52%");

    // three moons: "tiga malam berturut-turut"
    const tM = T("tiga malam");
    const moons = [0, 1, 2].map((i) => icon(f, "moon", 1220 + i * 120, 150, 92, "var(--gold2)"));
    moons.forEach((m, i) => { popIn(m, tM + i * 0.22, 0.45, 0.4); sfx("pop", tM + i * 0.22, 0.35); });
    const k1 = text(f, 1220, 262, 640, "3 MALAM", "h-md", { color: "var(--ivory)", fontSize: "72px", letterSpacing: ".04em" });
    const k2 = text(f, 1224, 354, 640, "TAK TIDUR", "kicker", { fontSize: "30px" });
    slideIn(k1, tM + 0.3, 30, 0, 0.6); slideIn(k2, T("dia tak tidur") - 0.1, 30, 0, 0.6);

    // energy: a battery that fills to the top
    const tP = T("tak rasa penat");
    const bat = box(f, 1224, 430, 300, 110, "", null, { opacity: 0 });
    const bi = mk("div", "icon", bat, H.ICON.battery, { width: "140px", height: "140px", color: "var(--gold2)", position: "absolute", left: "0", top: "-16px" });
    const fill = box(bat, 21, 41, 82, 42, "", null, { background: "var(--gold2)", transformOrigin: "left center", borderRadius: "3px" });
    const pct = text(bat, 160, 26, 200, "0%", "serif", { fontSize: "56px", fontWeight: "700", color: "var(--gold2)" });
    tl.to(bat, { opacity: 1, duration: 0.4 }, tP - 0.4);
    tl.fromTo(fill, { scaleX: 0.05 }, { scaleX: 1, duration: 1.0, ease: "power2.out" }, tP - 0.2);
    counter(pct, 0, 100, tP - 0.2, 1.0, (x) => Math.round(x) + "%");
    sfx("riser", tP - 0.6, 0.25);
    void bi;

    // grandiosity and the rush: chips stack in
    const items = [["paling bijak", "bulb", "“Paling bijak dalam bilik”"], ["bercakap laju", "voice", "Bercakap laju"], ["belanja duit", "money", "Belanja sampai habis gaji"], ["ubah dunia", "globe", "“Boleh ubah dunia”"]];
    const chips = items.map(([ph, ic, l], i) => {
      const t = T(ph) - 0.15;
      const c = chip(f, 1224, 560, ic, l, { cls: "glass", ic: "var(--gold2)", is: 46, style: { fontSize: "30px", padding: "14px 26px" } });
      slideIn(c.c, t, 40, 0, 0.45);
      sfx(i % 2 ? "click" : "pop", t, 0.4);
      return { c, t };
    });
    // each chip pushes the earlier ones up, keeping the stack tidy
    chips.forEach((ch, i) => {
      chips.slice(0, i).forEach((prev, j) => tl.to(prev.c.c, { y: -(i - j) * 92, opacity: 1 - (i - j) * 0.18, duration: 0.45, ease: E.out }, ch.t));
    });
    tl.to([bat, k1, k2, ...moons], { y: -30, opacity: 0, duration: 0.5 }, T("bercakap laju") - 0.3);
    burst(f, 1260, 590, T("ubah dunia"), "var(--gold2)", 14, 9);
    tl.to(chips.map((c) => c.c.c), { opacity: 0, x: 40, duration: 0.6 }, sc.end - 1.4);
  };

  // ======================= S02 — two months later =======================
  S.s02 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v2;
    plate(b, "assets/img/b02_depressed.jpg", sc.start, v.start + 0.6, { scale: 1.0 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/r2_bed_last.jpg", sc.end, { scale: 1.1, x: 40 });
    grade(b, "cold");
    box(b, 0, 0, 1920, 1080, "vignette");
    shade(f, "l", "50%");

    // calendar flips: 2 BULAN KEMUDIAN
    const tB = T("dua bulan kemudian");
    const cal = box(f, 120, 150, 170, 170, "card", null, { borderRadius: "14px", overflow: "hidden" });
    const head = box(cal, 0, 0, 170, 44, "", null, { background: "var(--burg)" });
    const num = text(cal, 0, 52, 170, "0", "serif", { textAlign: "center", fontSize: "88px", fontWeight: "800", color: "var(--navy)" });
    void head;
    popIn(cal, tB - 0.2, 0.5);
    counter(num, 0, 2, tB, 0.9, (x) => String(Math.round(x)));
    const tx = text(f, 320, 170, 760, "BULAN KEMUDIAN", "h-md", { fontSize: "62px", color: "var(--ivory)" });
    slideIn(tx, tB + 0.2, -30, 0, 0.6);
    sfx("flip", tB, 0.6); sfx("flip", tB + 0.45, 0.5);

    // the same battery, now nearly empty
    const tK = T("tak mampu bangun");
    const bat = box(f, 124, 380, 300, 110, "", null, { opacity: 0 });
    mk("div", "icon", bat, H.ICON.battery, { width: "140px", height: "140px", color: "var(--teal2)", position: "absolute", left: "0", top: "-16px" });
    const fill = box(bat, 21, 41, 82, 42, "", null, { background: "var(--teal2)", transformOrigin: "left center", borderRadius: "3px" });
    const pct = text(bat, 160, 26, 200, "100%", "serif", { fontSize: "56px", fontWeight: "700", color: "var(--teal2)" });
    tl.to(bat, { opacity: 1, duration: 0.4 }, tK - 0.4);
    tl.fromTo(fill, { scaleX: 1 }, { scaleX: 0.06, duration: 1.4, ease: "power2.inOut" }, tK - 0.2);
    counter(pct, 100, 5, tK - 0.2, 1.4, (x) => Math.round(x) + "%");
    sfx("down", tK - 0.2, 0.5);

    const items = [["nak mandi", "shower", "Nak mandi pun rasa berat"], ["hidup dia dah", "weight", "Hidup rasa tiada makna"]];
    items.forEach(([ph, ic, l], i) => {
      const t = T(ph) - 0.15;
      const c = chip(f, 124, 540 + i * 100, ic, l, { cls: "glass", ic: "var(--teal2)", is: 46, style: { fontSize: "30px", padding: "14px 26px" } });
      slideIn(c.c, t, -40, 0, 0.5);
      sfx("swipe", t, 0.35);
    });
  };

  // ======================= S03 — two people, or one illness? =======================
  S.s03 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    const L = box(b, 0, 0, 960, 1080, "", null, { overflow: "hidden" });
    const Li = box(L, -480, 0, 1920, 1080, ""); img(Li, "assets/img/b01_manic.jpg", "cover");
    const R = box(b, 960, 0, 960, 1080, "", null, { overflow: "hidden" });
    const Ri = box(R, -480, 0, 1920, 1080, ""); img(Ri, "assets/img/b02_depressed.jpg", "cover");
    grade(R, "cold");
    const t0 = sc.start + 0.2;
    tl.fromTo(L, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: E.out }, t0);
    tl.fromTo(R, { x: 200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: E.out }, t0 + 0.1);
    cam(Li, t0, sc.end, { scale: 1.05 }, { scale: 1.14, x: 40 });
    cam(Ri, t0, sc.end, { scale: 1.05 }, { scale: 1.14, x: -40 });
    sfx("split", t0, 0.6);
    box(b, 0, 0, 1920, 1080, "vignette");
    const dim = box(b, 0, 0, 1920, 1080, "", null, { background: "rgba(8,13,26,0.45)" });
    void dim;
    const div = box(f, 958, 0, 4, 1080, "", null, { background: "var(--gold)", transformOrigin: "top center" });
    drawLine(div, t0 + 0.3, 0.8, "y");
    // labels on each side
    const lA = text(f, 120, 130, 700, "ORANG A?", "kicker", { fontSize: "30px", color: "var(--gold2)" });
    const lB = text(f, 1080, 130, 700, "ORANG B?", "kicker", { fontSize: "30px", color: "var(--teal2)" });
    fadeIn(lA, T("keliru") - 0.2, 0.5, { y: -16 }); fadeIn(lB, T("keliru"), 0.5, { y: -16 });
    // "dua orang yang berbeza ke?"
    const tD = T("dua orang yang berbeza");
    const q1 = text(f, 0, 330, 1920, "", "h-lg", { textAlign: "center", color: "var(--ivory)", textShadow: "0 6px 30px rgba(0,0,0,.7)" });
    const w1 = words(q1, "Dua orang berbeza?");
    tl.fromTo(w1, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: E.out, stagger: 0.12 }, tD - 0.1);
    sfx("pop", tD, 0.4);
    // "atau satu penyakit yang sama?" — the split closes into one continuous mood line
    const tS = T("satu penyakit");
    tl.to(q1, { opacity: 0, y: -40, duration: 0.5 }, tS - 0.7);
    tl.to(div, { scaleY: 0, duration: 0.6, ease: "power2.in" }, tS - 0.6);
    tl.to(dim, { opacity: 1.6, duration: 0.6 }, tS - 0.6);
    tl.to([lA, lB], { opacity: 0, duration: 0.4 }, tS - 0.6);
    const mw = moodWave(f, 160, 260, 1600, 380, (u) => Math.sin(u * Math.PI * 4) * (0.75 + 0.2 * Math.sin(u * 9)), { sw: 7 });
    drawSVG(mw.path, tS - 0.5, 2.2);
    fadeIn(mw.axis, tS - 0.5, 0.6);
    const q2 = text(f, 0, 690, 1920, "", "h-md", { textAlign: "center", color: "var(--gold2)", fontSize: "70px", textShadow: "0 6px 26px rgba(0,0,0,.7)" });
    const w2 = words(q2, "Atau… satu penyakit yang sama?");
    tl.fromTo(w2, { opacity: 0, y: 30, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: E.out, stagger: 0.1 }, tS - 0.2);
    sfx("whoosh_soft", tS - 0.6, 0.5); sfx("accent", tS, 0.5);
  };

  // ======================= S04 — title =======================
  S.s04 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    const gl = box(b, 560, 140, 800, 800, "glow", null, { background: "radial-gradient(circle, rgba(227,201,143,.35), rgba(227,201,143,0) 65%)" });
    tl.fromTo(gl, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 3, ease: "sine.inOut" }, sc.start);
    dust(b, 40, 404, sc.start, sc.end, { color: "rgba(227,201,143,.95)", op: 0.6, rise: 90, max: 4 });
    // ~2,000 years counter
    const tY = T("dua ribu tahun");
    const yc = text(f, 0, 330, 1920, "0", "h-xl", { textAlign: "center", color: "var(--ivory)", fontSize: "170px" });
    const ys = text(f, 0, 520, 1920, "TAHUN MENCARI JAWAPAN", "kicker", { textAlign: "center", fontSize: "34px" });
    tl.fromTo(yc, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, ease: E.out }, tY - 0.5);
    counter(yc, 0, 2000, tY - 0.5, 1.4, (x) => "± " + Math.round(x).toLocaleString("en-US"));
    fadeIn(ys, tY + 0.4, 0.6, { y: 20 });
    sfx("tick", tY - 0.4, 0.4); sfx("tick", tY, 0.4); sfx("tick", tY + 0.4, 0.4);
    const tB = T("bipolar mood disorder");
    tl.to([yc, ys], { opacity: 0, y: -40, filter: "blur(8px)", duration: 0.6 }, tB - 1.2);
    // the two poles swinging on one axis
    const sym = box(f, 860, 150, 200, 260, "");
    const axis = box(sym, 98, 30, 4, 200, "", null, { background: "rgba(245,238,223,0.6)", transformOrigin: "50% 50%" });
    const pg = box(sym, 70, 0, 60, 60, "dot", null, { background: "radial-gradient(circle at 35% 35%, #f6e2b0, #c9a45c 70%)", boxShadow: "0 0 30px rgba(227,201,143,.8)" });
    const pt = box(sym, 70, 200, 60, 60, "dot", null, { background: "radial-gradient(circle at 35% 35%, #bfe3de, #4f8a8b 70%)", boxShadow: "0 0 30px rgba(127,179,174,.8)" });
    tl.fromTo(sym, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.8, ease: E.back }, tB - 0.9);
    tl.fromTo(sym, { rotation: -28 }, { rotation: 28, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: 4 }, tB - 0.2);
    void axis; void pg; void pt;
    const k = text(f, 0, 450, 1920, "SEJARAH", "kicker", { textAlign: "center", fontSize: "34px", letterSpacing: ".6em" });
    const h = text(f, 0, 500, 1920, "", "h-xl", { textAlign: "center", color: "var(--ivory)", fontSize: "176px", letterSpacing: ".06em" });
    const hl = letters(h, "BIPOLAR");
    const sub = text(f, 0, 700, 1920, "MOOD DISORDER", "serif", { textAlign: "center", fontSize: "54px", fontWeight: "600", color: "var(--gold2)", letterSpacing: ".3em" });
    sfx("riser", tB - 3.0, 0.5);
    fadeIn(k, tB - 0.6, 0.6, { y: -20 });
    revealLetters(hl, tB - 0.3, { stagger: 0.06 });
    fadeIn(sub, tB + 0.7, 0.7, { y: 20 });
    ornament(f, 660, 790, 600, tB + 1.0);
    sfx("boom", tB - 0.2, 0.7); sfx("shimmer", tB + 0.8, 0.4);
    const tag = text(f, 0, 830, 1920, "Dari Hippocrates ke Lithium", "garamond", { textAlign: "center", fontStyle: "italic", fontSize: "44px", color: "var(--parch)" });
    fadeIn(tag, T("jom kita tengok") - 0.2, 0.8, { y: 16 });
  };

  // ======================= S05 — ancient Greece: Hippocrates =======================
  S.s05 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v3;
    plate(b, "assets/img/b03_greek_stoa.jpg", sc.start, v.start + 0.6, { scale: 1.12, x: 60 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/r3_greek_last.jpg", sc.end, { scale: 1.1, x: -30 });
    grade(b, "sepia");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "b");
    // place + era
    const tG = T("greek purba");
    const pl = text(f, 110, 150, 900, "GREEK PURBA", "h-md", { fontSize: "66px", color: "var(--ivory)", textShadow: "0 4px 20px rgba(0,0,0,.6)" });
    const er = text(f, 114, 236, 900, "± ABAD KE-5 SEBELUM MASIHI", "kicker", { fontSize: "24px" });
    slideIn(pl, tG - 0.3, -40, 0, 0.6); fadeIn(er, tG + 0.2, 0.6);
    sfx("whoosh_long", sc.start, 0.5);
    tl.to([pl, er], { opacity: 0, y: -20, duration: 0.5 }, T("hippocrates") + 2.0);
    lowerThird(f, "HIPPOCRATES", "“Bapa perubatan” · ±460–370 SM", T("hippocrates") - 0.1, 4.2);
    // two conditions, two colours
    const tMe = T("melancholia iaitu");
    const c1 = chip(f, 1080, 160, "moon", `<div><div style="font-family:'Playfair Display';font-weight:700;font-size:40px">Melancholia</div><div style="font-size:24px;font-weight:500;opacity:.85">kemurungan yang mendalam</div></div>`, { cls: "navy", ic: "var(--teal2)", is: 58, w: 700 });
    slideIn(c1.c, tMe - 0.2, 40, 0, 0.6);
    sfx("card", tMe - 0.2, 0.5);
    const tMa = T("dan mania");
    const c2 = chip(f, 1080, 330, "bolt", `<div><div style="font-family:'Playfair Display';font-weight:700;font-size:40px">Mania</div><div style="font-size:24px;font-weight:500;opacity:.85">terlalu gembira, gelisah atau mudah marah</div></div>`, { cls: "navy", ic: "var(--gold2)", is: 58, w: 700 });
    slideIn(c2.c, tMa - 0.2, 40, 0, 0.6);
    sfx("card", tMa - 0.2, 0.5);
    c1.c.style.borderLeft = "6px solid var(--teal2)"; c2.c.style.borderLeft = "6px solid var(--gold2)";
  };

  // ======================= S06 — four humours, "black bile" =======================
  S.s06 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    plate(b, "assets/img/b04_humours.jpg", sc.start, sc.end, { scale: 1.06, x: 40 }, { scale: 1.16, x: -40 });
    grade(b, "sepia");
    shade(b, "l", "70%");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    sfx("page", sc.start + 0.1, 0.6);
    // the four humours as a quartered circle
    const tE = T("empat cecair");
    const cx = 470, cy = 470, R = 250;
    const H4 = [["Darah", "#a2464f", -1, -1], ["Kahak", "#d6c29c", 1, -1], ["Hempedu kuning", "#d9b24a", -1, 1], ["Hempedu hitam", "#1b1b22", 1, 1]];
    const ring = box(f, cx - R - 14, cy - R - 14, 2 * R + 28, 2 * R + 28, "dot", null, { border: "3px solid var(--gold)" });
    popIn(ring, tE - 0.5, 0.6, 0.6);
    const q = H4.map(([n, c, sx, sy], i) => {
      const el = box(f, cx + (sx < 0 ? -R : 6), cy + (sy < 0 ? -R : 6), R - 6, R - 6, "", null, {
        background: c, borderRadius: `${sx < 0 && sy < 0 ? R + "px" : "0"} ${sx > 0 && sy < 0 ? R + "px" : "0"} ${sx > 0 && sy > 0 ? R + "px" : "0"} ${sx < 0 && sy > 0 ? R + "px" : "0"}`,
        boxShadow: "inset 0 0 40px rgba(0,0,0,.35)", border: i === 3 ? "2px solid rgba(227,201,143,.6)" : "none" });
      const lb = text(f, cx + (sx < 0 ? -R - 330 : R + 30), cy + (sy < 0 ? -R + 40 : R - 90), 300, n, "serif", { fontSize: "34px", fontWeight: "700", color: "var(--ivory)", textAlign: sx < 0 ? "right" : "left", textShadow: "0 2px 12px rgba(0,0,0,.7)" });
      const t = tE - 0.3 + i * 0.25;
      popIn(el, t, 0.5, 0.2);
      fadeIn(lb, t + 0.15, 0.5, { x: sx * -20 });
      sfx("pop", t, 0.3);
      return { el, lb };
    });
    // shift labels into frame (left labels sit inside the left margin)
    q.forEach((o, i) => { if (i % 2 === 0) { o.lb.style.left = "110px"; o.lb.style.width = "220px"; o.lb.style.textAlign = "left"; } });
    // highlight black bile
    const tH = T("hempedu hitam");
    tl.to([q[0].el, q[1].el, q[2].el, q[0].lb, q[1].lb, q[2].lb], { opacity: 0.25, duration: 0.6 }, tH - 0.2);
    tl.to(q[3].el, { scale: 1.12, x: 14, y: 14, duration: 0.6, ease: E.back }, tH - 0.2);
    tl.to(q[3].lb, { color: "#e3c98f", duration: 0.4 }, tH - 0.2);
    ringPulse(f, cx + R / 2, cy + R / 2, tH, 3, "rgba(227,201,143,.6)", 220, 0.4);
    sfx("accent", tH - 0.1, 0.5);
    // the word itself: μέλαινα χολή → melancholia
    const tW = T("perkataan melancholia sendiri");
    tl.to([ring, ...q.map((o) => o.el), ...q.map((o) => o.lb)], { opacity: 0, scale: 0.9, duration: 0.6 }, tW - 0.6);
    const g1 = text(f, 120, 300, 460, "μέλαινα", "serif", { fontSize: "92px", fontStyle: "italic", color: "var(--ivory)" });
    const g2 = text(f, 600, 300, 460, "χολή", "serif", { fontSize: "92px", fontStyle: "italic", color: "var(--ivory)" });
    const m1 = text(f, 120, 430, 460, "melaina · <b style='color:var(--gold2)'>hitam</b>", "", { fontSize: "34px", fontWeight: "500" });
    const m2 = text(f, 600, 430, 460, "kholē · <b style='color:var(--gold2)'>hempedu</b>", "", { fontSize: "34px", fontWeight: "500" });
    fadeIn(g1, tW - 0.3, 0.6, { y: 30 }); fadeIn(g2, tW - 0.1, 0.6, { y: 30 });
    fadeIn(m1, tW + 0.4, 0.5); fadeIn(m2, tW + 0.6, 0.5);
    const eq = box(f, 120, 520, 860, 3, "rule"); drawLine(eq, tW + 0.9, 0.6);
    const res = text(f, 120, 550, 900, "", "h-lg", { color: "var(--gold2)" });
    const rl = letters(res, "melancholia");
    revealLetters(rl, tW + 1.1, { stagger: 0.05, y: 20, rx: 0 });
    const rs = text(f, 124, 670, 900, "“hempedu hitam”", "garamond", { fontStyle: "italic", fontSize: "48px", color: "var(--parch)" });
    fadeIn(rs, T("hempedu hitam", 2) - 0.2, 0.6, { y: 16 });
    sfx("type", tW - 0.3, 0.4); sfx("shimmer", tW + 1.1, 0.3);
  };

  // ======================= S07 — Aretaeus of Cappadocia =======================
  S.s07 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    const p = plate(b, "assets/img/b03_greek_stoa.jpg", sc.start, sc.end, { scale: 1.2 }, { scale: 1.28 });
    p.wrap.style.filter = "blur(6px) saturate(.6)"; p.wrap.style.opacity = "0.35";
    box(b, 0, 0, 1920, 1080, "vignette");
    // era
    const tA = T("abad kedua");
    const era = text(f, 110, 140, 900, "± ABAD KE-2 MASIHI", "kicker", { fontSize: "28px" });
    slideIn(era, tA - 0.3, -30, 0, 0.6);
    sfx("tick", tA - 0.2, 0.5);
    // the scroll unrolls
    const sc1 = paperCard(f, 110, 210, 760, 560, 71);
    tl.fromTo(sc1.wrap, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.0, ease: E.inout }, T("aretaeus") - 0.6);
    sfx("scroll", T("aretaeus") - 0.6, 0.7);
    const md = medallion(sc1.card, 260, 50, 240, "Aretaeus", "dari Cappadocia", { fs: 46 });
    md.n.style.color = "var(--ink)"; if (md.s) md.s.style.color = "var(--gold3)";
    fadeIn(md.m, T("aretaeus") + 0.1, 0.7, { y: 20 });
    const loc = text(sc1.card, 60, 470, 640, "Cappadocia · kini wilayah Turki", "", { textAlign: "center", fontSize: "24px", fontWeight: "600", color: "rgba(43,34,24,.7)" });
    fadeIn(loc, T("cappadocia") + 0.2, 0.6);
    // observation: depression turns into mania — a cycle
    const tO = T("dia perasan");
    const cyc = box(f, 1020, 180, 780, 560, "");
    const n1 = box(cyc, 40, 200, 260, 140, "card navy", `<div style="padding:26px;text-align:center"><div style="font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--teal2)">Murung</div></div>`, { borderRadius: "16px", borderColor: "var(--teal2)" });
    const n2 = box(cyc, 480, 200, 260, 140, "card navy", `<div style="padding:26px;text-align:center"><div style="font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--gold2)">Mania</div></div>`, { borderRadius: "16px" });
    const arr = mk("div", "abs", cyc, `<svg width="780" height="560" viewBox="0 0 780 560"><path class="a1" d="M180 190 C260 60 520 60 600 190" fill="none" stroke="#e3c98f" stroke-width="5" stroke-linecap="round"/><path class="h1" d="M585 160 L600 192 L566 186" fill="none" stroke="#e3c98f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="a2" d="M600 350 C520 480 260 480 180 350" fill="none" stroke="#7fb3ae" stroke-width="5" stroke-linecap="round"/><path class="h2" d="M195 380 L180 348 L214 354" fill="none" stroke="#7fb3ae" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`, { left: "0", top: "0" });
    slideIn(n1, tO + 0.2, 0, 30, 0.5);
    const tM = T("bertukar kepada mania");
    drawSVG(arr.querySelectorAll(".a1,.h1"), tM - 0.3, 0.8, 0.6);
    slideIn(n2, tM + 0.3, 0, 30, 0.5);
    sfx("whoosh_soft", tM - 0.3, 0.45); sfx("pop", tM + 0.3, 0.4);
    const tS = T("sebahagian daripada penyakit");
    drawSVG(arr.querySelectorAll(".a2,.h2"), tS - 0.6, 0.8, 0.6);
    const one = text(cyc, 0, 500, 780, "SATU PENYAKIT YANG SAMA", "kicker", { textAlign: "center", fontSize: "30px" });
    fadeIn(one, tS + 0.2, 0.6, { y: 16 });
    sfx("chime", tS + 0.2, 0.4);
  };

  // ======================= S08 — forgotten for over a thousand years =======================
  S.s08 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    // the scroll fades to dust
    const sc1 = paperCard(b, 110, 210, 760, 560, 71);
    const md = medallion(sc1.card, 260, 50, 240, "Aretaeus", "dari Cappadocia", { fs: 46 });
    md.n.style.color = "var(--ink)"; if (md.s) md.s.style.color = "var(--gold3)";
    const tD = T("dilupakan");
    tl.to(sc1.wrap, { opacity: 0, filter: "blur(14px) sepia(1)", scale: 0.92, duration: 2.2, ease: "power1.in" }, tD - 0.6);
    dust(b, 60, 808, tD - 0.4, sc.end, { color: "rgba(234,220,192,.9)", op: 0.8, rise: 260, dx: 300, max: 5 });
    sfx("whoosh_long", tD - 0.6, 0.45);
    // centuries roll by
    const yc = text(f, 1000, 300, 820, "150 M", "h-xl", { color: "var(--ivory)", fontSize: "140px", textAlign: "center" });
    const tY = T("lebih seribu tahun");
    tl.fromTo(yc, { opacity: 0 }, { opacity: 1, duration: 0.4 }, tD - 0.3);
    counter(yc, 150, 1850, tD - 0.2, 2.6, (x) => Math.round(x) + " M");
    const sub = text(f, 1000, 470, 820, "1,000+ TAHUN", "h-md", { color: "var(--gold2)", textAlign: "center" });
    const sub2 = text(f, 1000, 560, 820, "HAMPIR DILUPAKAN", "kicker", { fontSize: "30px", textAlign: "center" });
    fadeIn(sub, tY - 0.1, 0.6, { y: 20 }); fadeIn(sub2, tY + 0.4, 0.6, { y: 20 });
    const ck = icon(f, "clock", 1360, 130, 100, "var(--gold2)");
    fadeIn(ck, tD - 0.3, 0.5);
    tl.to(ck.querySelector("svg"), { rotation: 720, svgOrigin: "32 32", duration: 2.8, ease: "power2.inOut" }, tD - 0.2);
    for (let i = 0; i < 6; i++) sfx("tick", tD - 0.2 + i * 0.42, 0.35);
  };

  // ======================= S09 — Paris, 1854: Falret & Baillarger =======================
  S.s09 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v4;
    plate(b, "assets/img/b05_paris_academy.jpg", sc.start, v.start + 0.6, { scale: 1.14 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/r4_paris_last.jpg", sc.end, { scale: 1.1, y: -20 });
    grade(b, "sepia");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "b");
    // PARIS 1854 with a year roll from 150 → 1854
    const tP = T("paris");
    const city = text(f, 110, 140, 900, "", "h-lg", { color: "var(--ivory)", textShadow: "0 6px 30px rgba(0,0,0,.6)" });
    const cl = letters(city, "PARIS");
    const yr = text(f, 116, 250, 600, "1854", "type", { fontSize: "56px", color: "var(--gold2)", letterSpacing: ".2em" });
    revealLetters(cl, tP - 0.3, { stagger: 0.06 });
    counter(yr, 1100, 1854, T("1854") - 0.9, 1.0, (x) => String(Math.round(x)));
    fadeIn(yr, T("1854") - 0.9, 0.3);
    sfx("boom", T("1854") + 0.05, 0.55); sfx("whoosh_long", sc.start, 0.5);
    tl.to([city, yr], { opacity: 0, y: -20, duration: 0.5 }, T("jeanpierre") - 0.4);
    // two lower thirds, one after the other
    lowerThird(f, "JEAN-PIERRE FALRET", "Psikiatri Perancis · 1794–1870", T("jeanpierre") - 0.2, 2.6);
    lowerThird(f, "JULES BAILLARGER", "Psikiatri Perancis · 1809–1890", T("jules") - 0.1, 3.0, { style: { left: "auto", right: "110px", textAlign: "right" } });
    // mood cycles: down to depression, up to mania, and back again
    const tK = T("kitaran mood");
    const mw = moodWave(f, 1040, 200, 760, 280, (u) => -Math.sin(u * Math.PI * 2 * 1.5), { sw: 6 });
    fadeIn(mw.axis, tK - 0.4, 0.5);
    drawSVG(mw.path, tK - 0.3, 3.2);
    const lab1 = text(f, 1040, 490, 380, "kemurungan", "", { fontSize: "26px", fontWeight: "600", color: "var(--teal2)" });
    const lab2 = text(f, 1420, 158, 380, "mania", "", { fontSize: "26px", fontWeight: "600", color: "var(--gold2)", textAlign: "right" });
    fadeIn(lab1, T("dari kemurungan") - 0.1, 0.5); fadeIn(lab2, T("ke mania") - 0.1, 0.5);
    const back = icon(f, "cycle", 1730, 480, 70, "var(--gold2)");
    popIn(back, T("kembali semula") - 0.1, 0.5);
    tl.to(back.querySelector("svg"), { rotation: 360, svgOrigin: "32 32", duration: 1.6, ease: "power2.inOut" }, T("kembali semula"));
    sfx("whoosh_soft", tK - 0.3, 0.4); sfx("pop", T("kembali semula"), 0.35);
  };
})();
