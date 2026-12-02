/* Shared scene helpers (from the bipolar documentary) + GAD-specific icons */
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
    heart: I('<path d="M32 54S10 40 10 24a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 16-22 30-22 30z"/><path d="M14 32h10l4-8 5 16 4-8h13"/>'),
    cloud: I('<path d="M18 46a10 10 0 0 1 0-20 14 14 0 0 1 27-4 11 11 0 0 1 3 24z"/>'),
    warn: I('<path d="M32 8L4 56h56z"/><path d="M32 26v14M32 47v.5"/>'),
    cup: I('<path d="M12 24h32v14a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14z"/><path d="M44 28h4a6 6 0 0 1 0 12h-4M22 8c-2 4 2 6 0 10M32 8c-2 4 2 6 0 10"/>'),
    chain: I('<rect x="6" y="24" width="26" height="16" rx="8"/><rect x="32" y="24" width="26" height="16" rx="8"/>'),
    lungs: I('<path d="M32 8v22M32 30c-4-4-8-2-8 4M32 30c4-4 8-2 8 4"/><path d="M24 20c-8 0-14 12-14 26 0 6 4 8 8 6l6-4c2-1 2-3 2-5V22c0-1-1-2-2-2zM40 20c8 0 14 12 14 26 0 6-4 8-8 6l-6-4c-2-1-2-3-2-5V22c0-1 1-2 2-2z"/>'),
    female: I('<circle cx="32" cy="14" r="8"/><path d="M20 56l6-30h12l6 30z"/>'),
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

})();
