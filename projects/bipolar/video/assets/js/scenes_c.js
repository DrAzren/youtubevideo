/* Scenes 19–27: DSM-III & Bipolar II, myth, episode length, 1–2/100, holistic care, recovery, journey recap, book, screening + end card */
(function () {
  const H = HF;
  const { tl, S, at, mk, box, img, letters, words, icon, paperCard, fadeIn, popIn, fadeOut, slideIn, revealLetters, drawLine, drawSVG, cam, dust, lowerThird, yearTimeline, sfx, E } = H;
  const { plate, grade, shade, text, chip, ringPulse, burst, ornament, moodWave, holdLast, counter } = H;

  // ======================= S19 — 1980 DSM-III, 1994 Bipolar II =======================
  S.s19 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    // timeline along the top: 1854 → 1994
    const years = [{ label: "1854", pos: 0.0 }, { label: "1899", pos: 0.2 }, { label: "1949", pos: 0.4 }, { label: "1957", pos: 0.6 }, { label: "1980", pos: 0.8 }, { label: "1994", pos: 1.0 }];
    const ytl = yearTimeline(f, 260, 80, 1400, years);
    drawLine(ytl.line, sc.start + 0.2, 1.2);
    ytl.ticks.forEach((tk, i) => {
      const t = sc.start + 0.3 + i * 0.16;
      popIn(tk.tick, t, 0.4, 0); fadeIn(tk.lab, t + 0.05, 0.4, { y: 10 });
      tl.set(tk.lab, { opacity: i < 4 ? 0.45 : 0.45 }, t + 0.5);
    });
    sfx("whoosh_soft", sc.start + 0.2, 0.4);
    const hl = (i, t) => {
      tl.to(ytl.ticks[i].lab, { opacity: 1, scale: 1.15, duration: 0.4, ease: E.back }, t);
      tl.to(ytl.ticks[i].tick, { background: "#e3c98f", scale: 1.4, duration: 0.3 }, t);
      sfx("tick", t, 0.5);
    };
    // 1980 — the manual
    const t80 = T("1980");
    hl(4, t80 - 0.1);
    const man = box(f, 200, 330, 330, 440, "", null, { perspective: "1200px" });
    const cover = box(man, 0, 0, 330, 440, "card", null, { borderRadius: "8px 14px 14px 8px", background: "linear-gradient(150deg,#2a4672,#13233f)", border: "2px solid var(--gold)", borderLeft: "18px solid #0b1629" });
    cover.innerHTML = `<div style="position:absolute;left:24px;right:20px;top:60px;text-align:center;font-family:Inter;font-weight:800;font-size:58px;color:var(--ivory);letter-spacing:.02em;white-space:nowrap">DSM-III</div><div style="position:absolute;left:24px;right:20px;top:170px;text-align:center;font-family:Inter;font-weight:600;font-size:20px;letter-spacing:.2em;color:var(--gold2)">MANUAL DIAGNOSIS</div><div style="position:absolute;left:24px;right:20px;bottom:40px;text-align:center;font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--gold2)">1980</div>`;
    tl.fromTo(man, { opacity: 0, rotationY: -40, x: -80 }, { opacity: 1, rotationY: 0, x: 0, duration: 0.8, ease: E.out }, T("dsmiii") - 0.6);
    sfx("book_open", T("dsmiii") - 0.5, 0.6);
    // manic-depressive → bipolar disorder
    const tR = T("secara rasmi diganti");
    const old = text(f, 640, 380, 1100, "Manik-depresif", "h-lg", { color: "rgba(245,238,223,.85)" });
    fadeIn(old, T("istilah manikdepresif") - 0.1, 0.5, { x: 30 });
    const strike = box(f, 630, 440, 720, 8, "", null, { background: "var(--burg2)", transformOrigin: "left center" });
    drawLine(strike, tR - 0.1, 0.5);
    sfx("swipe", tR - 0.1, 0.5);
    const nw = text(f, 640, 510, 1100, "", "h-lg", { color: "var(--gold2)" });
    const nl = letters(nw, "Bipolar disorder");
    revealLetters(nl, T("bipolar disorder") - 0.2, { stagger: 0.04, y: 20, rx: 0 });
    sfx("stamp", T("bipolar disorder") - 0.1, 0.45);
    // 1994 — Bipolar II with hypomania
    const t94 = T("1994");
    tl.to([man, old, strike, nw], { opacity: 0, y: -30, duration: 0.6 }, t94 - 0.7);
    hl(5, t94 - 0.1);
    const ttl = text(f, 200, 330, 900, "Bipolar jenis II", "h-lg", { color: "var(--ivory)" });
    slideIn(ttl, T("bipolar jenis dua") - 0.3, -40, 0, 0.6);
    sfx("card", T("bipolar jenis dua") - 0.3, 0.45);
    const fn = (u) => { const s = Math.sin(u * Math.PI * 4); return s > 0 ? s * 0.32 : s * 0.9; };
    const mw = moodWave(f, 200, 480, 1520, 300, fn, { sw: 6, n: 300 });
    const tHp = T("hipomania");
    fadeIn(mw.axis, T("kemurungan dan hipomania") - 0.6, 0.3);
    drawSVG(mw.path, T("kemurungan dan hipomania") - 0.5, 2.6);
    const la = text(f, 200, 790, 700, "kemurungan", "", { fontSize: "28px", fontWeight: "700", color: "var(--teal2)" });
    const lb = text(f, 1020, 420, 700, "hipomania — mania yang lebih ringan", "", { fontSize: "28px", fontWeight: "700", color: "var(--gold2)" });
    fadeIn(la, T("kemurungan dan hipomania") - 0.1, 0.4);
    fadeIn(lb, T("lebih ringan") - 0.4, 0.5, { y: -10 });
    sfx("draw", tHp - 0.4, 0.35);
  };

  // ======================= S20 — the myth: "moody" ≠ bipolar =======================
  S.s20 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const tS = T("salah faham");
    const k = text(f, 0, 140, 1920, "SALAH FAHAM YANG BIASA", "kicker", { textAlign: "center", fontSize: "32px", color: "var(--burg)" });
    fadeIn(k, tS - 0.3, 0.5, { y: -16 });
    sfx("accent", tS, 0.4);
    // "bipolar" used as a label in conversation
    const tR = T("ramai orang guna");
    const bub = box(f, 520, 230, 880, 150, "card", null, { borderRadius: "28px", boxShadow: "0 14px 30px rgba(0,0,0,.25)" });
    bub.innerHTML = `<div style="padding:34px 44px;font-family:Inter;font-weight:600;font-size:46px;color:var(--navy)">“Dia tu bipolar lah…”</div>`;
    slideIn(bub, tR - 0.2, 0, 30, 0.5);
    sfx("pop", tR, 0.45);
    // morning happy, evening angry
    const tP = T("pagi gembira");
    const am = box(f, 420, 460, 480, 300, "card", null, { borderRadius: "18px", textAlign: "center" });
    am.innerHTML = `<div class="icon" style="width:130px;height:130px;margin:34px auto 6px;color:var(--gold3)">${H.ICON.mask}</div><div style="font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--navy)">Pagi: gembira</div>`;
    const pm = box(f, 1020, 460, 480, 300, "card", null, { borderRadius: "18px", textAlign: "center" });
    pm.innerHTML = `<div class="icon" style="width:130px;height:130px;margin:34px auto 6px;color:var(--burg)">${H.ICON.mask2}</div><div style="font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--navy)">Petang: marah</div>`;
    slideIn(am, tP - 0.2, -40, 0, 0.5); slideIn(pm, T("petang marah") - 0.2, 40, 0, 0.5);
    sfx("click", tP - 0.2, 0.4); sfx("click", T("petang marah") - 0.2, 0.4);
    // stamp: MITOS
    const tN = T("itu bukan bipolar");
    tl.to([am, pm, bub], { opacity: 0.12, duration: 0.4 }, tN - 0.3);
    const st = box(f, 0, 400, 1920, 220, "center");
    const stp = mk("div", "stamp", st, "MITOS", { position: "relative", fontSize: "150px", padding: "10px 60px", borderWidth: "10px" });
    tl.fromTo(stp, { opacity: 0, scale: 2.6, rotation: -14 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.32, ease: "power4.in" }, tN - 0.25);
    sfx("stamp", tN + 0.07, 0.8);
    const nb = text(f, 0, 690, 1920, "Itu bukan bipolar.", "h-md", { textAlign: "center", color: "var(--navy)" });
    fadeIn(nb, tN + 0.4, 0.5, { y: 20 });
  };

  // ======================= S21 — how long an episode lasts =======================
  S.s21 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tE = T("episod bipolar berlangsung");
    const h = text(f, 110, 130, 1700, "Episod bipolar: berhari-hari, berminggu-minggu", "h-sm", { color: "var(--ivory)" });
    slideIn(h, tE - 0.2, -30, 0, 0.6);
    sfx("lowerthird", tE - 0.2, 0.4);
    // duration bars on a common day scale (0–14 days)
    const X = 560, W = 1160, unit = W / 14;
    const axis = box(f, X, 720, W, 2, "", null, { background: "rgba(245,238,223,.35)" });
    fadeIn(axis, tE + 0.3, 0.4);
    [0, 7, 14].forEach((d) => {
      const lb = text(f, X + d * unit - 60, 734, 120, d + " hari", "", { textAlign: "center", fontSize: "22px", fontWeight: "600", color: "rgba(245,238,223,.7)" });
      fadeIn(lb, tE + 0.4, 0.4);
    });
    function bar(y, days, color, label, sub, t) {
      const lab = text(f, 110, y + 4, 430, label, "", { fontSize: "34px", fontWeight: "700", color: "var(--ivory)", textAlign: "right" });
      const sb = text(f, 110, y + 48, 430, sub, "", { fontSize: "22px", fontWeight: "600", color: color, textAlign: "right" });
      const br = box(f, X, y, Math.max(10, days * unit), 76, "", null, { background: color, borderRadius: "0 10px 10px 0", transformOrigin: "left center" });
      fadeIn(lab, t - 0.2, 0.4, { x: -20 }); fadeIn(sb, t, 0.4);
      tl.fromTo(br, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: E.out }, t);
      sfx("scale", t, 0.4);
      return br;
    }
    bar(250, 0.15, "rgba(245,238,223,.6)", "Perubahan mood biasa", "beberapa jam", T("berharihari") - 0.2);
    bar(400, 7, "var(--gold2)", "Episod mania", "sekurang-kurangnya 7 hari", T("episod mania") - 0.1);
    bar(550, 14, "var(--teal2)", "Episod kemurungan", "sekurang-kurangnya 14 hari", T("episod kemurungan") - 0.1);
    const note = text(f, 560, 790, 1200, "Rujukan: kriteria DSM-5 · hipomania ≥ 4 hari", "", { fontSize: "20px", fontWeight: "500", color: "rgba(245,238,223,.55)", letterSpacing: ".06em" });
    fadeIn(note, T("episod mania") + 0.5, 0.5);
    // do not use "bipolar" as a label
    const tJ = T("tolong jangan guna");
    tl.to(f.children, { opacity: 0.1, duration: 0.5 }, tJ - 0.4);
    const tag = box(f, 520, 330, 380, 120, "card", "<div style='padding:28px 0;text-align:center;font-family:Inter;font-weight:800;font-size:52px;color:var(--navy)'>“moody”</div>", { borderRadius: "60px" });
    slideIn(tag, tJ - 0.2, 0, 30, 0.5);
    const x = icon(f, "cross", 640, 320, 140, "var(--burg2)");
    tl.fromTo(x, { opacity: 0 }, { opacity: 1, duration: 0.01 }, T("moody") - 0.1);
    drawSVG(x.querySelectorAll("path"), T("moody") - 0.1, 0.4, 0.15);
    sfx("swipe", T("moody") - 0.1, 0.5);
    const tD = T("diagnosis perubatan");
    const dg = box(f, 1000, 330, 520, 120, "card", null, { borderRadius: "16px", display: "flex", alignItems: "center", gap: "20px", padding: "0 30px", borderLeft: "8px solid var(--teal)" });
    dg.innerHTML = `<div class="icon" style="width:66px;height:66px;color:var(--teal)">${H.ICON.stetho}</div><div style="font-family:'Playfair Display';font-weight:700;font-size:42px;color:var(--navy)">Diagnosis perubatan</div>`;
    slideIn(dg, tD - 0.3, 40, 0, 0.5);
    sfx("card", tD - 0.3, 0.5);
  };

  // ======================= S22 — today: about 1–2 in every 100 =======================
  S.s22 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    dust(b, 24, 2201, sc.start, sc.end, { color: "rgba(227,201,143,.9)", op: 0.45, rise: 70, max: 4 });
    const tH = T("hari ni bipolar dianggarkan");
    // 10 × 10 grid of people
    const gx = 220, gy = 150, cell = 62;
    const dots = [];
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
      const d = box(f, gx + c * cell, gy + r * cell, 44, 44, "icon", H.ICON.person, { color: "rgba(245,238,223,.45)" });
      dots.push(d);
      tl.fromTo(d, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: E.out }, tH - 0.3 + (r + c) * 0.03);
    }
    sfx("pops", tH - 0.2, 0.35);
    const tO = T("satu hingga dua orang");
    [44, 77].forEach((i, k) => {
      tl.to(dots[i], { color: "#e3c98f", scale: 1.35, duration: 0.4, ease: E.back }, tO + k * 0.45);
      ringPulse(f, gx + (i % 10) * cell + 22, gy + Math.floor(i / 10) * cell + 22, tO + k * 0.45, 2, "rgba(227,201,143,.7)", 70, 0.3);
      sfx("pop", tO + k * 0.45, 0.45);
    });
    const big = text(f, 960, 260, 860, "1–2", "h-xl", { color: "var(--gold2)", fontSize: "190px" });
    const per = text(f, 966, 470, 860, "DALAM SETIAP 100 ORANG", "kicker", { fontSize: "32px" });
    const est = text(f, 966, 530, 860, "anggaran kekerapan seumur hidup", "", { fontSize: "26px", fontWeight: "500", color: "rgba(245,238,223,.7)" });
    tl.fromTo(big, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, ease: E.back }, tO - 0.1);
    fadeIn(per, T("seratus orang") - 0.3, 0.5, { y: 16 });
    fadeIn(est, T("dianggarkan") + 0.1, 0.5);
  };

  // ======================= S23 — treatment is more than medicine =======================
  S.s23 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    plate(b, "assets/img/b09_modern_clinic.jpg", sc.start, sc.end, { scale: 1.12, x: 60 }, { scale: 1.02 });
    grade(b, "dim");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tB = T("bukan sekadar ubat");
    const hub = box(f, 1180, 330, 240, 240, "dot", null, { background: "radial-gradient(circle at 40% 35%, #2a4672, #0e1a30 75%)", border: "4px solid var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" });
    hub.innerHTML = `<div style="font-family:Inter;font-weight:800;font-size:26px;letter-spacing:.12em;line-height:1.3;color:var(--gold2)">RAWATAN<br>HOLISTIK</div>`;
    popIn(hub, tB - 0.3, 0.6, 0.4);
    sfx("boom", tB - 0.2, 0.35);
    const cx = 1300, cy = 450, R = 330;
    const items = [["penstabil mood seperti", "pill", "Penstabil mood", "lithium, valproate"], ["antipsikotik", "flask", "Antipsikotik", "tertentu"], ["psikoterapi", "talk", "Psikoterapi", ""], ["psikoedukasi", "book", "Psikoedukasi", "kenal tanda awal"], ["rutin tidur", "sleep", "Rutin tidur", "yang teratur"], ["sokongan keluarga", "family", "Sokongan keluarga", ""]];
    const spokes = mk("div", "abs", f, `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${items.map((_, i) => { const a = -Math.PI / 2 + (i * Math.PI * 2) / items.length; return `<path class="sp" d="M${cx + Math.cos(a) * 125} ${cy + Math.sin(a) * 125} L${cx + Math.cos(a) * (R - 70)} ${cy + Math.sin(a) * (R - 70)}" stroke="rgba(227,201,143,.6)" stroke-width="3" stroke-dasharray="4 8"/>`; }).join("")}</svg>`, { left: "0", top: "0" });
    const sp = spokes.querySelectorAll(".sp");
    items.forEach(([ph, ic, l, s], i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / items.length;
      const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * (R - 30);
      const t = T(ph) - 0.25;
      const c = box(f, x - 150, y - 58, 300, 116, "card glass", null, { borderRadius: "16px", display: "flex", alignItems: "center", gap: "14px", padding: "0 18px" });
      c.innerHTML = `<div class="icon" style="width:54px;height:54px;color:var(--gold2);flex:none">${H.ICON[ic]}</div><div><div style="font-family:Inter;font-weight:700;font-size:26px;color:var(--ivory);line-height:1.15">${l}</div>${s ? `<div style="font-family:Inter;font-weight:500;font-size:19px;color:var(--teal2)">${s}</div>` : ""}</div>`;
      drawSVG(sp[i], t - 0.2, 0.4);
      popIn(c, t, 0.5, 0.6);
      sfx(i % 2 ? "click" : "pop", t, 0.4);
    });
    const q = text(f, 110, 160, 560, "Rawatannya bukan sekadar ubat.", "h-md", { color: "var(--ivory)", fontSize: "58px" });
    slideIn(q, tB - 0.6, -30, 0, 0.6);
  };

  // ======================= S24 — a meaningful life =======================
  S.s24 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v6;
    plate(b, "assets/img/b10_recovery.jpg", sc.start, v.start + 0.6, { scale: 1.0 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/r6_walk_last.jpg", sc.end, { scale: 1.08 });
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "l", "45%");
    const items = [["bekerja", "work", "Bekerja"], ["berkeluarga", "family", "Berkeluarga"], ["bermakna", "life", "Hidup yang bermakna"]];
    items.forEach(([ph, ic, l], i) => {
      const t = T(ph) - 0.2;
      const c = chip(f, 110, 230 + i * 130, ic, l, { cls: "glass", ic: "var(--gold2)", is: 58, style: { fontSize: "38px", padding: "18px 30px" } });
      slideIn(c.c, t, -50, 0, 0.55);
      sfx(i === 2 ? "chime" : "pop", t, 0.45);
    });
    const tR = T("rawatan yang betul");
    const k = text(f, 114, 150, 700, "DENGAN RAWATAN YANG BETUL", "kicker", { fontSize: "24px" });
    fadeIn(k, tR - 0.3, 0.6, { x: -20 });
  };

  // ======================= S25 — the journey: Greece → Paris → Australia =======================
  S.s25 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const pts = [[330, 470, "assets/img/b03_greek_stoa.jpg", "Greek purba", "± 400 SM", "hippocrates"], [960, 330, "assets/img/b05_paris_academy.jpg", "Paris", "1854", "ke paris"], [1590, 470, "assets/img/b07_lithium_lab.jpg", "Australia", "1949", "ke lithium"]];
    const path = mk("div", "abs", f, `<svg width="1920" height="1080" viewBox="0 0 1920 1080"><path class="p1" d="M330 470 C520 320 760 300 960 330" fill="none" stroke="#9b7a3a" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/><path class="p2" d="M960 330 C1160 300 1400 320 1590 470" fill="none" stroke="#9b7a3a" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/></svg>`, { left: "0", top: "0" });
    // dashed paths reveal with a clip wipe (dash offsets would fight the dash pattern)
    const p1 = path.querySelector(".p1"), p2 = path.querySelector(".p2");
    tl.set([p1, p2], { opacity: 0 }, sc.start);
    pts.forEach(([x, y, src, name, yr, ph], i) => {
      const t = T(ph) - 0.2;
      const fr = box(f, x - 130, y - 130, 260, 260, "dot", null, { overflow: "hidden", border: "6px solid var(--gold)", boxShadow: "0 16px 34px rgba(0,0,0,.4)" });
      img(fr, src, "cover");
      const n = text(f, x - 200, y + 150, 400, name, "serif", { textAlign: "center", fontSize: "44px", fontWeight: "700", color: "var(--navy)" });
      const yy = text(f, x - 200, y + 210, 400, yr, "kicker", { textAlign: "center", fontSize: "24px", color: "var(--gold3)" });
      popIn(fr, t, 0.6, 0.5); fadeIn(n, t + 0.2, 0.5, { y: 10 }); fadeIn(yy, t + 0.35, 0.5);
      sfx(i === 0 ? "page" : "whoosh_soft", t, 0.45);
      if (i > 0) {
        const p = i === 1 ? p1 : p2;
        tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.6 }, t - 0.6);
      }
    });
    const tJ = T("dua ribu tahun");
    const k = text(f, 0, 130, 1920, "", "h-md", { textAlign: "center", color: "var(--navy)" });
    const kw = words(k, "± 2,000 tahun untuk memahami bipolar");
    tl.fromTo(kw, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E.out, stagger: 0.08 }, tJ - 0.5);
    sfx("accent", tJ, 0.4);
  };

  // ======================= S26 — the book =======================
  S.s26 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    const gl = box(b, 210, 80, 800, 900, "glow", null, { background: "radial-gradient(circle, rgba(227,201,143,.55), rgba(227,201,143,0) 65%)", opacity: 0 });
    tl.to(gl, { opacity: 1, duration: 1.6, ease: "sine.inOut" }, sc.start + 0.2);
    dust(b, 34, 2631, sc.start, sc.end + 20, { color: "rgba(227,201,143,.95)", op: 0.6, rise: 80, max: 4 });
    sfx("riser", sc.start - 0.4, 0.4);
    // 3D book built from the real cover, spine and back
    const stage = box(f, 0, 0, 1920, 1080, "book-stage");
    const shadow = box(stage, 320, 820, 560, 70, "book-shadow");
    const bk = box(stage, 360, 150, 470, 668, "book");
    const D = 50;
    const front = box(bk, 0, 0, 470, 668, "face front", null, { backgroundImage: "url(assets/book/front.jpg)", transform: `translateZ(${D / 2}px)`, overflow: "hidden" });
    box(front, 0, 0, 470, 668, "shade");
    const sheen = box(front, 0, 0, 470, 668, "sheen");
    box(bk, 0, 0, 470, 668, "face back", null, { backgroundImage: "url(assets/book/back.jpg)", transform: `rotateY(180deg) translateZ(${D / 2}px)` });
    box(bk, 0, 0, 50, 668, "face spine", null, { backgroundImage: "url(assets/book/spine.jpg)", left: "-25px", transform: `rotateY(-90deg) translateZ(0px)` });
    box(bk, 0, 0, 46, 660, "face pages", null, { left: "447px", top: "4px", transform: `rotateY(90deg) translateZ(0px)` });
    box(bk, 0, 0, 466, 46, "face ptop", null, { left: "2px", top: "-23px", transform: `rotateX(90deg)` });
    box(bk, 0, 0, 466, 46, "face pbot", null, { left: "2px", top: "645px", transform: `rotateX(-90deg)` });
    const t0 = T("dalam buku saya") - 0.2;
    tl.fromTo(bk, { opacity: 0, z: -900, rotationY: 62, rotationX: 8, y: 40 }, { opacity: 1, z: 0, rotationY: 32, rotationX: 4, y: 0, duration: 2.2, ease: "power3.out" }, t0);
    tl.fromTo(shadow, { opacity: 0, scaleX: 0.5 }, { opacity: 1, scaleX: 1, duration: 2.2, ease: "power3.out" }, t0);
    tl.to(bk, { rotationY: 24, rotationX: 2, duration: 1.6, ease: "sine.inOut" }, t0 + 2.2);
    tl.to(bk, { rotationY: 6, rotationX: 0, duration: 1.4, ease: "power2.inOut" }, t0 + 3.8);
    tl.to(bk, { rotationY: 11, y: -10, duration: 3.5, ease: "sine.inOut", yoyo: true, repeat: 1 }, t0 + 5.4);
    tl.fromTo(sheen, { x: -500 }, { x: 600, duration: 1.6, ease: "sine.inOut" }, t0 + 3.6);
    sfx("book_impact", t0 + 1.0, 0.75); sfx("whoosh_soft", t0, 0.4); sfx("shimmer", t0 + 3.6, 0.35);
    const tx = box(f, 1000, 230, 820, 560, "");
    const k = text(tx, 0, 0, 820, "BUKU OLEH DR AZREN", "kicker", { fontSize: "24px" });
    const ttl = text(tx, 0, 50, 820, "", "h-lg", { fontSize: "84px", color: "var(--gold2)", lineHeight: "1.05" });
    const ws = words(ttl, "“Dr, Saya Boleh Sembuh Ke?”");
    const ln = box(tx, 0, 300, 320, 3, "rule");
    const a1 = text(tx, 0, 330, 820, "Ditulis oleh Dr Fakrul Azren", "", { fontSize: "36px", fontWeight: "600", color: "var(--ivory)" });
    const tT = T("dr saya boleh sembuh") - 0.1;
    fadeIn(k, tT - 0.4, 0.5, { x: 30 });
    tl.fromTo(ws, { opacity: 0, y: 40, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: E.out, stagger: 0.12 }, tT);
    drawLine(ln, tT + 0.9, 0.7);
    fadeIn(a1, tT + 1.2, 0.6, { x: 30 });
    sfx("pop", tT, 0.35);
    const chips = [["tentang bipolar", "Bipolar", "brain"], ["perjalanan pemulihan", "Perjalanan pemulihan pesakit", "life"], ["supaya lebih ramai", "Memahami apa yang mereka lalui", "eye"]];
    chips.forEach(([ph, l, ic], i) => {
      const t = T(ph) - 0.2;
      const c = box(tx, 0, 410 + i * 66, 820, 60, "", null, { display: "flex", alignItems: "center", gap: "14px" });
      c.innerHTML = `<div class="icon" style="width:44px;height:44px;color:var(--teal2)">${H.ICON[ic]}</div><div style="font-family:Inter;font-weight:600;font-size:30px;color:var(--ivory)">${l}</div>`;
      slideIn(c, t, 30, 0, 0.5);
      sfx("click", t, 0.4);
    });
  };

  // ======================= S27 — screening, comments, brand end card =======================
  S.s27 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 210, 80, 800, 900, "glow", null, { background: "radial-gradient(circle, rgba(227,201,143,.45), rgba(227,201,143,0) 65%)" });
    dust(b, 30, 2701, sc.start, sc.end, { color: "rgba(227,201,143,.95)", op: 0.6, rise: 80, max: 4 });
    const stage = box(f, 0, 0, 1920, 1080, "book-stage");
    box(stage, 320, 820, 560, 70, "book-shadow");
    const bk = box(stage, 360, 150, 470, 668, "book");
    const front = box(bk, 0, 0, 470, 668, "face front", null, { backgroundImage: "url(assets/book/front.jpg)", transform: "translateZ(25px)" });
    box(front, 0, 0, 470, 668, "shade");
    box(bk, 0, 0, 50, 668, "face spine", null, { backgroundImage: "url(assets/book/spine.jpg)", left: "-25px", transform: "rotateY(-90deg)" });
    box(bk, 0, 0, 46, 660, "face pages", null, { left: "447px", top: "4px", transform: "rotateY(90deg)" });
    tl.set(bk, { rotationY: 6, y: 0 }, sc.start);
    tl.to(bk, { rotationY: 13, duration: 7, ease: "sine.inOut" }, sc.start + 0.8);
    // warning signs
    const tW = T("tandatanda yang membimbangkan");
    const wk = text(f, 1000, 150, 820, "TANDA-TANDA YANG MEMBIMBANGKAN", "kicker", { fontSize: "22px", color: "var(--teal2)" });
    fadeIn(wk, tW - 0.3, 0.5, { x: 30 });
    const s1 = chip(f, 1000, 200, "bolt", "Tak tidur berhari-hari, tapi terlalu bertenaga", { cls: "glass", ic: "var(--gold2)", is: 44, w: 820, style: { fontSize: "27px", padding: "14px 22px" } });
    const s2 = chip(f, 1000, 300, "moon", "Murung yang berpanjangan", { cls: "glass", ic: "var(--teal2)", is: 44, w: 820, style: { fontSize: "27px", padding: "14px 22px" } });
    slideIn(s1.c, T("tak tidur berharihari") - 0.2, 40, 0, 0.5);
    slideIn(s2.c, T("murung yang berpanjangan") - 0.2, 40, 0, 0.5);
    sfx("click", T("tak tidur berharihari") - 0.2, 0.4); sfx("click", T("murung yang berpanjangan") - 0.2, 0.4);
    // screening & consultation card
    const tS = T("saringan dan konsultasi");
    const card = box(f, 1000, 420, 820, 330, "card", null, { borderRadius: "18px" });
    card.innerHTML = `<div style="padding:36px 46px">
      <div style="font-family:'Playfair Display';font-weight:700;font-size:54px;line-height:1.1;color:var(--navy)">Saringan & konsultasi</div>
      <div style="margin-top:10px;font-family:Inter;font-weight:600;font-size:32px;color:var(--ink)">bersama Dr Azren</div>
      <div style="margin-top:30px;display:flex;align-items:center;gap:16px"><div class="icon" style="width:52px;height:52px;color:var(--burg)">${H.ICON.pin}</div><div style="font-family:Inter;font-weight:700;font-size:34px;color:var(--navy)">Klinik di Nilai</div></div></div>`;
    slideIn(card, tS - 0.3, 80, 0, 0.7);
    sfx("card", tS - 0.3, 0.5);
    const st = icon(f, "stetho", 1700, 450, 90, "var(--teal)");
    tl.fromTo(st, { opacity: 0, rotation: -30 }, { opacity: 1, rotation: 0, duration: 0.6, ease: E.back }, T("di nilai") - 0.3);
    drawSVG(st.querySelectorAll("path,circle"), T("di nilai") - 0.3, 0.7);
    sfx("ui", T("di nilai") - 0.3, 0.45);
    // ask in the comments
    const tA = T("ada soalan");
    tl.to([card, st, s1.c, s2.c, wk], { y: -40, opacity: 0.25, duration: 0.6 }, tA - 0.5);
    const cm = box(f, 1040, 560, 760, 150, "card glass", null, { borderRadius: "18px", display: "flex", alignItems: "center", gap: "26px", padding: "0 36px" });
    cm.innerHTML = `<div class="icon" style="width:84px;height:84px;color:var(--gold2)">${H.ICON.comment}</div><div style="font-family:Inter;font-weight:700;font-size:38px;color:var(--ivory)">Tanya di ruangan komen</div>`;
    slideIn(cm, tA - 0.2, 0, 60, 0.6);
    sfx("pop", tA, 0.5);
    // brand end card
    const tE = T("take care") + 0.9;
    const end = box(f, 0, 0, 1920, 1080, "tex-navy", null, { opacity: 0 });
    tl.to(end, { opacity: 1, duration: 1.0, ease: "sine.inOut" }, tE);
    tl.to([card, st, s1.c, s2.c, wk, cm], { opacity: 0, duration: 0.3 }, tE + 1.0);
    const e1 = text(end, 0, 400, 1920, "", "h-lg", { textAlign: "center", color: "var(--ivory)", letterSpacing: ".14em", fontSize: "104px" });
    const el = letters(e1, "DR AZREN");
    const e2 = text(end, 0, 560, 1920, "SPREAD POSITIVITY", "kicker", { textAlign: "center", fontSize: "38px", letterSpacing: ".5em" });
    const sep = box(end, 760, 535, 400, 2, "rule");
    revealLetters(el, tE + 0.6, { stagger: 0.07 });
    drawLine(sep, tE + 1.3, 0.8);
    fadeIn(e2, tE + 1.6, 0.9, { y: 20 });
    const sw = box(end, -600, 360, 500, 300, "", null, { background: "linear-gradient(100deg, rgba(227,201,143,0), rgba(227,201,143,.28), rgba(227,201,143,0))", mixBlendMode: "screen" });
    tl.fromTo(sw, { x: 0 }, { x: 2900, duration: 1.8, ease: "sine.inOut" }, tE + 2.3);
    dust(end, 30, 2751, tE, sc.end, { color: "rgba(227,201,143,.95)", op: 0.7, rise: 90, max: 4 });
    sfx("book_impact", tE + 0.6, 0.55); sfx("shimmer", tE + 2.2, 0.45);
  };
})();
