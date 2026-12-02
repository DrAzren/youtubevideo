/* GAD scenes 17–24: normal worry vs GAD, stigma, ~4/100, treatment, recovery, journey recap, book, screening + end card */
(function () {
  const H = HF;
  const { tl, S, at, mk, box, img, letters, words, icon, paperCard, fadeIn, popIn, fadeOut, slideIn, revealLetters, drawLine, drawSVG, cam, dust, lowerThird, sfx, E } = H;
  const { plate, grade, shade, text, chip, ringPulse, burst, ornament, holdLast, counter } = H;

  // ======================= S17 — everyone worries; GAD is different =======================
  S.s17 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    // left: ordinary worry passes
    const tN = T("itu normal");
    const L = box(f, 110, 160, 560, 470, "card navy", null, { borderRadius: "18px", textAlign: "center" });
    L.innerHTML = `<div style="font-family:Inter;font-weight:700;letter-spacing:.24em;font-size:22px;color:var(--teal2);margin-top:34px">RISAU BIASA</div><div class="icon cl" style="width:150px;height:150px;margin:30px auto 10px;color:var(--teal2)">${H.ICON.cloud}</div><div style="font-family:'Playfair Display';font-weight:700;font-size:40px;color:var(--ivory)">Datang, kemudian berlalu</div><div style="font-family:Inter;font-weight:600;font-size:26px;color:rgba(245,238,223,.75);margin-top:10px">Itu normal</div>`;
    slideIn(L, T("semua orang risau") - 0.2, -40, 0, 0.5);
    tl.to(L.querySelector(".cl"), { x: 30, opacity: 0.5, duration: 1.6, yoyo: true, repeat: 1, ease: "sine.inOut" }, tN);
    sfx("card", T("semua orang risau") - 0.2, 0.45);
    // right: GAD criteria
    const tG = T("dalam gad");
    const R = box(f, 740, 160, 1070, 470, "card", null, { borderRadius: "18px", borderTop: "8px solid #e07a80" });
    R.innerHTML = `<div style="padding:30px 40px"><div style="font-family:Inter;font-weight:700;letter-spacing:.24em;font-size:22px;color:var(--burg)">DALAM GAD</div></div>`;
    slideIn(R, tG - 0.3, 40, 0, 0.5);
    sfx("card", tG - 0.3, 0.5);
    const crit = [["berlebihan", "Berlebihan"], ["susah dikawal", "Susah dikawal"], ["hampir setiap hari", "Hampir setiap hari"], ["enam bulan", "Sekurang-kurangnya 6 bulan"]];
    crit.forEach(([ph, l], i) => {
      const t = T(ph) - 0.2;
      const row = box(R, 40, 100 + i * 82, 990, 70, "", null, { display: "flex", alignItems: "center", gap: "18px" });
      row.innerHTML = `<div class="icon tk" style="width:52px;height:52px;color:var(--burg)">${H.ICON.tick}</div><div style="font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--navy)">${l}</div>`;
      slideIn(row, t, 30, 0, 0.4);
      drawSVG(row.querySelectorAll(".tk path"), t + 0.1, 0.4);
      sfx("click", t + 0.1, 0.4);
    });
    // six body symptoms
    const tB = T("simptom badan");
    tl.to([L, R], { opacity: 0, y: -30, duration: 0.5 }, tB - 0.6);
    const k = text(f, 0, 150, 1920, "SIMPTOM BADAN", "kicker", { textAlign: "center", fontSize: "30px", color: "var(--gold2)" });
    fadeIn(k, tB - 0.2, 0.5, { y: -12 });
    const sy = [["gelisah", "restless", "Gelisah"], ["cepat letih", "battery", "Cepat letih"], ["susah fokus", "search", "Susah fokus"], ["mudah marah", "mask2", "Mudah marah"], ["otot tegang", "stiff", "Otot tegang"], ["susah tidur", "moon", "Susah tidur"]];
    sy.forEach(([ph, ic, l], i) => {
      const t = T(ph) - 0.2;
      const x = 260 + (i % 3) * 480, y = 230 + Math.floor(i / 3) * 280;
      const c = box(f, x, y, 420, 240, "card glass", null, { borderRadius: "18px", textAlign: "center" });
      c.innerHTML = `<div class="icon" style="width:100px;height:100px;margin:32px auto 14px;color:var(--gold2)">${H.ICON[ic]}</div><div style="font-family:Inter;font-weight:700;font-size:34px;color:var(--ivory)">${l}</div>`;
      popIn(c, t, 0.45, 0.6);
      sfx(i % 2 ? "pop" : "ui", t, 0.4);
    });
    const note = text(f, 260, 790, 1400, "Rujukan: kriteria DSM-5 (dewasa: sekurang-kurangnya 3 daripada 6 simptom)", "", { fontSize: "20px", fontWeight: "500", color: "rgba(245,238,223,.55)", letterSpacing: ".04em" });
    fadeIn(note, T("gelisah") + 0.4, 0.5);
  };

  // ======================= S18 — don't label it as weakness =======================
  S.s18 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    function tag(x, y, txt, ph) {
      const t = T(ph) - 0.4;
      const c = box(f, x, y, 700, 120, "card", `<div style="padding:28px 0;text-align:center;font-family:Inter;font-weight:800;font-size:44px;color:var(--navy)">${txt}</div>`, { borderRadius: "60px" });
      slideIn(c, t, 0, 30, 0.45);
      const xx = icon(f, "cross", x + 290, y - 10, 140, "var(--burg2)");
      tl.fromTo(xx, { opacity: 0 }, { opacity: 1, duration: 0.01 }, t + 0.5);
      drawSVG(xx.querySelectorAll("path"), t + 0.5, 0.35, 0.12);
      sfx("swipe", t + 0.5, 0.45);
      return c;
    }
    const a = tag(180, 200, "“Kau ni lemah semangat”", "lemah semangat");
    const c = tag(1040, 200, "“Kau ni terlalu fikir”", "terlalu fikir");
    const tK = T("keadaan perubatan");
    tl.to([a, c], { opacity: 0.35, duration: 0.4 }, tK - 0.4);
    const dg = box(f, 460, 450, 1000, 160, "card", null, { borderRadius: "18px", display: "flex", alignItems: "center", gap: "26px", padding: "0 40px", borderLeft: "10px solid var(--teal)" });
    dg.innerHTML = `<div class="icon" style="width:90px;height:90px;flex:none;color:var(--teal)">${H.ICON.stetho}</div><div><div style="font-family:'Playfair Display';font-weight:800;font-size:52px;color:var(--navy)">Keadaan perubatan</div><div class="sb" style="font-family:Inter;font-weight:700;font-size:30px;color:var(--teal);opacity:0">yang boleh dirawat</div></div>`;
    slideIn(dg, tK - 0.3, 0, 30, 0.5);
    fadeIn(dg.querySelector(".sb"), T("boleh dirawat") - 0.2, 0.5);
    sfx("card", tK - 0.3, 0.5); sfx("chime", T("boleh dirawat"), 0.4);
  };

  // ======================= S19 — today: about 4 in 100; more common in women =======================
  S.s19 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    dust(b, 24, 1901, sc.start, sc.end, { color: "rgba(227,201,143,.9)", op: 0.45, rise: 70, max: 4 });
    const tH = T("kajian antarabangsa");
    const gx = 220, gy = 150, cell = 62, dots = [];
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
      const d = box(f, gx + c * cell, gy + r * cell, 44, 44, "icon", H.ICON.person, { color: "rgba(245,238,223,.45)" });
      dots.push(d);
      tl.fromTo(d, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: E.out }, tH - 0.4 + (r + c) * 0.025);
    }
    sfx("pops", tH - 0.3, 0.35);
    const tE = T("empat dalam setiap");
    [23, 46, 61, 88].forEach((i, k) => {
      tl.to(dots[i], { color: "#e3c98f", scale: 1.35, duration: 0.35, ease: E.back }, tE + k * 0.25);
      sfx("pop", tE + k * 0.25, 0.4);
    });
    const big = text(f, 960, 230, 860, "± 4", "h-xl", { color: "var(--gold2)", fontSize: "190px" });
    const per = text(f, 966, 440, 860, "DALAM SETIAP 100 ORANG", "kicker", { fontSize: "32px" });
    const est = text(f, 966, 500, 860, "anggaran sepanjang hayat (kajian WHO, ±3.7%)", "", { fontSize: "24px", fontWeight: "500", color: "rgba(245,238,223,.7)" });
    tl.fromTo(big, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, ease: E.back }, tE - 0.1);
    fadeIn(per, tE + 0.4, 0.5, { y: 16 }); fadeIn(est, tE + 0.8, 0.5);
    const tW = T("lebih kerap pada wanita");
    const w = box(f, 966, 580, 860, 110, "card glass", null, { borderRadius: "16px", display: "flex", alignItems: "center", gap: "18px", padding: "0 28px" });
    w.innerHTML = `<div class="icon" style="width:62px;height:62px;color:#e07a80">${H.ICON.female}</div><div class="icon" style="width:62px;height:62px;color:#e07a80">${H.ICON.female}</div><div style="font-family:Inter;font-weight:600;font-size:24px;color:rgba(245,238,223,.6)">:</div><div class="icon" style="width:62px;height:62px;color:var(--teal2)">${H.ICON.person}</div><div style="font-family:Inter;font-weight:700;font-size:30px;color:var(--ivory);margin-left:10px">Lebih kerap pada wanita (±2×)</div>`;
    slideIn(w, tW - 0.3, 30, 0, 0.5);
    sfx("card", tW - 0.3, 0.45);
  };

  // ======================= S20 — treatment exists =======================
  S.s20 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    plate(b, "assets/img/g08_cbt.jpg", sc.start, sc.end, { scale: 1.12, x: 60 }, { scale: 1.02 });
    // breathing practice crossfades in for the lifestyle half
    const tL = T("teknik pernafasan");
    const br = box(b, 0, 0, 1920, 1080, "", null, { overflow: "hidden", opacity: 0 });
    const bi = box(br, 0, 0, 1920, 1080, "", null, { transformOrigin: "78% 24%" }); img(bi, "assets/img/g09_breathing.jpg", "cover");
    tl.to(br, { opacity: 1, duration: 1.0, ease: "sine.inOut" }, tL - 0.6);
    cam(bi, tL - 0.6, sc.end, { scale: 1.75 }, { scale: 1.62 });
    grade(b, "dim");
    shade(b, "l", "62%");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tR = T("rawatannya ada");
    const h = text(f, 110, 130, 760, "Rawatannya ada.", "h-md", { color: "var(--ivory)" });
    slideIn(h, tR - 0.2, -30, 0, 0.5);
    sfx("lowerthird", tR - 0.2, 0.45);
    const items = [["terapi kognitif", "talk", "CBT", "terapi kognitif tingkah laku"], ["ssri dan snri", "pill", "SSRI / SNRI", "mula & henti ikut nasihat doktor"], ["teknik pernafasan", "lungs", "Teknik pernafasan", ""], ["senaman", "move", "Senaman", ""], ["tidur yang cukup", "sleep", "Tidur yang cukup", ""], ["kurangkan kafein", "cup", "Kurangkan kafein", ""], ["sokongan keluarga", "family", "Sokongan keluarga", ""]];
    items.forEach(([ph, ic, l, s], i) => {
      const t = T(ph) - 0.25;
      const col = i < 2 ? "var(--teal2)" : "var(--gold2)";
      const x = i < 2 ? 110 : 110 + ((i - 2) % 2) * 390, y = i < 2 ? 220 + i * 104 : 440 + Math.floor((i - 2) / 2) * 100;
      const w = i < 2 ? 760 : 370;
      const c = box(f, x, y, w, i < 2 ? 92 : 84, "card glass", null, { borderRadius: "14px", display: "flex", alignItems: "center", gap: "16px", padding: "0 20px" });
      c.innerHTML = `<div class="icon" style="width:48px;height:48px;flex:none;color:${col}">${H.ICON[ic]}</div><div><div style="font-family:Inter;font-weight:700;font-size:${i < 2 ? 32 : 27}px;color:var(--ivory);line-height:1.1">${l}</div>${s ? `<div style="font-family:Inter;font-weight:500;font-size:20px;color:${col}">${s}</div>` : ""}</div>`;
      slideIn(c, t, -30, 0, 0.45);
      sfx(i % 2 ? "click" : "pop", t, 0.4);
    });
  };

  // ======================= S21 — calm again =======================
  S.s21 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v6;
    plate(b, "assets/img/g10_family.jpg", sc.start, v.start + 0.6, { scale: 1.0 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/m6_family_last.jpg", sc.end, { scale: 1.06 });
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "l", "52%");
    const k = text(f, 114, 150, 700, "DENGAN RAWATAN YANG BETUL", "kicker", { fontSize: "24px", textShadow: "0 2px 10px rgba(0,0,0,.9)" });
    fadeIn(k, T("rawatan yang betul") - 0.3, 0.6, { x: -20 });
    const items = [["kembali tenang", "life", "Kembali tenang"], ["berfungsi", "work", "Berfungsi"], ["menikmati hidup", "star", "Menikmati hidup"]];
    items.forEach(([ph, ic, l], i) => {
      const t = T(ph) - 0.2;
      const c = chip(f, 110, 230 + i * 130, ic, l, { cls: "glass", ic: "var(--gold2)", is: 58, style: { fontSize: "38px", padding: "18px 30px" } });
      slideIn(c.c, t, -50, 0, 0.55);
      sfx(i === 2 ? "chime" : "pop", t, 0.45);
    });
  };

  // ======================= S22 — the journey: Rome → Vienna → modern manual =======================
  S.s22 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const pts = [[330, 500, "assets/img/g03_rome.jpg", "Rom", "± 45 SM", "dari cicero"], [960, 370, "assets/img/g06_vienna.jpg", "Vienna", "1895", "ke freud"], [1590, 500, null, "DSM", "1980 → kini", "manual diagnosis moden"]];
    const path = mk("div", "abs", f, `<svg width="1920" height="1080" viewBox="0 0 1920 1080"><path class="p1" d="M330 500 C520 350 760 330 960 370" fill="none" stroke="#9b7a3a" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/><path class="p2" d="M960 370 C1160 330 1400 350 1590 500" fill="none" stroke="#9b7a3a" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/></svg>`, { left: "0", top: "0" });
    const p1 = path.querySelector(".p1"), p2 = path.querySelector(".p2");
    tl.set([p1, p2], { opacity: 0 }, sc.start);
    pts.forEach(([x, y, src, name, yr, ph], i) => {
      const t = T(ph) - 0.2;
      const fr = box(f, x - 130, y - 130, 260, 260, "dot", null, { overflow: "hidden", border: "6px solid var(--gold)", boxShadow: "0 16px 34px rgba(0,0,0,.4)", background: "linear-gradient(150deg,#2a4672,#13233f)" });
      if (src) img(fr, src, "cover");
      else fr.innerHTML = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Inter;font-weight:800;font-size:54px;color:var(--ivory)">DSM</div>`;
      const n = text(f, x - 200, y + 150, 400, name, "serif", { textAlign: "center", fontSize: "44px", fontWeight: "700", color: "var(--navy)" });
      const yy = text(f, x - 200, y + 210, 400, yr, "kicker", { textAlign: "center", fontSize: "24px", color: "var(--gold3)" });
      popIn(fr, t, 0.6, 0.5); fadeIn(n, t + 0.2, 0.5, { y: 10 }); fadeIn(yy, t + 0.35, 0.5);
      sfx(i === 0 ? "page" : "whoosh_soft", t, 0.45);
      if (i > 0) tl.fromTo(i === 1 ? p1 : p2, { opacity: 0 }, { opacity: 1, duration: 0.6 }, t - 0.6);
    });
    const tJ = T("dua ribu tahun");
    const k = text(f, 0, 130, 1920, "", "h-md", { textAlign: "center", color: "var(--navy)" });
    const kw = words(k, "2,000+ tahun untuk memahami kebimbangan");
    tl.fromTo(kw, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E.out, stagger: 0.08 }, tJ - 0.5);
    sfx("accent", tJ, 0.4);
  };

  // ======================= S23 — the book =======================
  S.s23 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    const gl = box(b, 210, 80, 800, 900, "glow", null, { background: "radial-gradient(circle, rgba(227,201,143,.55), rgba(227,201,143,0) 65%)", opacity: 0 });
    tl.to(gl, { opacity: 1, duration: 1.6, ease: "sine.inOut" }, sc.start + 0.2);
    dust(b, 34, 2331, sc.start, sc.end + 20, { color: "rgba(227,201,143,.95)", op: 0.6, rise: 80, max: 4 });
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
    const chips = [["tentang anxiety", "Anxiety", "brain"], ["perjalanan pemulihan", "Perjalanan pemulihan pesakit", "life"], ["supaya lebih ramai", "Memahami apa yang mereka lalui", "eye"]];
    chips.forEach(([ph, l, ic], i) => {
      const t = T(ph) - 0.2;
      const c = box(tx, 0, 410 + i * 66, 820, 60, "", null, { display: "flex", alignItems: "center", gap: "14px" });
      c.innerHTML = `<div class="icon" style="width:44px;height:44px;color:var(--teal2)">${H.ICON[ic]}</div><div style="font-family:Inter;font-weight:600;font-size:30px;color:var(--ivory)">${l}</div>`;
      slideIn(c, t, 30, 0, 0.5);
      sfx("click", t, 0.4);
    });
  };

  // ======================= S24 — screening, comments, brand end card =======================
  S.s24 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 210, 80, 800, 900, "glow", null, { background: "radial-gradient(circle, rgba(227,201,143,.45), rgba(227,201,143,0) 65%)" });
    dust(b, 30, 2401, sc.start, sc.end, { color: "rgba(227,201,143,.95)", op: 0.6, rise: 80, max: 4 });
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
    const tW = T("risau yang berlebihan hampir");
    const wk = text(f, 1000, 150, 820, "TANDA-TANDA UNTUK DIPERHATIKAN", "kicker", { fontSize: "22px", color: "var(--teal2)" });
    fadeIn(wk, tW - 0.3, 0.5, { x: 30 });
    const s1 = chip(f, 1000, 200, "cloud", "Risau berlebihan hampir setiap hari", { cls: "glass", ic: "var(--gold2)", is: 44, w: 820, style: { fontSize: "27px", padding: "14px 22px" } });
    const s2 = chip(f, 1000, 300, "moon", "Mengganggu tidur, kerja atau hubungan", { cls: "glass", ic: "var(--teal2)", is: 44, w: 820, style: { fontSize: "27px", padding: "14px 22px" } });
    slideIn(s1.c, T("risau yang berlebihan hampir") - 0.1, 40, 0, 0.5);
    slideIn(s2.c, T("mengganggu tidur") - 0.2, 40, 0, 0.5);
    sfx("click", T("risau yang berlebihan hampir") - 0.1, 0.4); sfx("click", T("mengganggu tidur") - 0.2, 0.4);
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
    dust(end, 30, 2451, tE, sc.end, { color: "rgba(227,201,143,.95)", op: 0.7, rise: 90, max: 4 });
    sfx("book_impact", tE + 0.6, 0.55); sfx("shimmer", tE + 2.2, 0.45);
  };
})();
