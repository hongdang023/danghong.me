    /* ---------- pivots & initial state ---------- */
    O("#hero-armL", -140, 30); O("#hero-armR", 140, 30); O("#hero-legL", -70, 105); O("#hero-legR", 70, 105); O("#hero-ant", 0, -118);
    O("#choat-r", 0, 150); O("#coc-wingL", -110, -150); O("#coc-wingR", 110, -150); O("#bop", 0, 0); O("#next", 420, 850); O("#art", 700, 700);
    S("#hero", { opacity: 0, scale: 0.2 }, 0);
    st("choat", "eo", "ms", 0); st("coc", "eo", "mf", 0); st("hero", "eo", "ms", 0);
    S("#bop", { scale: 0, opacity: 0 }, 0);
    S("#m-k", { opacity: 0 }, 0); S("#m-k-fill", { attr: { width: 6 } }, 0);
    ["#n1", "#n2", "#n3"].forEach(n => { O(n, 0, 0); S(n, { x: 540, y: 880, opacity: 0 }, 0); });
    const beak = (t0, t1) => { for (let t = t0, i = 0; t < t1 - 0.1; t += 0.17, i++) S("#coc-beak", { y: i % 2 ? 0 : 9 }, t); S("#coc-beak", { y: 0 }, t1); };
    const cam = (s, t, d = 0.4, ease = "power2.out") => tl.to("#art", { scale: s, duration: d, ease }, t);

    /* ---------- a1: hook. Alert is on frame 0 while the student sleeps; then the body changes (silent morph) ---------- */
    S("#tron-zzz", { opacity: 1 }, 0);
    tl.to("#tron-zzz text", { y: -30, opacity: 0.25, duration: 0.5, stagger: 0.1, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0);
    S("#p-alert", { opacity: 1, y: 0 }, 0); shake("#p-alert", 0.02, 12, 5);
    pout("alert", at("a1", 1) + 0.15);
    S("#tron-zzz", { opacity: 0 }, at("a1", 1) - 0.4);
    const morph = at("a1", 1) + 0.55;
    st("tron", "eb", "mo", morph - 0.35); tl.to("#tron", { scale: 0.72, duration: 0.14, yoyo: true, repeat: 1 }, morph - 0.35);
    tl.to("#tron", { opacity: 0, scale: 0.15, duration: 0.2, ease: "power2.in" }, morph);
    tl.to("#hero", { opacity: 1, scale: 1, duration: 0.55, ease: "elastic.out(1,0.45)" }, morph + 0.05);
    st("hero", "eb", "mo", morph); st("hero", "eo", "mf", morph + 1.0);
    S("#hero-you", { opacity: 1 }, morph + 0.35); S("#hero-you", { opacity: 0 }, morph + 2.8);

    /* ---------- a2: mission ---------- */
    pin("quest", T.a2 - 0.05);
    fade("#m-k", T.a2 + 0.15); meter("k", 10, T.a2 + 0.3, 0.5);
    pout("quest", at("a2", 1) + 0.9);

    /* ---------- a3: the body brags ---------- */
    talk("hero", T.a3, at("a3", 1), "mg", "ms");
    tl.to("#hero-armL", { rotation: -38, duration: 0.35, ease: "back.out(2)" }, T.a3 + 0.2);
    tl.to("#hero-armR", { rotation: 38, duration: 0.35, ease: "back.out(2)" }, T.a3 + 0.2);
    tl.to("#hero", { scale: 1.1, duration: 0.4, ease: "back.out(2)" }, T.a3 + 0.4);
    meter("k", 38, T.a3 + 0.4, 0.8);
    st("hero", "eo", "ms", at("a3", 1) + 0.05);
    tl.to("#hero-armL, #hero-armR", { rotation: 0, duration: 0.3 }, at("a3", 1));
    tl.to("#hero", { scale: 1.0, duration: 0.3 }, at("a3", 1) + 0.1);

    /* ---------- a4-a5: Choắt asks for a side tunnel, is refused ---------- */
    move("choat", 860, 840, T.a4 - 0.9, 0.8);
    tl.to("#choat-r", { rotation: 4, duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut" }, T.a4 - 0.9);
    talk("choat", T.a4, at("a4", 1), "mo", "ms");
    talk("hero", T.a5, at("a5", 1), "mg", "ms");
    tl.to("#hero-armR", { rotation: 55, duration: 0.25, ease: "back.out(2)" }, T.a5 + 0.2);
    st("choat", "ec", "md", T.a5 + 0.6);
    meter("k", 72, T.a5, 0.8);
    tl.to("#hero-armR", { rotation: 0, duration: 0.3 }, at("a5", 1) + 0.1);

    /* ---------- a6: 100% ---------- */
    meter("k", 100, T.a6, 0.7, "#ff3b3b");
    tl.to("#hero-aura", { opacity: 1, duration: 0.5 }, T.a6);
    st("hero", "eb", "mo", T.a6 + 0.2);
    shake("#m-k", T.a6 + 0.6, 5, 5);

    /* ---------- a7: Mèn sings to tease Chị Cốc ---------- */
    st("hero", "eo", "mg", T.a7); talk("hero", T.a7, at("a7", 1), "mg", "ms");
    tl.to("#hero-armL", { rotation: -32, duration: 0.24, yoyo: true, repeat: 7, ease: "sine.inOut" }, T.a7);
    tl.to("#hero-armR", { rotation: 32, duration: 0.24, yoyo: true, repeat: 7, ease: "sine.inOut" }, T.a7 + 0.12);
    tl.to("#hero", { rotation: 5, duration: 0.3, yoyo: true, repeat: 7, ease: "sine.inOut" }, T.a7);
    ["#n1", "#n2", "#n3"].forEach((n, i) => tl.fromTo(n, { y: 880, x: 540 + (i - 1) * 20, opacity: 1 }, { y: 520 - i * 40, x: 540 + (i - 1) * 200, opacity: 0, duration: 1.0, repeat: 3, ease: "none", immediateRender: false }, T.a7 + 0.1 + i * 0.33));
    move("coc", 170, 330, T.a7 + 0.6, 0.9, "power2.out"); tl.to("#coc", { scale: 0.45, duration: 0.9 }, T.a7 + 0.6);
    tl.to("#coc-wingL", { rotation: -18, duration: 0.18, yoyo: true, repeat: 7 }, T.a7 + 0.6); tl.to("#coc-wingR", { rotation: 18, duration: 0.18, yoyo: true, repeat: 7 }, T.a7 + 0.6);
    tl.to("#hero", { rotation: 0, duration: 0.2 }, at("a7", 1) + 0.05);

    /* ---------- a8: Chị Cốc explodes with rage (camera pushes in) ---------- */
    tl.to("#hero-armL, #hero-armR", { rotation: 0, duration: 0.2 }, T.a8 - 0.1);
    tl.to("#coc", { x: 540, y: 430, scale: 1.3, duration: 0.45, ease: "power3.out" }, T.a8 - 0.35);
    S("#coc-vein", { opacity: 1 }, T.a8 - 0.2); st("coc", "eo", "mf", T.a8 - 0.2);
    beak(T.a8, at("a8", 1)); cam(1.12, T.a8 - 0.2, 0.5);
    tl.to("#rage", { opacity: 0.35, duration: 0.12, yoyo: true, repeat: 5 }, T.a8);
    shake("#art", T.a8, 10, 13);
    st("hero", "eb", "mo", T.a8);

    /* ---------- a9: Mèn laughs and dives into his deep hole ---------- */
    cam(1.0, T.a9 + 0.1, 0.5);
    st("hero", "eo", "mg", T.a9); talk("hero", T.a9, at("a9", 0.7), "mg", "ms");
    tl.to("#hero-aura", { opacity: 0, duration: 0.3 }, at("a9", 0.55));
    const dive = at("a9", 0.6);
    tl.to("#hero", { x: 170, y: 1000, scale: 0.3, duration: 0.8, ease: "power2.in" }, dive);
    S("#hero", { opacity: 0 }, dive + 0.8);
    move("coc", 300, 440, T.a9 + 0.2, 0.8, "power1.inOut"); tl.to("#coc", { scale: 1.05, duration: 0.8 }, T.a9 + 0.2);

    /* ---------- a10: she turns on the shallow hole; slow menacing glide, heartbeat ---------- */
    tl.to("#dim", { opacity: 0.28, duration: 0.8 }, T.a10);
    beak(T.a10, at("a10", 1)); st("coc", "eo", "mf", T.a10);
    tl.to("#coc", { x: 860, y: 430, scale: 1.15, duration: D.a10 + 0.55, ease: "power1.inOut" }, T.a10 - 0.1);
    cam(1.22, T.a10 - 0.1, D.a10 + 0.6, "power1.in");
    tl.to("#choat", { x: "+=7", duration: 0.06, yoyo: true, repeat: 17, ease: "none" }, T.a10);
    st("choat", "eb", "mo", T.a10 + 0.3);
    tl.to("#rage", { opacity: 0.18, duration: 0.5 }, T.a10 + 0.2);

    /* ---------- a11: THE PECK. Flash, punch-in, screen shake, Choắt cries out ---------- */
    tl.to("#coc", { x: 860, y: 590, scale: 1.1, duration: 0.28, ease: "power4.in" }, T.a11 - 0.28);
    tl.to("#flash", { opacity: 0.95, duration: 0.05 }, T.a11); tl.to("#flash", { opacity: 0, duration: 0.4 }, T.a11 + 0.05);
    tl.to("#rage", { opacity: 0.5, duration: 0.06 }, T.a11); tl.to("#rage", { opacity: 0, duration: 0.6 }, T.a11 + 0.1);
    S("#bop", { scale: 0, opacity: 1 }, T.a11); tl.to("#bop", { scale: 1.2, duration: 0.3, ease: "back.out(3)" }, T.a11); tl.to("#bop", { opacity: 0, scale: 1.5, duration: 0.4 }, T.a11 + 0.8);
    cam(1.34, T.a11, 0.08, "power2.out"); cam(1.0, T.a11 + 0.2, 0.7);
    shake("#art", T.a11 + 0.1, 16, 15);
    st("choat", "ex", "mo", T.a11); talk("choat", T.a11, at("a11", 1), "mo", "mo");
    move("choat", 620, 840, T.a11 + 0.05, 0.3);
    tl.to("#choat-r", { rotation: 90, duration: 0.6, ease: "bounce.out" }, T.a11 + 0.05);
    tl.to("#dim", { opacity: 0.45, duration: 0.9 }, T.a11 + 0.4);
    move("coc", 860, -650, T.a11 + 1.0, 0.7, "power2.in");
    fade("#m-k", T.a11 + 0.6, 0, 0.4);

    /* ---------- a12: Mèn comes out of the hole, regretful ---------- */
    S("#hero", { x: 170, y: 990, scale: 0.55, opacity: 1 }, T.a12 - 0.3);
    st("hero", "eo", "md", T.a12 - 0.3);
    tl.to("#hero", { x: 450, y: 860, scale: 1, duration: 1.4, ease: "power2.inOut" }, T.a12 - 0.2);
    S("#hero-tears", { opacity: 1 }, T.a12 + 0.2);
    tl.fromTo("#hero-tears", { y: 0 }, { y: 50, duration: 0.7, repeat: 8, ease: "power1.in", immediateRender: false }, T.a12 + 0.2);
    talk("hero", T.a12, at("a12", 1), "mo", "md");

    /* ---------- a13: lesson ---------- */
    pin("lesson", T.a13 - 0.05);
    fade("#p-lesson-l1", wt("a13", "kiêu"), 1, 0.2); fade("#p-lesson-l2", wt("a13", "hại"), 1, 0.2); fade("#p-lesson-l3", wt("a13", "rồi"), 1, 0.2);
    pout("lesson", at("a13", 1) + 0.05);
    S("#hero-tears", { opacity: 0 }, at("a13", 1) + 0.3);

    /* ---------- a14-a17: quick quiz about the message (each option appears as it is read) ---------- */
    tl.to("#dim", { opacity: 0.65, duration: 0.4 }, T.a14 - 0.2);
    fade("#quiz", T.a14 - 0.02, 1, 0.3);
    fade("#q-A", T.a15 - 0.05, 1, 0.2); fade("#q-B", T.a16 - 0.05, 1, 0.2); fade("#q-C", T.a17 - 0.05, 1, 0.2);
    fade("#quiz", at("a17", 1) + 0.45, 0, 0.3);

    /* ---------- a18: answer in the pinned comment, next character ---------- */
    S("#next", { opacity: 0, scale: 0.2 }, 0);
    tl.to("#hero, #choat", { opacity: 0, duration: 0.3 }, T.a18 - 0.1); tl.to("#dim", { opacity: 0.8, duration: 0.4 }, T.a18 - 0.1);
    tl.to("#next", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, wt("a18", "Tập"));
    tl.to("#follow", { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(3)" }, at("a18", 1) - 1.3);
    tl.to("#follow", { scale: 1.08, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, at("a18", 1) - 0.8);
