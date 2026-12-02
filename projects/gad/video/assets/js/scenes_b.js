/* GAD scenes 09–16: Freud 1895, theory caveat, Miltown 1955, benzodiazepines, dependence, DSM-III 1980, 1 → 6 months, the myth */
(function () {
  const H = HF;
  const { tl, S, at, mk, box, img, letters, words, icon, paperCard, fadeIn, popIn, fadeOut, slideIn, revealLetters, drawLine, drawSVG, cam, dust, lowerThird, sfx, E } = H;
  const { plate, grade, shade, text, chip, ringPulse, burst, ornament, medallion, holdLast, counter, ecg } = H;

  // ======================= S09 — Vienna 1895: Freud separates "anxiety neurosis" =======================
  S.s09 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    plate(b, "assets/img/g06_vienna.jpg", sc.start, sc.end, { scale: 1.12, x: -40 }, { scale: 1.02, x: 20 });
    grade(b, "sepia");
    grade(b, "dim");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const tY = T("1895");
    const yr = text(f, 110, 130, 600, "1871", "h-lg", { color: "var(--gold2)" });
    fadeIn(yr, tY - 1.1, 0.3);
    counter(yr, 1871, 1895, tY - 1.0, 0.9, (x) => String(Math.round(x)));
    const ct = text(f, 116, 240, 600, "VIENNA, AUSTRIA", "kicker", { fontSize: "24px" });
    fadeIn(ct, tY + 0.2, 0.5);
    sfx("boom", tY, 0.55); sfx("whoosh_long", sc.start, 0.45);
    lowerThird(f, "SIGMUND FREUD", "Pakar neurologi Austria · 1856–1939", T("sigmund freud") - 0.2, 3.4);
    // split diagram
    const tA = T("anxiety neurosis");
    const n1 = box(f, 1040, 150, 720, 96, "card navy", `<div style="padding:22px;text-align:center;font-family:'Playfair Display';font-weight:700;font-size:40px;color:rgba(245,238,223,.85)">neurasthenia</div>`, { borderRadius: "14px" });
    slideIn(n1, tA - 0.5, 40, 0, 0.5);
    const ar = mk("div", "abs", f, `<svg width="720" height="110" viewBox="0 0 720 110"><path class="a" d="M360 0 V80" stroke="#e3c98f" stroke-width="5" stroke-linecap="round"/><path class="a" d="M340 62 L360 86 L380 62" fill="none" stroke="#e3c98f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`, { left: "1040px", top: "250px" });
    const tD = T("dipisahkan daripada");
    drawSVG(ar.querySelectorAll(".a"), tD - 0.2, 0.5, 0.3);
    const n2 = box(f, 1040, 350, 720, 120, "card", null, { borderRadius: "14px", border: "4px solid var(--gold)" });
    n2.innerHTML = `<div style="padding:18px;text-align:center"><div style="font-family:'Playfair Display';font-weight:800;font-size:46px;color:var(--navy)">anxiety neurosis</div><div style="font-family:Inter;font-weight:600;font-size:24px;color:var(--gold3)">neurosis kebimbangan</div></div>`;
    popIn(n2, tD + 0.3, 0.5, 0.7);
    sfx("split", tD - 0.2, 0.5); sfx("stamp", tD + 0.4, 0.4);
    const items = [["menunggu sesuatu yang", "clock", "Menunggu sesuatu yang buruk"], ["serangan cemas", "bolt", "Serangan cemas"], ["berdebar dan berpeluh", "heart", "Berdebar & berpeluh"]];
    items.forEach(([ph, ic, l], i) => {
      const t = T(ph) - 0.2;
      const c = chip(f, 1040, 500 + i * 92, ic, l, { cls: "glass", ic: "var(--gold2)", is: 44, w: 720, style: { fontSize: "28px", padding: "12px 22px" } });
      slideIn(c.c, t, 40, 0, 0.45);
      sfx("click", t, 0.4);
    });
  };

  // ======================= S10 — the theories faded, the description stayed =======================
  S.s10 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    function col(x, title, sub, ic, col_) {
      const c = box(f, x, 220, 680, 420, "card navy", null, { borderRadius: "18px", textAlign: "center" });
      c.innerHTML = `<div class="icon mk" style="width:130px;height:130px;margin:46px auto 20px;color:${col_}">${H.ICON[ic]}</div><div style="font-family:'Playfair Display';font-weight:700;font-size:48px;color:var(--ivory)">${title}</div><div style="font-family:Inter;font-weight:500;font-size:26px;color:${col_};margin-top:10px">${sub}</div>`;
      return c;
    }
    const tX = T("tak diterima");
    const c1 = col(240, "Teori punca", "banyak dah tak diterima", "cross", "#e07a80");
    slideIn(c1, tX - 0.6, -40, 0, 0.5);
    drawSVG(c1.querySelectorAll(".mk path"), tX - 0.2, 0.5, 0.15);
    tl.to(c1, { opacity: 0.55, duration: 0.6 }, tX + 1.2);
    sfx("swipe", tX - 0.2, 0.45);
    const tS = T("penerangan simptomnya");
    const c2 = col(1000, "Penerangan simptom", "masih sangat hampir hari ini", "tick", "#7fb3ae");
    slideIn(c2, tS - 0.3, 40, 0, 0.5);
    drawSVG(c2.querySelectorAll(".mk path"), tS + 0.1, 0.5);
    ringPulse(f, 1340, 330, T("sangat hampir"), 2, "rgba(127,179,174,.6)", 200, 0.4);
    sfx("chime", T("sangat hampir"), 0.4);
  };

  // ======================= S11 — 1955: Miltown =======================
  S.s11 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    const v = PLAN.videos.v5;
    plate(b, "assets/img/g07_pharmacy.jpg", sc.start, v.start + 0.6, { scale: 1.1 }, { scale: 1.0 });
    holdLast(b, v, "assets/vid/m5_pharmacy_last.jpg", sc.end, { scale: 1.08, x: 30 });
    box(b, 0, 0, 1920, 1080, "vignette warm");
    shade(f, "l", "52%");
    const tR = T("sekarang rawatan");
    const k = text(f, 110, 140, 800, "RAWATAN", "kicker", { fontSize: "28px" });
    fadeIn(k, tR - 0.2, 0.5, { x: -20 });
    const tY = T("1955");
    const yr = text(f, 110, 180, 600, "1955", "h-xl", { color: "var(--ivory)", fontSize: "150px", textShadow: "0 6px 26px rgba(0,0,0,.6)" });
    tl.fromTo(yr, { opacity: 0, scale: 1.4, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.5, ease: E.out }, tY - 0.3);
    sfx("boom", tY, 0.5);
    const tM = T("miltown");
    const lab = box(f, 110, 370, 640, 170, "card", null, { borderRadius: "14px", transform: "rotate(-3deg)", border: "4px solid var(--gold)" });
    lab.innerHTML = `<div style="padding:22px 30px"><div style="font-family:'Playfair Display';font-weight:800;font-size:72px;color:var(--navy);letter-spacing:.04em">MILTOWN</div><div style="font-family:Inter;font-weight:600;font-size:26px;color:var(--teal)">meprobamate · ubat penenang</div></div>`;
    tl.fromTo(lab, { opacity: 0, scale: 1.8, rotation: -12 }, { opacity: 1, scale: 1, rotation: -3, duration: 0.4, ease: "power4.in" }, tM - 0.3);
    sfx("stamp", tM, 0.55);
    // a cultural phenomenon: little pills scatter
    const tF = T("fenomena budaya");
    for (let i = 0; i < 10; i++) {
      const p = icon(f, "pill", 120 + (i % 5) * 120, 590 + Math.floor(i / 5) * 90, 64, i % 2 ? "var(--gold2)" : "var(--teal2)");
      tl.fromTo(p, { opacity: 0, scale: 0, rotation: -40 }, { opacity: 1, scale: 1, rotation: (i * 37) % 60 - 30, duration: 0.35, ease: E.back }, tF - 0.4 + i * 0.07);
    }
    sfx("pops", tF - 0.4, 0.4);
  };

  // ======================= S12 — benzodiazepines: Librium 1960, Valium 1963 =======================
  S.s12 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const tB = T("benzodiazepine");
    const h = text(f, 0, 130, 1920, "", "h-md", { textAlign: "center", color: "var(--navy)" });
    const hl = letters(h, "benzodiazepine");
    revealLetters(hl, tB - 0.3, { stagger: 0.035, y: 16, rx: 0 });
    sfx("type", tB - 0.3, 0.4);
    // timeline with three bottles
    const line = box(f, 260, 520, 1400, 4, "rule", null, { background: "var(--gold3)" });
    drawLine(line, tB, 0.9);
    function bottle(x, yr, name, sub, col, t) {
      const g = box(f, x - 150, 250, 300, 360, "");
      g.innerHTML = `<div style="position:absolute;left:95px;top:0;width:110px;height:36px;border-radius:8px;background:${col}"></div>
        <div style="position:absolute;left:60px;top:34px;width:180px;height:210px;border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.75),rgba(230,214,180,.9));border:3px solid ${col};box-shadow:0 14px 30px rgba(0,0,0,.25)"><div style="position:absolute;left:14px;right:14px;top:58px;padding:10px 0;background:#fff;border-radius:8px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:30px;color:var(--navy)">${name}</div></div>
        <div class="dt" style="position:absolute;left:138px;top:262px;width:24px;height:24px;border-radius:50%;background:${col};border:4px solid #f5eedf"></div>
        <div style="position:absolute;left:0;right:0;top:296px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:44px;color:var(--navy)">${yr}</div>
        <div style="position:absolute;left:0;right:0;top:348px;text-align:center;font-family:Inter;font-weight:700;font-size:20px;color:#5e451a">${sub}</div>`;
      tl.fromTo(g, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.55, ease: "bounce.out" }, t);
      sfx("pop", t + 0.2, 0.45);
      return g;
    }
    bottle(460, "1955", "Miltown", "meprobamate", "#9b7a3a", tB + 0.3);
    bottle(960, "1960", "Librium", "benzodiazepine", "#4f8a8b", T("librium") - 0.2);
    const vb = bottle(1460, "1963", "Valium", "benzodiazepine", "#7d2e3a", T("valium") - 0.2);
    const tP = T("paling banyak dipreskripsi");
    const badge = box(f, 1290, 180, 340, 70, "card", "<div style='padding:16px;text-align:center;font-family:Inter;font-weight:800;font-size:24px;letter-spacing:.06em;color:#f5eedf'>ANTARA PALING LARIS</div>", { borderRadius: "35px", background: "var(--burg)" });
    popIn(badge, tP - 0.2, 0.45, 0.5);
    tl.to(vb, { scale: 1.08, duration: 0.4, ease: E.back }, tP - 0.2);
    burst(f, 1460, 330, tP, "var(--burg2)", 12, 61);
    sfx("accent", tP - 0.1, 0.45);
  };

  // ======================= S13 — dependence; short-term use under supervision =======================
  S.s13 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tP = T("masalah besar");
    const w = icon(f, "warn", 890, 150, 140, "#e07a80");
    tl.fromTo(w, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.45, ease: E.back }, tP - 0.3);
    drawSVG(w.querySelectorAll("path"), tP - 0.3, 0.6);
    sfx("pulse_low", tP - 0.2, 0.45);
    const tK = T("kebergantungan");
    const card = box(f, 460, 330, 1000, 170, "card", null, { borderRadius: "18px", borderLeft: "10px solid var(--burg)", display: "flex", alignItems: "center", gap: "30px", padding: "0 40px" });
    card.innerHTML = `<div class="icon" style="width:96px;height:96px;flex:none;color:var(--burg)">${H.ICON.chain}</div><div><div style="font-family:'Playfair Display';font-weight:800;font-size:60px;color:var(--navy)">Kebergantungan</div><div style="font-family:Inter;font-weight:600;font-size:26px;color:var(--burg)">jika diambil untuk tempoh lama</div></div>`;
    slideIn(card, tK - 0.3, 0, 30, 0.55);
    sfx("thud", tK, 0.55);
    const tS = T("tempoh singkat");
    const k = text(f, 460, 550, 1000, "HARI INI", "kicker", { fontSize: "26px", color: "var(--teal2)" });
    fadeIn(k, tS - 0.6, 0.4);
    const c1 = chip(f, 460, 600, "clock", "Tempoh singkat sahaja", { cls: "glass", ic: "var(--teal2)", is: 50, style: { fontSize: "30px" } });
    const c2 = chip(f, 960, 600, "stetho", "Dengan pemantauan doktor", { cls: "glass", ic: "var(--teal2)", is: 50, style: { fontSize: "30px" } });
    slideIn(c1.c, tS - 0.3, -30, 0, 0.5); slideIn(c2.c, T("pemantauan doktor") - 0.3, 30, 0, 0.5);
    sfx("click", tS - 0.3, 0.4); sfx("click", T("pemantauan doktor") - 0.3, 0.4);
  };

  // ======================= S14 — 1980: DSM-III splits panic disorder and GAD =======================
  S.s14 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const tQ = T("habis tu");
    const q = text(f, 0, 360, 1920, "", "h-lg", { textAlign: "center", color: "var(--ivory)" });
    const qw = words(q, "Bila nama “GAD” muncul?");
    tl.fromTo(qw, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E.out, stagger: 0.1 }, tQ);
    sfx("whoosh_soft", tQ - 0.2, 0.45);
    const tY = T("1980");
    tl.to(q, { opacity: 0, y: -40, duration: 0.5 }, tY - 0.8);
    // the manual
    const man = box(f, 150, 170, 300, 400, "", null, { perspective: "1200px" });
    const cover = box(man, 0, 0, 300, 400, "card", null, { borderRadius: "8px 14px 14px 8px", background: "linear-gradient(150deg,#2a4672,#13233f)", border: "2px solid var(--gold)", borderLeft: "18px solid #0b1629" });
    cover.innerHTML = `<div style="position:absolute;left:20px;right:16px;top:60px;text-align:center;font-family:Inter;font-weight:800;font-size:54px;color:var(--ivory);white-space:nowrap">DSM-III</div><div style="position:absolute;left:20px;right:16px;top:150px;text-align:center;font-family:Inter;font-weight:600;font-size:18px;letter-spacing:.2em;color:var(--gold2)">MANUAL DIAGNOSIS</div><div style="position:absolute;left:20px;right:16px;bottom:36px;text-align:center;font-family:'Playfair Display';font-weight:700;font-size:44px;color:var(--gold2)">1980</div>`;
    tl.fromTo(man, { opacity: 0, rotationY: -40, x: -80 }, { opacity: 1, rotationY: 0, x: 0, duration: 0.8, ease: E.out }, tY - 0.5);
    sfx("book_open", tY - 0.4, 0.55); sfx("boom", tY, 0.4);
    // tree
    const tS = T("kepada dua");
    const root = box(f, 760, 170, 760, 96, "card navy", `<div style="padding:22px;text-align:center;font-family:'Playfair Display';font-weight:700;font-size:38px">Neurosis kebimbangan</div>`, { borderRadius: "14px" });
    slideIn(root, T("memecahkan") - 0.3, 0, 20, 0.5);
    const tr = mk("div", "abs", f, `<svg width="1200" height="130" viewBox="0 0 1200 130"><path class="l" d="M600 0 V50 H330 V120" fill="none" stroke="#e07a80" stroke-width="5" stroke-linecap="round"/><path class="r" d="M600 50 H870 V120" fill="none" stroke="#7fb3ae" stroke-width="5" stroke-linecap="round"/></svg>`, { left: "540px", top: "266px" });
    drawSVG(tr.querySelectorAll(".l,.r"), tS - 0.2, 0.8);
    sfx("split", tS - 0.2, 0.5);
    function leaf(x, kick, title, sub, ic, col, t) {
      const c = box(f, x, 400, 520, 280, "card", null, { borderRadius: "16px", borderTop: `8px solid ${col}` });
      c.innerHTML = `<div style="padding:24px 30px"><div style="display:flex;align-items:center;gap:16px"><div class="icon" style="width:50px;height:50px;color:${col}">${H.ICON[ic]}</div><div style="font-family:Inter;font-weight:700;letter-spacing:.2em;font-size:20px;color:${col}">${kick}</div></div><div style="font-family:'Playfair Display';font-weight:700;font-size:44px;line-height:1.1;color:var(--navy);margin-top:10px">${title}</div><div style="font-family:Inter;font-weight:600;font-size:24px;color:var(--ink);margin-top:10px">${sub}</div></div>`;
      slideIn(c, t, 0, 30, 0.55);
      sfx("card", t, 0.5);
      return c;
    }
    leaf(610, "PERTAMA", "Panic disorder", "serangan panik yang datang tiba-tiba", "bolt", "#a2464f", T("pertama panic disorder") - 0.2);
    const g = leaf(1150, "KEDUA", "Generalized anxiety disorder", "bimbang berterusan tentang banyak perkara", "cloud", "#4f8a8b", T("kedua generalized") - 0.2);
    sfx("chime", T("banyak perkara"), 0.35);
    void g;
  };

  // ======================= S15 — 1 month → 6 months (1987) =======================
  S.s15 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-navy");
    box(b, 0, 0, 1920, 1080, "vignette");
    const X = 520, W = 1200, unit = W / 6;
    const axis = box(f, X, 560, W, 2, "", null, { background: "rgba(245,238,223,.35)" });
    fadeIn(axis, sc.start + 0.3, 0.4);
    [0, 1, 3, 6].forEach((m) => {
      const lb = text(f, X + m * unit - 70, 574, 140, m + " bulan", "", { textAlign: "center", fontSize: "22px", fontWeight: "600", color: "rgba(245,238,223,.7)" });
      fadeIn(lb, sc.start + 0.4, 0.4);
    });
    function bar(y, yr, months, col, label, t) {
      const yl = text(f, 110, y + 2, 380, yr, "serif", { fontSize: "52px", fontWeight: "800", color: "var(--ivory)", textAlign: "right" });
      const ll = text(f, 110, y + 64, 380, label, "", { fontSize: "22px", fontWeight: "600", color: col, textAlign: "right" });
      const br = box(f, X, y + 8, months * unit, 76, "", null, { background: col, borderRadius: "0 10px 10px 0", transformOrigin: "left center" });
      fadeIn(yl, t - 0.2, 0.4, { x: -20 }); fadeIn(ll, t, 0.4);
      tl.fromTo(br, { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: E.out }, t);
      sfx("scale", t, 0.45);
      return br;
    }
    bar(230, "1980", 1, "rgba(245,238,223,.65)", "DSM-III", T("hanya sebulan") - 0.4);
    bar(390, "1987", 6, "var(--teal2)", "DSM-III-R", T("1987") - 0.1);
    const tC = T("ciri utamanya");
    const cc = box(f, 520, 660, 1200, 110, "card", null, { borderRadius: "16px", display: "flex", alignItems: "center", gap: "24px", padding: "0 34px", borderLeft: "8px solid var(--gold)" });
    cc.innerHTML = `<div style="font-family:Inter;font-weight:700;letter-spacing:.2em;font-size:22px;color:var(--gold3)">CIRI UTAMA</div><div style="font-family:'Playfair Display';font-weight:800;font-size:48px;color:var(--navy)">Risau yang berlebihan</div>`;
    slideIn(cc, T("risau yang berlebihan") - 0.3, 0, 30, 0.5);
    sfx("card", T("risau yang berlebihan") - 0.3, 0.5);
    void tC;
  };

  // ======================= S16 — myth: "just think positive" =======================
  S.s16 = (b, f, sc) => {
    const T = (p, n = 1) => at(p, n, sc.start - 0.5);
    box(b, 0, 0, 1920, 1080, "tex-paper");
    box(b, 0, 0, 1920, 1080, "vignette warm");
    const tS = T("salah faham");
    const k = text(f, 0, 140, 1920, "SALAH FAHAM YANG BIASA", "kicker", { textAlign: "center", fontSize: "32px", color: "var(--burg)" });
    fadeIn(k, tS - 0.3, 0.5, { y: -16 });
    sfx("accent", tS, 0.4);
    const tR = T("ramai orang fikir");
    const b1 = box(f, 280, 240, 760, 140, "card", `<div style="padding:32px 40px;font-family:Inter;font-weight:700;font-size:44px;color:var(--navy)">“Anxiety ni kuat risau je…”</div>`, { borderRadius: "28px", boxShadow: "0 14px 30px rgba(0,0,0,.22)" });
    slideIn(b1, tR - 0.2, -30, 20, 0.5);
    sfx("pop", tR, 0.45);
    const tP = T("fikir positif");
    const b2 = box(f, 900, 420, 740, 140, "card", `<div style="padding:32px 40px;font-family:Inter;font-weight:700;font-size:44px;color:var(--navy)">“Fikir positif la, hilanglah!”</div>`, { borderRadius: "28px", boxShadow: "0 14px 30px rgba(0,0,0,.22)" });
    slideIn(b2, tP - 0.4, 30, 20, 0.5);
    sfx("pop", tP - 0.2, 0.45);
    const tN = T("itu tak tepat");
    tl.to([b1, b2], { opacity: 0.14, duration: 0.4 }, tN - 0.3);
    const st = box(f, 0, 380, 1920, 220, "center");
    const stp = mk("div", "stamp", st, "MITOS", { position: "relative", fontSize: "150px", padding: "10px 60px", borderWidth: "10px" });
    tl.fromTo(stp, { opacity: 0, scale: 2.6, rotation: -14 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.32, ease: "power4.in" }, tN - 0.25);
    sfx("stamp", tN + 0.07, 0.8);
    const nb = text(f, 0, 650, 1920, "Itu tak tepat.", "h-md", { textAlign: "center", color: "var(--navy)" });
    fadeIn(nb, tN + 0.4, 0.5, { y: 20 });
  };
})();
