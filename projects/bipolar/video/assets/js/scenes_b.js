/* Scenes 10–18: French terms, the priority dispute, Kraepelin 1899, episodes & hope, 1949, John Cade & lithium, monitoring, Leonhard 1957 */
(function () {
  const H = HF;
  const { tl, S, at, mk, box, img, letters, words, icon, paperCard, fadeIn, popIn, fadeOut, slideIn, revealLetters, wipeIn, drawLine, drawSVG, cam, dust, lowerThird, sfx, E } = H;
  const { plate, grade, shade, text, chip, ringPulse, burst, ornament, moodWave, medallion, holdLast, counter, wavePath } = H;

  // ======================= S10 — folie circulaire / folie à double forme =======================
  S.s10 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    plate(b, "assets/img/b06_paris_street.jpg", sc.start, sc.end, { scale: 1.04, x: -30 }, { scale: 1.14, x: 30 });
    grade(b, "sepia");
    grade(b, "dim");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    function card(x, seed, who, term, mean, drawIcon, tIn, tTerm, tMean, color) {
      const pc = paperCard(f, x, 150, 760, 600, seed);
      slideIn(pc.wrap, tIn, x < 900 ? -80 : 80, 20, 0.7, x < 900 ? -3 : 3);
      sfx("paper", tIn, 0.6);
      const md = medallion(pc.card, 300, 40, 160, who, null, { fs: 34, flip: x > 900 });
      md.n.style.color = "var(--ink)";
      const tt = text(pc.card, 40, 300, 680, "", "garamond", { textAlign: "center", fontStyle: "italic", fontWeight: "700", fontSize: "64px", color: "var(--ink)" });
      const tl_ = letters(tt, term);
      revealLetters(tl_, tTerm, { stagger: 0.035, y: 16, rx: 0, d: 0.4 });
      sfx("type", tTerm, 0.35);
      const ln = box(pc.card, 230, 410, 300, 3, "rule", null, { background: color });
      drawLine(ln, tMean - 0.3, 0.5);
      const mn = text(pc.card, 40, 430, 680, mean, "", { textAlign: "center", fontSize: "38px", fontWeight: "700", color: color });
      fadeIn(mn, tMean - 0.1, 0.5, { y: 14 });
      const ic = box(pc.card, 330, 495, 100, 90, "", drawIcon);
      fadeIn(ic, tMean, 0.3);
      drawSVG(ic.querySelectorAll("path,circle"), tMean, 1.0);
      return pc;
    }
    const cyc = `<svg viewBox="0 0 100 90" width="100" height="90"><circle cx="50" cy="45" r="34" fill="none" stroke="#9b7a3a" stroke-width="5"/><path d="M76 20 l8 8 -11 3" fill="none" stroke="#9b7a3a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const two = `<svg viewBox="0 0 100 90" width="100" height="90"><path d="M8 45 C20 5 36 5 48 45" fill="none" stroke="#c9a45c" stroke-width="5" stroke-linecap="round"/><path d="M52 45 C64 85 80 85 92 45" fill="none" stroke="#4f8a8b" stroke-width="5" stroke-linecap="round"/></svg>`;
    card(110, 101, "Falret", "folie circulaire", "penyakit berkitar", cyc, T("falret menamakannya") - 0.3, T("folie circulaire") - 0.1, T("penyakit berkitar"), "var(--gold3)");
    card(1050, 103, "Baillarger", "folie à double forme", "penyakit dua bentuk", two, T("baillarger pula") - 0.3, T("double forme") - 0.6, T("penyakit dua bentuk"), "var(--teal)");
  };

  // ======================= S11 — who was first? one illness, not two =======================
  S.s11 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tB = T("bertelagah");
    const A = medallion(f, 360, 220, 280, "Falret", "folie circulaire");
    const B = medallion(f, 1280, 220, 280, "Baillarger", "folie à double forme", { flip: true });
    tl.fromTo(A.m, { opacity: 0, x: -200 }, { opacity: 1, x: 0, duration: 0.7, ease: E.out }, sc.start + 0.1);
    tl.fromTo(B.m, { opacity: 0, x: 200 }, { opacity: 1, x: 0, duration: 0.7, ease: E.out }, sc.start + 0.2);
    sfx("whoosh_soft", sc.start + 0.1, 0.4);
    // argue: they lean in, a VS flash, question marks
    tl.to(A.m, { x: 60, rotation: 4, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, tB - 0.1);
    tl.to(B.m, { x: -60, rotation: -4, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, tB);
    const vs = text(f, 0, 300, 1920, "VS", "h-lg", { textAlign: "center", color: "var(--burg2)", fontSize: "120px" });
    popIn(vs, tB, 0.4, 2);
    sfx("thud", tB, 0.6); sfx("thud", tB + 0.5, 0.45);
    const tQ = T("siapa yang jumpa dulu");
    const q = text(f, 0, 460, 1920, "Siapa dulu?", "garamond", { textAlign: "center", fontStyle: "italic", fontSize: "62px", color: "var(--ivory)" });
    fadeIn(q, tQ, 0.5, { y: 20 });
    [[820, 180, -14], [1040, 160, 10], [930, 120, 0]].forEach(([x, y, r], i) => {
      const qm = icon(f, "question", x, y, 70, "var(--gold2)");
      tl.fromTo(qm, { opacity: 0, scale: 0.3, rotation: r - 20 }, { opacity: 1, scale: 1, rotation: r, duration: 0.4, ease: E.back }, tQ + 0.3 + i * 0.18);
      sfx("pop", tQ + 0.3 + i * 0.18, 0.3);
    });
    // what mattered: for the first time, ups and downs = one illness
    const tP = T("tapi yang penting");
    tl.to([vs, q, ...f.querySelectorAll(".icon")], { opacity: 0, duration: 0.5 }, tP - 0.3);
    tl.to(A.m, { x: 260, opacity: 0.0, scale: 0.7, duration: 1.0, ease: "power2.inOut" }, tP + 0.2);
    tl.to(B.m, { x: -260, opacity: 0.0, scale: 0.7, duration: 1.0, ease: "power2.inOut" }, tP + 0.2);
    const tF = T("buat pertama kali");
    const k = text(f, 0, 150, 1920, "BUAT PERTAMA KALI", "kicker", { textAlign: "center", fontSize: "30px" });
    fadeIn(k, tF - 0.2, 0.5, { y: -16 });
    const mw = moodWave(f, 260, 250, 1400, 330, (u) => Math.sin(u * Math.PI * 4 - Math.PI / 2) * 0.85, { sw: 7 });
    fadeIn(mw.axis, tF, 0.4);
    drawSVG(mw.path, tF, 2.4);
    sfx("whoosh_soft", tF, 0.4);
    const tO = T("satu penyakit bukan dua");
    const st = box(f, 0, 640, 1920, 120, "center");
    const stp = mk("div", "stamp light", st, "SATU PENYAKIT, BUKAN DUA", { position: "relative", fontSize: "58px" });
    tl.fromTo(stp, { opacity: 0, scale: 2.4, rotation: -8 }, { opacity: 1, scale: 1, rotation: -3, duration: 0.35, ease: "power4.in" }, tO - 0.2);
    sfx("stamp", tO + 0.12, 0.7);
  };

  // ======================= S12 — Emil Kraepelin (callback) =======================
  S.s12 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    plate(b, "assets/img/06_desk_notes.jpg", sc.start, sc.end, { scale: 1.12, x: 40 }, { scale: 1.0 });
    grade(b, "sepia");
    shade(b, "r", "70%");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    // a "previous video" card
    const tV = T("video saya");
    const vc = box(f, 1060, 170, 700, 220, "card navy", null, { borderRadius: "16px", display: "flex", alignItems: "center", gap: "26px", padding: "0 34px" });
    vc.innerHTML = `<div style="width:120px;height:120px;border-radius:50%;background:var(--burg);display:flex;align-items:center;justify-content:center;flex:none"><svg width="56" height="56" viewBox="0 0 64 64"><path d="M22 14l30 18-30 18z" fill="#f5eedf"/></svg></div>
      <div><div style="font-family:Inter;font-weight:600;letter-spacing:.22em;font-size:20px;color:var(--gold2)">VIDEO SEBELUM INI</div><div style="font-family:'Playfair Display';font-weight:700;font-size:48px;color:var(--ivory);margin-top:6px">Sejarah Skizofrenia</div></div>`;
    slideIn(vc, tV - 0.2, 60, 0, 0.6);
    sfx("card", tV - 0.2, 0.5);
    // the portrait
    const tK = T("emil kraepelin");
    const fr = box(f, 1180, 330, 420, 520, "", null, { border: "3px solid var(--gold)", padding: "12px", background: "rgba(14,26,48,.75)", boxShadow: "0 20px 50px rgba(0,0,0,.5)" });
    const pi = box(fr, 12, 12, 390, 490, "", null, { overflow: "hidden" });
    img(pi, "assets/img/p_kraepelin.jpg", "cover", { filter: "sepia(.35) contrast(1.05)" });
    tl.to(vc, { y: -60, opacity: 0, duration: 0.5 }, tK - 0.9);
    tl.fromTo(fr, { opacity: 0, y: 40, rotation: 2 }, { opacity: 1, y: -150, rotation: 0, duration: 0.8, ease: E.out }, tK - 0.7);
    sfx("book_impact", tK - 0.2, 0.45);
    lowerThird(f, "EMIL KRAEPELIN", "Psikiatri Jerman · 1856–1926", tK + 0.1, 0);
  };

  // ======================= S13 — 1899: two big groups =======================
  S.s13 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const tY = T("1899");
    const yr = text(f, 0, 120, 1920, "1899", "h-lg", { textAlign: "center", color: "var(--navy)", fontSize: "104px" });
    tl.fromTo(yr, { opacity: 0, scale: 1.5, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.6, ease: E.out }, tY - 0.3);
    sfx("boom", tY, 0.5);
    // the tree
    const tD = T("membahagikan");
    const root = box(f, 660, 260, 600, 96, "card navy", `<div style="padding:20px;text-align:center;font-family:'Playfair Display';font-weight:700;font-size:38px">Penyakit mental yang serius</div>`, { borderRadius: "14px" });
    slideIn(root, tD - 0.2, 0, 30, 0.5);
    const tree = mk("div", "abs", f, `<svg width="1920" height="400" viewBox="0 0 1920 400"><path class="l" d="M960 0 V60 H530 V140" fill="none" stroke="#7d2e3a" stroke-width="5" stroke-linecap="round"/><path class="r" d="M960 60 H1390 V140" fill="none" stroke="#9b7a3a" stroke-width="5" stroke-linecap="round"/></svg>`, { left: "0", top: "356px" });
    drawSVG(tree.querySelectorAll(".l,.r"), T("dua kumpulan besar") - 0.2, 0.9);
    sfx("split", T("dua kumpulan besar") - 0.2, 0.5);
    const tP = T("pertama dementia praecox");
    const L = box(f, 150, 500, 760, 250, "card", null, { borderRadius: "16px", borderTop: "8px solid var(--burg)" });
    L.innerHTML = `<div style="padding:28px 34px"><div style="font-family:Inter;font-weight:700;letter-spacing:.2em;font-size:20px;color:var(--burg)">PERTAMA</div><div style="font-family:'Playfair Display';font-weight:700;font-size:52px;color:var(--navy);margin-top:6px">Dementia praecox</div><div class="ds" style="font-family:Inter;font-weight:600;font-size:30px;color:var(--ink);margin-top:14px;opacity:0">→ kini: <b style="color:var(--burg)">skizofrenia</b></div></div>`;
    slideIn(L, tP - 0.2, -40, 20, 0.6);
    sfx("card", tP - 0.2, 0.5);
    fadeIn(L.querySelector(".ds"), T("dikenali sebagai skizofrenia") - 0.2, 0.5, { x: -20 });
    const tK = T("kedua penyakit");
    const R = box(f, 1010, 500, 760, 250, "card", null, { borderRadius: "16px", borderTop: "8px solid var(--gold)" });
    R.innerHTML = `<div style="padding:28px 34px"><div style="font-family:Inter;font-weight:700;letter-spacing:.2em;font-size:20px;color:var(--gold3)">KEDUA</div><div style="font-family:'Playfair Display';font-weight:700;font-size:52px;color:var(--navy);margin-top:6px">Penyakit manik-depresif</div><div style="font-family:Inter;font-weight:600;font-size:30px;color:var(--ink);margin-top:14px">→ kini: <b style="color:var(--gold3)">bipolar</b></div></div>`;
    slideIn(R, tK - 0.2, 40, 20, 0.6);
    sfx("card", tK - 0.2, 0.5);
  };

  // ======================= S14 — episodes, and the gaps between them =======================
  S.s14 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tQ = T("apa bezanya");
    const q = text(f, 110, 130, 1200, "Apa bezanya?", "h-md", { color: "var(--ivory)" });
    slideIn(q, tQ - 0.2, -30, 0, 0.5);
    sfx("pop", tQ, 0.4);
    // chart: episodes (bumps) separated by flat "well" periods
    const X = 160, Y = 280, W = 1600, Hh = 360;
    const eps = [[0.08, 0.2, 1], [0.36, 0.52, -1], [0.7, 0.8, 1], [0.88, 0.99, -1]];
    const fn = (u) => { for (const [a, c, s] of eps) if (u >= a && u <= c) return s * 0.9 * Math.sin(((u - a) / (c - a)) * Math.PI); return 0; };
    const mw = moodWave(f, X, Y, W, Hh, fn, { sw: 6, n: 400 });
    const tE = T("datang dalam episod");
    fadeIn(mw.axis, tE - 0.6, 0.4);
    drawSVG(mw.path, tE - 0.5, 3.4);
    sfx("draw", tE - 0.5, 0.4);
    // shaded "berfungsi" bands between episodes
    const tB = T("di antara episod");
    const gaps = [[0.2, 0.36], [0.52, 0.7], [0.8, 0.88]];
    const bands = gaps.map(([a, c], i) => {
      const band = box(f, X + a * W, Y, (c - a) * W, Hh, "", null, { background: "rgba(127,179,174,0.16)", borderLeft: "2px dashed rgba(127,179,174,.6)", borderRight: "2px dashed rgba(127,179,174,.6)", transformOrigin: "center bottom" });
      tl.fromTo(band, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.5, ease: E.out }, tB + i * 0.25);
      sfx("ui", tB + i * 0.25, 0.3);
      return band;
    });
    const lbl = text(f, X + 0.52 * W, Y + Hh + 20, 0.18 * W, "kembali berfungsi", "", { textAlign: "center", fontSize: "28px", fontWeight: "700", color: "var(--teal2)" });
    fadeIn(lbl, T("kembali berfungsi") - 0.2, 0.5, { y: -10 });
    const e1 = text(f, X + 0.08 * W, Y - 50, 0.2 * W, "episod", "", { fontSize: "24px", fontWeight: "600", color: "var(--gold2)" });
    fadeIn(e1, tE + 0.2, 0.4);
    const note = text(f, X, Y + Hh + 80, 700, "Ilustrasi konsep, bukan data", "", { fontSize: "20px", fontWeight: "500", color: "rgba(245,238,223,.55)", letterSpacing: ".08em" });
    fadeIn(note, tE, 0.5);
    // the message of hope
    const tH = T("mesej harapan");
    tl.to([q, mw.g, lbl, e1, note, ...bands], { opacity: 0.12, duration: 0.7 }, tH - 1.2);
    const glow = box(f, 560, 120, 800, 800, "glow", null, { background: "radial-gradient(circle, rgba(255,214,150,.55), rgba(255,190,110,0) 65%)" });
    tl.fromTo(glow, { opacity: 0, scale: 0.6, y: 200 }, { opacity: 1, scale: 1, y: 0, duration: 2.0, ease: "sine.out" }, tH - 0.6);
    const k = text(f, 0, 380, 1920, "MESEJ HARAPAN", "kicker", { textAlign: "center", fontSize: "34px", letterSpacing: ".5em" });
    fadeIn(k, tH - 0.2, 0.7, { y: 20 });
    const hh = text(f, 0, 440, 1920, "", "h-lg", { textAlign: "center", color: "var(--ivory)" });
    const hw = words(hh, "Ada tempoh pulihnya.");
    tl.fromTo(hw, { opacity: 0, y: 40, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: E.out, stagger: 0.14 }, T("tempoh pulihnya") - 0.6);
    sfx("shimmer", tH - 0.2, 0.45); sfx("chime", T("tempoh pulihnya"), 0.4);
  };

  // ======================= S15 — treatment was limited… until 1949, Australia =======================
  S.s15 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    const p = plate(b, "assets/img/b07_lithium_lab.jpg", sc.start, sc.end + 2, { scale: 1.25 }, { scale: 1.1 });
    p.wrap.style.opacity = "0.28"; p.wrap.style.filter = "blur(4px)";
    box(b, 0, 0, 1920, 1080, "vignette");
    const tR = T("rawatan masih sangat terhad");
    const rk = text(f, 0, 200, 1920, "RAWATAN MASIH TERHAD", "kicker", { textAlign: "center", fontSize: "34px", color: "rgba(245,238,223,.75)" });
    fadeIn(rk, tR - 0.2, 0.6, { y: 16 });
    const tY = T("1949");
    const yr = text(f, 0, 330, 1920, "1899", "h-xl", { textAlign: "center", fontSize: "230px", color: "var(--ivory)" });
    tl.fromTo(yr, { opacity: 0 }, { opacity: 1, duration: 0.4 }, tY - 1.6);
    counter(yr, 1899, 1949, tY - 1.4, 1.3, (x) => String(Math.round(x)));
    tl.to(yr, { color: "#e3c98f", scale: 1.06, duration: 0.3, ease: E.back }, tY - 0.05);
    sfx("tick", tY - 1.3, 0.4); sfx("tick", tY - 0.9, 0.4); sfx("tick", tY - 0.5, 0.4); sfx("boom", tY, 0.75);
    const tA = T("di australia");
    const pin = icon(f, "pin", 760, 640, 80, "var(--burg2)");
    const au = text(f, 850, 650, 600, "AUSTRALIA", "h-sm", { color: "var(--ivory)", letterSpacing: ".2em" });
    tl.fromTo(pin, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.5, ease: "bounce.out" }, tA - 0.2);
    slideIn(au, tA, 30, 0, 0.5);
    sfx("click", tA, 0.5);
  };

  // ======================= S16 — John Cade & lithium salts =======================
  S.s16 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v5;
    plate(b, "assets/img/b07_lithium_lab.jpg", sc.start, v.start + 0.6, { scale: 1.14, x: -30 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/r5_lithium_last.jpg", v.start + v.dur + 6, { scale: 1.1 });
    // patients going home: crossfade to the ward
    const tH = T("bertahuntahun di hospital");
    const home = box(b, 0, 0, 1920, 1080, "", null, { overflow: "hidden", opacity: 0 });
    const hi = box(home, 0, 0, 1920, 1080, ""); img(hi, "assets/img/b08_going_home.jpg", "plate");
    tl.to(home, { opacity: 1, duration: 1.0, ease: "sine.inOut" }, tH - 0.6);
    cam(hi, tH - 0.6, sc.end, { scale: 1.0 }, { scale: 1.1, x: -40 });
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "b");
    lowerThird(f, "JOHN CADE", "Pakar psikiatri · Australia · 1912–1980", T("john cade") - 0.2, 3.6);
    // research question: what causes mania?
    const tM = T("mengkaji punca mania");
    const qc = chip(f, 1160, 150, "search", "Apa punca mania?", { cls: "glass", ic: "var(--gold2)", is: 50 });
    slideIn(qc.c, tM - 0.2, 40, 0, 0.5);
    sfx("ui", tM, 0.4);
    tl.to(qc.c, { opacity: 0, x: 40, duration: 0.4 }, T("garam lithium") - 0.6);
    // periodic table tile
    const tL = T("garam lithium");
    const tile = box(f, 1430, 140, 300, 340, "card", null, { borderRadius: "10px", background: "linear-gradient(160deg,#f7f0e1,#e6d6b4)", border: "4px solid var(--gold)" });
    tile.innerHTML = `<div style="position:absolute;left:22px;top:16px;font-family:Inter;font-weight:700;font-size:40px;color:var(--navy)">3</div>
      <div style="position:absolute;right:22px;top:22px;font-family:Inter;font-weight:500;font-size:26px;color:var(--gold3)">6.94</div>
      <div style="position:absolute;left:0;right:0;top:82px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:150px;color:var(--navy);line-height:1">Li</div>
      <div style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-family:Inter;font-weight:700;letter-spacing:.18em;font-size:28px;color:var(--teal)">LITHIUM</div>`;
    tl.fromTo(tile, { opacity: 0, rotationY: 90, scale: 0.8 }, { opacity: 1, rotationY: 0, scale: 1, duration: 0.8, ease: E.back }, tL - 0.3);
    const sw = box(tile, -300, 0, 200, 340, "", null, { background: "linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.7), rgba(255,255,255,0))", mixBlendMode: "soft-light" });
    tl.fromTo(sw, { x: 0 }, { x: 800, duration: 1.2, ease: "sine.inOut" }, tL + 0.5);
    sfx("shimmer", tL - 0.2, 0.6);
    // calmer animals → patients with severe mania
    const tC = T("lebih tenang");
    const calm = chip(f, 1160, 520, "drop", "Haiwan ujikaji lebih tenang", { cls: "glass", ic: "var(--teal2)", is: 46, style: { fontSize: "28px", padding: "14px 24px" } });
    slideIn(calm.c, tC - 0.6, 40, 0, 0.5);
    sfx("swipe", tC - 0.6, 0.35);
    const tP = T("pesakit mania yang teruk");
    const pat = chip(f, 1160, 620, "person", "Dicuba pada pesakit mania", { cls: "glass", ic: "var(--gold2)", is: 46, style: { fontSize: "28px", padding: "14px 24px" } });
    slideIn(pat.c, tP - 0.4, 40, 0, 0.5);
    sfx("swipe", tP - 0.4, 0.35);
    const tS = T("sangat mengejutkan");
    burst(f, 1580, 310, tS, "var(--gold2)", 14, 33);
    sfx("accent", tS, 0.5);
    tl.to([tile, calm.c, pat.c], { opacity: 0, y: -20, duration: 0.5 }, tH - 0.6);
    // going home
    const hc = box(f, 110, 160, 760, 150, "card glass", null, { borderRadius: "16px", display: "flex", alignItems: "center", gap: "26px", padding: "0 34px" });
    hc.innerHTML = `<div class="icon" style="width:84px;height:84px;color:var(--gold2)">${H.ICON.hospital}</div><div style="font-family:Inter;font-weight:700;font-size:34px;color:var(--ivory)">Bertahun-tahun di hospital</div>`;
    slideIn(hc, tH - 0.2, -40, 0, 0.6);
    const tG = T("pulang ke rumah");
    const gc = box(f, 110, 330, 760, 150, "card glass", null, { borderRadius: "16px", display: "flex", alignItems: "center", gap: "26px", padding: "0 34px", borderColor: "var(--gold)" });
    gc.innerHTML = `<div class="icon" style="width:84px;height:84px;color:var(--gold2)">${H.ICON.house}</div><div style="font-family:'Playfair Display';font-weight:700;font-size:46px;color:var(--gold2)">Pulang ke rumah</div>`;
    slideIn(gc, tG - 0.3, -40, 0, 0.6);
    sfx("card", tH - 0.2, 0.45); sfx("chime", tG, 0.45);
  };

  // ======================= S17 — still used 70+ years later; must be monitored =======================
  S.s17 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    dust(b, 24, 1701, sc.start, sc.end, { color: "rgba(127,179,174,.9)", op: 0.5, rise: 80, max: 4 });
    // the tile returns, left
    const tile = box(f, 150, 170, 300, 340, "card", null, { borderRadius: "10px", background: "linear-gradient(160deg,#f7f0e1,#e6d6b4)", border: "4px solid var(--gold)" });
    tile.innerHTML = `<div style="position:absolute;left:22px;top:16px;font-family:Inter;font-weight:700;font-size:40px;color:var(--navy)">3</div>
      <div style="position:absolute;left:0;right:0;top:82px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:150px;color:var(--navy);line-height:1">Li</div>
      <div style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-family:Inter;font-weight:700;letter-spacing:.18em;font-size:28px;color:var(--teal)">LITHIUM</div>`;
    popIn(tile, sc.start + 0.2, 0.6, 0.7);
    const tS = T("penstabil mood");
    const ps = text(f, 510, 210, 900, "Antara penstabil mood yang terawal", "h-sm", { color: "var(--ivory)" });
    slideIn(ps, tS - 0.3, 30, 0, 0.6);
    sfx("lowerthird", tS - 0.3, 0.4);
    // 1949 → today
    const tT = T("tujuh puluh tahun");
    const yrs = text(f, 510, 300, 900, "1949", "h-xl", { color: "var(--gold2)", fontSize: "140px" });
    fadeIn(yrs, tT - 1.0, 0.4);
    counter(yrs, 1949, 2026, tT - 0.9, 1.2, (x) => String(Math.round(x)));
    const yl = text(f, 515, 450, 900, "70+ TAHUN · MASIH DIGUNAKAN", "kicker", { fontSize: "28px" });
    fadeIn(yl, T("masih digunakan") - 0.2, 0.5, { y: 16 });
    for (let i = 0; i < 4; i++) sfx("tick", tT - 0.9 + i * 0.3, 0.35);
    // monitoring: blood level, kidney, thyroid
    const tM = T("perlu dipantau");
    tl.to([ps, yrs, yl], { opacity: 0, y: -20, duration: 0.5 }, tM - 0.6);
    tl.to(tile, { x: 0, y: -20, scale: 0.8, duration: 0.6, ease: E.inout }, tM - 0.6);
    const mk_ = text(f, 510, 190, 1200, "PERLU DIPANTAU", "kicker", { fontSize: "34px", color: "var(--teal2)" });
    fadeIn(mk_, tM - 0.2, 0.5, { x: -20 });
    const rows = [["ujian darah", "drop", "Ujian darah", "paras ubat selamat"], ["buah pinggang", "kidney", "Fungsi buah pinggang", ""], ["tiroid", "thyroid", "Fungsi tiroid", ""]];
    rows.forEach(([ph, ic, l, s], i) => {
      const t = T(ph) - 0.2;
      const c = box(f, 510, 270 + i * 150, 1050, 124, "card", null, { borderRadius: "14px", display: "flex", alignItems: "center", gap: "28px", padding: "0 34px" });
      c.innerHTML = `<div class="icon" style="width:72px;height:72px;color:var(--teal);flex:none">${H.ICON[ic]}</div><div><div style="font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--navy)">${l}</div>${s ? `<div class="sub" style="font-family:Inter;font-weight:600;font-size:26px;color:var(--teal);opacity:0">${s}</div>` : ""}</div><div class="icon tk" style="width:60px;height:60px;color:var(--teal);margin-left:auto">${H.ICON.tick}</div>`;
      slideIn(c, t, 50, 0, 0.5);
      drawSVG(c.querySelectorAll(".tk path"), t + 0.4, 0.5);
      if (s) fadeIn(c.querySelector(".sub"), T("paras ubat") - 0.1, 0.4);
      sfx("click", t + 0.4, 0.45);
    });
  };

  // ======================= S18 — the name "bipolar": Leonhard 1957 =======================
  S.s18 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tQ = T("habis tu");
    const q = text(f, 0, 360, 1920, "", "h-lg", { textAlign: "center", color: "var(--ivory)" });
    const qw = words(q, "Bila nama “bipolar” muncul?");
    tl.fromTo(qw, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E.out, stagger: 0.1 }, tQ);
    sfx("whoosh_soft", tQ - 0.2, 0.45);
    const tY = T("pada tahun 1957");
    tl.to(q, { opacity: 0, y: -40, scale: 0.9, duration: 0.5 }, tY - 0.5);
    const yr = text(f, 110, 130, 600, "1957", "h-lg", { color: "var(--gold2)" });
    fadeIn(yr, tY, 0.5, { x: -30 });
    sfx("boom", T("1957"), 0.45);
    lowerThird(f, "KARL LEONHARD", "Psikiatri Jerman · 1904–1988", T("karl leonhard") - 0.2, 3.2);
    // two panels: unipolar (only down) vs bipolar (both poles)
    const tU = T("hanya mengalami kemurungan");
    const P1 = box(f, 760, 150, 1040, 300, "card glass", null, { borderRadius: "16px" });
    const t1 = text(P1, 34, 24, 500, "“UNIPOLAR”", "kicker", { fontSize: "28px", color: "var(--teal2)" });
    const w1 = moodWave(P1, 40, 80, 960, 200, (u) => -Math.max(0, Math.sin(u * Math.PI * 3)) * 0.9, { color: "#7fb3ae", sw: 6, n: 240 });
    slideIn(P1, tU - 0.3, 40, 0, 0.5);
    fadeIn(w1.axis, tU, 0.3); drawSVG(w1.path, tU, 1.8);
    fadeIn(t1, T("unipolar") - 0.2, 0.4);
    sfx("card", tU - 0.3, 0.4);
    const tB = T("dua kutub");
    const P2 = box(f, 760, 480, 1040, 300, "card glass", null, { borderRadius: "16px", borderColor: "rgba(227,201,143,.6)" });
    const t2 = text(P2, 34, 24, 500, "“BIPOLAR”", "kicker", { fontSize: "28px" });
    const w2 = moodWave(P2, 40, 80, 960, 200, (u) => Math.sin(u * Math.PI * 3) * 0.9, { sw: 6, n: 240 });
    slideIn(P2, tB - 0.5, 40, 0, 0.5);
    fadeIn(w2.axis, tB - 0.2, 0.3); drawSVG(w2.path, tB - 0.2, 1.8);
    fadeIn(t2, T("itulah bipolar") - 0.2, 0.4);
    sfx("card", tB - 0.5, 0.4);
    // the two poles on the left
    const poles = box(f, 230, 470, 260, 300, "");
    const g = box(poles, 0, 0, 110, 110, "dot", "<div style='text-align:center;line-height:110px;font-family:Inter;font-weight:800;font-size:26px;color:#13233f'>MANIA</div>", { background: "radial-gradient(circle at 35% 35%, #f6e2b0, #c9a45c 70%)", boxShadow: "0 0 30px rgba(227,201,143,.6)" });
    const tt = box(poles, 130, 170, 110, 110, "dot", "<div style='text-align:center;line-height:110px;font-family:Inter;font-weight:800;font-size:22px;color:#0b1629'>MURUNG</div>", { background: "radial-gradient(circle at 35% 35%, #bfe3de, #4f8a8b 70%)", boxShadow: "0 0 30px rgba(127,179,174,.6)" });
    popIn(g, tB, 0.5, 0.3); popIn(tt, tB + 0.2, 0.5, 0.3);
    sfx("pop", tB, 0.35); sfx("pop", tB + 0.2, 0.35);
  };
})();
