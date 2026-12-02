/* GAD scenes 01–08: hook (dawn → office → night), "ordinary worry?", title, Rome (Cicero), 1621 Burton, 1869 Beard, 1871 Da Costa */
(function () {
  const H = HF;
  const { tl, S, at, mk, box, img, letters, words, icon, paperCard, fadeIn, popIn, fadeOut, slideIn, revealLetters, drawLine, drawSVG, cam, flicker, dust, lowerThird, sfx, rng, E } = H;
  const { plate, grade, shade, text, chip, ringPulse, burst, ornament, medallion, holdLast, counter } = H;

  // ECG trace: flat → spikes; `fast` packs beats closer
  function ecgPath(w, h, beats) {
    let d = `M0 ${h / 2}`, x = 0;
    const step = w / beats;
    for (let i = 0; i < beats; i++) {
      const x0 = x + step * 0.35;
      d += ` L${x0} ${h / 2} L${x0 + step * 0.06} ${h * 0.38} L${x0 + step * 0.12} ${h / 2} L${x0 + step * 0.16} ${h * 0.62} L${x0 + step * 0.22} ${h * 0.06} L${x0 + step * 0.28} ${h * 0.86} L${x0 + step * 0.34} ${h / 2} L${x0 + step * 0.48} ${h / 2} L${x0 + step * 0.56} ${h * 0.36} L${x0 + step * 0.64} ${h / 2}`;
      x += step;
    }
    return d + ` L${w} ${h / 2}`;
  }
  function ecg(parent, x, y, w, h, beats, color) {
    const g = box(parent, x, y, w, h, "", null, { overflow: "visible" });
    g.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><path class="ecg" d="${ecgPath(w, h, beats)}" fill="none" stroke="${color || "#e07a80"}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 8px rgba(224,122,128,.7))"/></svg>`;
    return { g, path: g.querySelector(".ecg") };
  }
  // a thought bubble card
  function bubble(parent, x, y, w, iconName, html, color) {
    const c = box(parent, x, y, w, null, "card glass", null, { borderRadius: "28px", display: "flex", alignItems: "center", gap: "18px", padding: "18px 26px" });
    c.innerHTML = `<div class="icon" style="width:52px;height:52px;flex:none;color:${color || "var(--gold2)"}">${H.ICON[iconName]}</div><div style="font-family:Inter;font-weight:600;font-size:30px;line-height:1.2;color:var(--ivory)">${html}</div>`;
    return c;
  }
  Object.assign(H, { ecg, ecgPath, bubble });

  // ======================= S01 — dawn: the worry starts before she opens her eyes =======================
  S.s01 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start);
    const v = PLAN.videos.v1;
    plate(b, "assets/img/g01_awake.jpg", 0, v.start + 0.6, { scale: 1.0 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/m1_awake_last.jpg", sc.end, { scale: 1.12, x: 80, y: -10 });
    grade(b, "night");
    box(b, 0, 0, 1920, 1080, "vignette");
    shade(f, "l", "55%");
    // dawn clock
    const ck = text(f, 120, 150, 500, "6:02", "serif", { fontSize: "92px", fontWeight: "700", color: "var(--ivory)", textShadow: "0 4px 18px rgba(0,0,0,.6)" });
    const am = text(f, 126, 262, 500, "PAGI · BELUM BUKA MATA", "kicker", { fontSize: "22px" });
    fadeIn(ck, 1.0, 0.8, { y: 16 }); fadeIn(am, 1.4, 0.8);
    sfx("tick", 1.0, 0.4); sfx("tick", 1.5, 0.35);
    tl.to([ck, am], { opacity: 0, y: -20, duration: 0.5 }, T("macam mana kalau") - 0.6);
    // "Macam mana kalau…?" bubbles pile up
    const items = [["person", "Macam mana kalau <b style='color:var(--gold2)'>anak sakit</b>?", "anak aku sakit"], ["work", "Macam mana kalau <b style='color:var(--gold2)'>buat silap</b>?", "buat silap"], ["money", "Macam mana kalau <b style='color:var(--gold2)'>duit tak cukup</b>?", "duit tak cukup"]];
    const bubs = items.map(([ic, html, ph], i) => {
      const t = T("macam mana kalau", i + 1) - 0.1;
      const c = bubble(f, 110, 470, 760, ic, html);
      tl.fromTo(c, { opacity: 0, scale: 0.7, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: E.back }, t);
      sfx(i === 2 ? "pop" : "ui", t, 0.4);
      return { c, t };
    });
    bubs.forEach((bb, i) => bubs.slice(0, i).forEach((p, j) => tl.to(p.c, { y: -(i - j) * 118, opacity: 1 - (i - j) * 0.2, duration: 0.45, ease: E.out }, bb.t)));
    // worry meter fills with each thought
    const mt = box(f, 920, 250, 34, 420, "", null, { border: "2px solid rgba(245,238,223,.5)", borderRadius: "18px", overflow: "hidden", opacity: 0 });
    const fill = box(mt, 0, 0, 30, 416, "", null, { background: "linear-gradient(to top, #c9a45c, #e07a80)", transformOrigin: "center bottom" });
    const ml = text(f, 880, 690, 120, "RISAU", "kicker", { fontSize: "18px", textAlign: "center", opacity: 0 });
    tl.to([mt, ml], { opacity: 1, duration: 0.4 }, bubs[0].t - 0.2);
    tl.set(fill, { scaleY: 0.05 }, 0);
    bubs.forEach((bb, i) => tl.to(fill, { scaleY: 0.35 + i * 0.3, duration: 0.6, ease: E.out }, bb.t + 0.1));
    tl.to([...bubs.map((x) => x.c), mt, ml], { opacity: 0, duration: 0.6 }, sc.end - 1.3);
  };

  // ======================= S02 — body symptoms, then a sleepless night =======================
  S.s02 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v2;
    plate(b, "assets/img/g02_office.jpg", sc.start, v.start + 0.6, { scale: 1.0 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/m2_office_last.jpg", sc.end, { scale: 1.1 });
    box(b, 0, 0, 1920, 1080, "vignette");
    // night layer sits in the fx plane so it covers the clip
    const tN = T("malam dia baring");
    const night = box(f, 0, 0, 1920, 1080, "", null, { overflow: "hidden", opacity: 0 });
    const ni = box(night, 0, 0, 1920, 1080, ""); img(ni, "assets/img/g01_awake.jpg", "cover", { filter: "brightness(.45) saturate(.7) hue-rotate(-12deg)" });
    box(night, 0, 0, 1920, 1080, "", null, { background: "linear-gradient(rgba(8,16,40,.45), rgba(4,8,20,.6))" });
    box(night, 0, 0, 1920, 1080, "", null, { background: "linear-gradient(to right, rgba(4,8,20,.8), rgba(4,8,20,0) 55%)" });
    tl.to(night, { opacity: 1, duration: 0.9, ease: "sine.inOut" }, tN - 0.5);
    cam(ni, tN - 0.5, sc.end, { scale: 1.05 }, { scale: 1.16, x: -120 });
    sfx("whoosh_soft", tN - 0.5, 0.4);
    shade(f, "r", "50%");
    // body symptoms
    const items = [["heart", "Dada rasa ketat", "dada dia rasa ketat", "#e07a80"], ["stiff", "Bahu tegang", "bahu dia tegang", "var(--gold2)"]];
    const chips = items.map(([ic, l, ph, col], i) => {
      const t = T(ph) - 0.15;
      const c = chip(f, 1180, 230 + i * 120, ic, l, { cls: "glass", ic: col, is: 54, style: { fontSize: "34px", padding: "18px 28px" } });
      slideIn(c.c, t, 50, 0, 0.5);
      sfx("swipe", t, 0.4);
      return c;
    });
    ringPulse(f, 1232, 280, T("ketat"), 3, "rgba(224,122,128,.6)", 120, 0.35);
    sfx("heartbeat", T("ketat") - 0.1, 0.5);
    tl.to(chips.map((c) => c.c), { opacity: 0, x: 40, duration: 0.5 }, tN - 0.6);
    // night clock 23:00 → 03:00
    const clk = text(f, 120, 220, 600, "23:00", "serif", { fontSize: "110px", fontWeight: "700", color: "var(--ivory)" });
    const cl2 = text(f, 126, 360, 600, "BERJAM-JAM TAK LELAP", "kicker", { fontSize: "24px", color: "var(--teal2)" });
    fadeIn(clk, tN, 0.4); fadeIn(cl2, tN + 0.4, 0.5);
    counter(clk, 23, 27, tN + 0.2, 2.4, (x) => { const hh = Math.floor(x) % 24, mm = Math.floor((x % 1) * 60); return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0"); });
    for (let i = 0; i < 5; i++) sfx("tick", tN + 0.2 + i * 0.5, 0.35);
    // racing thoughts: orbiting dots around her head
    const tO = T("otak dia tak berhenti");
    const orbit = box(f, 1150, 300, 260, 260, "", null, { opacity: 0 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      box(orbit, 130 + Math.cos(a) * 110 - 9, 130 + Math.sin(a) * 110 - 9, 18, 18, "dot", null, { background: i % 2 ? "var(--gold2)" : "var(--teal2)", boxShadow: "0 0 12px rgba(227,201,143,.8)" });
    }
    orbit.style.left = "1270px"; orbit.style.top = "300px";
    tl.to(orbit, { opacity: 0.9, duration: 0.4 }, tO - 0.3);
    tl.fromTo(orbit, { rotation: 0 }, { rotation: 720, duration: Math.max(1, sc.end - tO + 0.3), ease: "none" }, tO - 0.3);
    sfx("pulse", tO, 0.35);
  };

  // ======================= S03 — "everyone worries"… but every day, for months? =======================
  S.s03 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tA = T("jangan fikir sangat") - 0.6;
    const q = box(f, 260, 150, 1400, 170, "card", null, { borderRadius: "36px", boxShadow: "0 16px 36px rgba(0,0,0,.35)" });
    q.innerHTML = `<div style="padding:34px 50px;font-family:Inter;font-weight:700;font-size:50px;color:var(--navy);text-align:center">“Alah, jangan fikir sangat. Semua orang pun risau.”</div>`;
    slideIn(q, tA, 0, 30, 0.5);
    sfx("pop", tA, 0.45);
    // a month grid: almost every day marked
    const tH = T("hampir setiap hari");
    const gx = 520, gy = 380, cw = 126, ch = 62;
    const marks = [];
    for (let d = 0; d < 28; d++) {
      const r = Math.floor(d / 7), c = d % 7;
      const cell = box(f, gx + c * cw, gy + r * ch, cw - 10, ch - 10, "", null, { border: "2px solid rgba(245,238,223,.35)", borderRadius: "8px" });
      fadeIn(cell, tH - 0.6 + d * 0.01, 0.3);
      if ([5, 13, 20].indexOf(d) === -1) {
        const m = box(cell, (cw - 10) / 2 - 14, (ch - 10) / 2 - 14, 28, 28, "dot", null, { background: "#e07a80" });
        tl.fromTo(m, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: E.back }, tH + d * 0.045);
        marks.push(m);
      }
    }
    sfx("pops", tH, 0.35);
    const mo = text(f, 0, 640, 1920, "1 bulan", "h-md", { textAlign: "center", color: "var(--ivory)" });
    fadeIn(mo, T("berbulanbulan") - 0.4, 0.4);
    counter(mo, 1, 6, T("berbulanbulan") - 0.3, 1.0, (x) => Math.round(x) + " bulan");
    sfx("tick", T("berbulanbulan") - 0.3, 0.4); sfx("tick", T("berbulanbulan"), 0.4);
    // still ordinary worry?
    const tR = T("masih risau biasa");
    tl.to(f.children, { opacity: 0.12, duration: 0.5 }, tR - 0.8);
    const big = text(f, 0, 360, 1920, "", "h-lg", { textAlign: "center", color: "var(--gold2)", textShadow: "0 6px 26px rgba(0,0,0,.6)" });
    const bw = words(big, "Masih risau biasa?");
    tl.fromTo(bw, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: E.out, stagger: 0.12 }, tR - 0.5);
    sfx("accent", tR - 0.3, 0.5);
  };

  // ======================= S04 — title =======================
  S.s04 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    const gl = box(b, 560, 120, 800, 800, "glow", null, { background: "radial-gradient(circle, rgba(127,179,174,.32), rgba(127,179,174,0) 65%)" });
    tl.fromTo(gl, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 3, ease: "sine.inOut" }, sc.start);
    dust(b, 40, 404, sc.start, sc.end, { color: "rgba(227,201,143,.95)", op: 0.6, rise: 90, max: 4 });
    // ECG that slows from racing to calm
    const tG = T("generalized anxiety disorder");
    const e1 = ecg(f, 260, 120, 1400, 130, 16, "#e07a80");
    tl.set(e1.g, { opacity: 0 }, sc.start);
    tl.to(e1.g, { opacity: 0.85, duration: 0.3 }, sc.start + 0.2);
    drawSVG(e1.path, sc.start + 0.2, 1.6);
    sfx("heartbeat", sc.start + 0.2, 0.45);
    // title
    const k = text(f, 0, 300, 1920, "SEJARAH", "kicker", { textAlign: "center", fontSize: "34px", letterSpacing: ".6em" });
    const h = text(f, 0, 350, 1920, "", "h-xl", { textAlign: "center", color: "var(--ivory)", fontSize: "176px", letterSpacing: ".06em" });
    const hl = letters(h, "ANXIETY");
    const sub = text(f, 0, 545, 1920, "GENERALIZED ANXIETY DISORDER", "serif", { textAlign: "center", fontSize: "46px", fontWeight: "600", color: "var(--gold2)", letterSpacing: ".18em" });
    const ms = text(f, 0, 615, 1920, "Gangguan Kebimbangan Menyeluruh", "garamond", { textAlign: "center", fontStyle: "italic", fontSize: "44px", color: "var(--parch)" });
    sfx("riser", tG - 3.0, 0.5);
    fadeIn(k, tG - 0.6, 0.6, { y: -20 });
    revealLetters(hl, tG - 0.3, { stagger: 0.06 });
    fadeIn(sub, tG + 0.6, 0.7, { y: 20 });
    fadeIn(ms, T("gangguan kebimbangan") - 0.1, 0.7, { y: 16 });
    sfx("boom", tG - 0.2, 0.7); sfx("shimmer", tG + 0.8, 0.4);
    // the line calms down
    const e2 = ecg(f, 260, 120, 1400, 130, 5, "#7fb3ae");
    tl.set(e2.g, { opacity: 0 }, sc.start);
    tl.to(e1.g, { opacity: 0, duration: 0.8 }, tG + 1.4);
    tl.to(e2.g, { opacity: 0.85, duration: 0.3 }, tG + 1.4);
    drawSVG(e2.path, tG + 1.4, 2.4);
    // 2,000+ years
    const tY = T("dua ribu tahun");
    const orn = ornament(f, 660, 720, 600, tY - 0.6);
    void orn;
    const yr = text(f, 0, 750, 1920, "0", "serif", { textAlign: "center", fontSize: "54px", fontWeight: "700", color: "var(--ivory)" });
    fadeIn(yr, tY - 0.4, 0.3);
    counter(yr, 0, 2000, tY - 0.4, 1.2, (x) => Math.round(x).toLocaleString("en-US") + "+ tahun untuk memahaminya");
    sfx("tick", tY - 0.3, 0.4); sfx("tick", tY + 0.1, 0.4); sfx("tick", tY + 0.5, 0.4);
  };

  // ======================= S05 — Ancient Rome: Cicero, angor vs anxietas =======================
  S.s05 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v3;
    plate(b, "assets/img/g03_rome.jpg", sc.start, v.start + 0.6, { scale: 1.12, x: 40 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/m3_rome_last.jpg", sc.end, { scale: 1.1, x: -40 });
    grade(b, "sepia");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "r", "55%");
    const tR = T("rom purba");
    const pl = text(f, 110, 150, 900, "", "h-lg", { color: "var(--ivory)", textShadow: "0 6px 30px rgba(0,0,0,.6)" });
    const pls = letters(pl, "ROM PURBA");
    const er = text(f, 116, 262, 700, "± 45 SEBELUM MASIHI", "kicker", { fontSize: "24px" });
    revealLetters(pls, tR - 0.3, { stagger: 0.05 });
    fadeIn(er, tR + 0.3, 0.5);
    sfx("whoosh_long", sc.start, 0.5);
    tl.to([pl, er], { opacity: 0, y: -20, duration: 0.5 }, T("cicero") + 1.6);
    lowerThird(f, "CICERO", "Ahli falsafah Rom · 106–43 SM", T("cicero") - 0.2, 3.4);
    // two Latin words
    function latin(y, word, meaning, ic, col, t) {
      const c = box(f, 1160, y, 660, 190, "card navy", null, { borderRadius: "16px", borderLeft: `8px solid ${col}` });
      c.innerHTML = `<div style="display:flex;align-items:center;gap:26px;padding:30px 34px"><div class="icon" style="width:84px;height:84px;flex:none;color:${col}">${H.ICON[ic]}</div><div><div style="font-family:'Playfair Display';font-style:italic;font-weight:700;font-size:58px;color:var(--ivory)">${word}</div><div style="font-family:Inter;font-weight:600;font-size:26px;color:${col};margin-top:4px">${meaning}</div></div></div>`;
      slideIn(c, t, 60, 0, 0.6);
      sfx("card", t, 0.5);
      return c;
    }
    const tA = T("angor");
    const c1 = latin(170, "angor", "takut yang datang sekejap", "bolt", "#e07a80", tA - 0.3);
    tl.to(c1.querySelector(".icon"), { opacity: 0.3, duration: 0.08, yoyo: true, repeat: 5 }, tA + 0.3);
    const tX = T("anxietas");
    const c2 = latin(390, "anxietas", "bimbang yang menetap, berpanjangan", "cloud", "#7fb3ae", tX - 0.3);
    tl.fromTo(c2.querySelector(".icon"), { y: 0 }, { y: -8, duration: 1.4, yoyo: true, repeat: 3, ease: "sine.inOut" }, tX + 0.3);
    const tC = T("catatan terawal");
    const note = text(f, 1160, 610, 660, "ANTARA CATATAN TERAWAL", "kicker", { fontSize: "24px" });
    fadeIn(note, tC - 0.2, 0.5, { y: 12 });
  };

  // ======================= S06 — 1621: Robert Burton =======================
  S.s06 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    plate(b, "assets/img/g04_library.jpg", sc.start, sc.end, { scale: 1.08, x: 60 }, { scale: 1.18, x: -20 });
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "l", "62%");
    sfx("page", sc.start + 0.1, 0.6);
    const tY = T("1621");
    const yr = text(f, 110, 130, 600, "1500", "h-lg", { color: "var(--gold2)" });
    fadeIn(yr, tY - 1.0, 0.3);
    counter(yr, 1500, 1621, tY - 0.9, 0.9, (x) => String(Math.round(x)));
    sfx("boom", tY, 0.45);
    // the book as a typographic cover
    const tB = T("the anatomy of");
    const bk = box(f, 110, 250, 560, 430, "card", null, { borderRadius: "6px 14px 14px 6px", background: "linear-gradient(150deg,#5a2a2e,#2e1416)", borderLeft: "16px solid #1b0b0c", boxShadow: "0 24px 50px rgba(0,0,0,.55)" });
    bk.innerHTML = `<div style="position:absolute;inset:24px;border:2px solid rgba(227,201,143,.6)"></div>
      <div style="position:absolute;left:30px;right:30px;top:70px;text-align:center;font-family:'Playfair Display';font-weight:700;font-size:30px;letter-spacing:.2em;color:var(--gold2)">THE</div>
      <div style="position:absolute;left:30px;right:30px;top:112px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:56px;color:var(--ivory)">ANATOMY</div>
      <div style="position:absolute;left:30px;right:30px;top:184px;text-align:center;font-family:'Playfair Display';font-style:italic;font-size:30px;color:var(--gold2)">of</div>
      <div style="position:absolute;left:30px;right:30px;top:224px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:52px;color:var(--ivory)">MELANCHOLY</div>
      <div style="position:absolute;left:30px;right:30px;bottom:56px;text-align:center;font-family:Inter;font-weight:600;font-size:22px;letter-spacing:.2em;color:var(--gold2)">ROBERT BURTON · 1621</div>`;
    tl.fromTo(bk, { opacity: 0, rotationY: -50, x: -60 }, { opacity: 1, rotationY: 0, x: 0, duration: 0.8, ease: E.out }, T("robert burton") - 0.3);
    sfx("book_open", T("robert burton") - 0.2, 0.55);
    tl.to(bk, { scale: 1.04, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, tB);
    // symptoms he described
    const items = [["rasa takut tanpa", "eye", "Takut tanpa sebab yang jelas"], ["jantung berdebardebar", "heart", "Jantung berdebar-debar"], ["susah tidur", "moon", "Susah tidur"]];
    items.forEach(([ph, ic, l], i) => {
      const t = T(ph) - 0.2;
      const c = chip(f, 720, 300 + i * 120, ic, l, { cls: "glass", ic: "var(--gold2)", is: 50, style: { fontSize: "30px", padding: "16px 26px" } });
      slideIn(c.c, t, 40, 0, 0.5);
      sfx("click", t, 0.4);
    });
  };

  // ======================= S07 — 1869: George Beard, "neurasthenia" =======================
  S.s07 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const tC = T("abad kesembilan belas");
    const k = text(f, 0, 130, 1920, "ABAD KE-19 · AMERIKA", "kicker", { textAlign: "center", fontSize: "30px", color: "var(--burg)" });
    fadeIn(k, tC - 0.3, 0.5, { y: -14 });
    sfx("whoosh_soft", tC - 0.3, 0.4);
    const tY = T("pada tahun 1869");
    const md = medallion(f, 150, 250, 230, "George Beard", "1839–1883", { fs: 36 });
    md.n.style.color = "var(--navy)"; if (md.s) md.s.style.color = "#5e451a";
    fadeIn(md.m, tY - 0.2, 0.6, { y: 20 });
    const yr = text(f, 160, 640, 220, "1869", "serif", { textAlign: "center", fontSize: "60px", fontWeight: "800", color: "var(--burg)" });
    fadeIn(yr, tY, 0.5);
    sfx("tick", tY, 0.5);
    // the umbrella word
    const tN = T("neurasthenia");
    const w = text(f, 560, 300, 1200, "", "h-lg", { textAlign: "center", color: "var(--navy)", fontSize: "100px" });
    const wl = letters(w, "neurasthenia");
    revealLetters(wl, tN - 0.3, { stagger: 0.04, y: 20, rx: 0 });
    sfx("type", tN - 0.3, 0.4);
    const mean = text(f, 560, 420, 1200, "“keletihan saraf”", "garamond", { textAlign: "center", fontStyle: "italic", fontSize: "50px", color: "var(--burg)" });
    fadeIn(mean, T("keletihan saraf") - 0.2, 0.5, { y: 12 });
    // a label for many symptoms
    const tM = T("macammacam simptom");
    const syms = [["work", "Letih"], ["heart", "Berdebar"], ["moon", "Susah tidur"], ["cloud", "Risau"]];
    const lines = mk("div", "abs", f, `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${syms.map((_, i) => `<path class="ln" d="M1160 500 L${700 + i * 300} 590" stroke="#9b7a3a" stroke-width="3" stroke-dasharray="5 7"/>`).join("")}</svg>`, { left: "0", top: "0" });
    drawSVG(lines.querySelectorAll(".ln"), tM - 0.2, 0.5, 0.1);
    syms.forEach(([ic, l], i) => {
      const t = tM + 0.4 + i * 0.35;
      const c = chip(f, 600 + i * 300, 590, ic, l, { ic: "var(--burg)", is: 40, w: 250, style: { fontSize: "26px", padding: "12px 18px", justifyContent: "center" } });
      popIn(c.c, t, 0.4, 0.6);
      sfx("pop", t, 0.35);
    });
  };

  // ======================= S08 — 1871: Da Costa, "irritable heart" =======================
  S.s08 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v4;
    plate(b, "assets/img/g05_fieldtent.jpg", sc.start, v.start + 0.6, { scale: 1.0 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/m4_tent_last.jpg", sc.end, { scale: 1.1, x: 40 });
    grade(b, "sepia");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "b");
    lowerThird(f, "JACOB DA COSTA", "Doktor Amerika · 1833–1900", T("jacob da costa") - 0.2, 3.4);
    const yr = text(f, 110, 140, 500, "1871", "h-lg", { color: "var(--gold2)", textShadow: "0 4px 20px rgba(0,0,0,.6)" });
    const yl = text(f, 116, 250, 700, "PERANG SAUDARA AMERIKA", "kicker", { fontSize: "22px" });
    fadeIn(yr, sc.start + 0.3, 0.5, { x: -20 }); fadeIn(yl, T("askar perang saudara") - 0.2, 0.5);
    sfx("boom", sc.start + 0.35, 0.45);
    // racing heart trace
    const tB = T("berdebardebar");
    const e = ecg(f, 1060, 150, 760, 150, 9, "#e07a80");
    tl.set(e.g, { opacity: 0 }, sc.start);
    tl.to(e.g, { opacity: 0.95, duration: 0.2 }, tB - 0.3);
    drawSVG(e.path, tB - 0.3, 1.4);
    sfx("heartbeat", tB - 0.2, 0.55);
    const sn = chip(f, 1060, 330, "lungs", "Sesak nafas", { cls: "glass", ic: "#e07a80", is: 46, style: { fontSize: "28px", padding: "14px 22px" } });
    slideIn(sn.c, T("sesak nafas") - 0.2, 40, 0, 0.5);
    const ok = chip(f, 1360, 330, "tick", "Jantung sihat", { cls: "glass", ic: "var(--teal2)", is: 46, style: { fontSize: "28px", padding: "14px 22px" } });
    slideIn(ok.c, T("sebenarnya sihat") - 0.2, 40, 0, 0.5);
    sfx("click", T("sesak nafas") - 0.2, 0.4); sfx("chime", T("sebenarnya sihat"), 0.35);
    // the name
    const tI = T("irritable heart");
    const nm = box(f, 1060, 450, 760, 120, "card", null, { borderRadius: "14px", textAlign: "center" });
    nm.innerHTML = `<div style="padding:26px;font-family:'Playfair Display';font-style:italic;font-weight:700;font-size:54px;color:var(--burg)">“irritable heart”</div>`;
    popIn(nm, tI - 0.2, 0.5, 0.7);
    sfx("stamp", tI, 0.45);
    // linked to anxiety
    const tK = T("berkait rapat");
    tl.to([e.g, sn.c, ok.c], { opacity: 0.25, duration: 0.4 }, tK - 0.5);
    const link = box(f, 1060, 600, 760, 90, "", null, { display: "flex", alignItems: "center", justifyContent: "center", gap: "22px" });
    link.innerHTML = `<div class="icon" style="width:64px;height:64px;color:#e07a80">${H.ICON.heart}</div><div style="width:120px;height:3px;background:var(--gold2)"></div><div class="icon" style="width:64px;height:64px;color:var(--teal2)">${H.ICON.cloud}</div><div style="font-family:Inter;font-weight:700;font-size:32px;color:var(--ivory)">kebimbangan</div>`;
    fadeIn(link, tK - 0.2, 0.5, { y: 16 });
    sfx("swipe", tK - 0.2, 0.4);
  };
})();
