    /* ---------- pivots & initial state ---------- */
    O("#hero-armL", -140, 30); O("#hero-armR", 140, 30); O("#hero-legL", -70, 105); O("#hero-legR", 70, 105); O("#hero-ant", 0, -118);
    O("#choat-r", 0, 150); O("#coc-wingL", -110, -150); O("#coc-wingR", 110, -150); O("#bop", 0, 0); O("#next", 420, 850);
    S("#hero", { opacity: 0, scale: 0.2 }, 0);
    st("choat", "eo", "ms", 0); st("coc", "eo", "mf", 0); st("hero", "eo", "ms", 0);
    S("#bop", { scale: 0, opacity: 0 }, 0);
    S("#m-k", { opacity: 0 }, 0); S("#m-k-fill", { attr: { width: 6 } }, 0);

    /* ---------- hook: alert on frame 0, Bé Tròn asleep ---------- */
    S("#tron-zzz", { opacity: 1 }, 0);
    tl.to("#tron-zzz text", { y: -30, opacity: 0.25, duration: 0.5, stagger: 0.1, yoyo: true, repeat: 5, ease: "sine.inOut" }, 0);
    S("#p-alert", { opacity: 1, y: 0 }, 0); shake("#p-alert", 0.02, 12, 5);
    pout("alert", at("a1", 1) + 0.15);
    S("#tron-zzz", { opacity: 0 }, T.a2 - 0.2);

    /* ---------- a2: "Hả?! Mình là con dế?!" -> morph into Mèn ---------- */
    st("tron", "eb", "ms", T.a2); talk("tron", T.a2, at("a2", 1), "mo", "ms");
    tl.to("#tron", { scale: 0.7, duration: 0.14, yoyo: true, repeat: 1 }, T.a2);
    const morph = T.a2 + 1.0;
    tl.to("#tron", { opacity: 0, scale: 0.15, duration: 0.2, ease: "power2.in" }, morph);
    tl.to("#hero", { opacity: 1, scale: 1, duration: 0.55, ease: "elastic.out(1,0.45)" }, morph + 0.05);
    st("hero", "eb", "mo", morph);
    st("hero", "eo", "mf", at("a2", 1) + 0.5);

    /* ---------- a3: mission ---------- */
    pin("quest", T.a3 - 0.05);
    fade("#m-k", T.a3 + 0.15); meter("k", 12, T.a3 + 0.3, 0.5);
    pout("quest", at("a3", 1) + 0.35);

    /* ---------- a4: the body brags on its own ---------- */
    talk("hero", T.a4, at("a4", 1), "mg", "ms");
    tl.to("#hero-armL", { rotation: -38, duration: 0.35, ease: "back.out(2)" }, T.a4 + 0.2);
    tl.to("#hero-armR", { rotation: 38, duration: 0.35, ease: "back.out(2)" }, T.a4 + 0.2);
    tl.to("#hero", { scale: 1.1, duration: 0.4, ease: "back.out(2)" }, T.a4 + 0.4);
    meter("k", 38, T.a4 + 0.4, 0.8);
    st("hero", "eo", "ms", at("a4", 1) + 0.05);
    tl.to("#hero-armL, #hero-armR", { rotation: 0, duration: 0.3 }, at("a4", 1));

    /* ---------- a5: Choắt asks for a side tunnel ---------- */
    move("choat", 860, 840, T.a5 - 0.9, 0.8);
    tl.to("#choat-r", { rotation: 4, duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut" }, T.a5 - 0.9);
    talk("choat", T.a5, at("a5", 1), "mo", "ms");
    tl.to("#hero", { scale: 1.0, duration: 0.3 }, T.a5);

    /* ---------- a6: refused ---------- */
    talk("hero", T.a6, at("a6", 1), "mg", "ms");
    tl.to("#hero-armR", { rotation: 55, duration: 0.25, ease: "back.out(2)" }, T.a6 + 0.2);
    st("choat", "ec", "md", T.a6 + 0.7);
    meter("k", 72, T.a6, 0.8);
    tl.to("#hero-armR", { rotation: 0, duration: 0.3 }, at("a6", 1) + 0.1);

    /* ---------- a7: the player panics ---------- */
    st("hero", "eb", "mo", T.a7); av("a7", "eb", "mo");
    S("#hero-sweat", { opacity: 1 }, T.a7 + 0.2);
    tl.to("#hero", { x: "-=12", duration: 0.07, yoyo: true, repeat: 9, ease: "none" }, T.a7);
    S("#hero-sweat", { opacity: 0 }, at("a7", 1) + 0.2);

    /* ---------- a8: 100% arrogance, teases Cốc, dives into the deep hole ---------- */
    st("hero", "eo", "mg", T.a8);
    meter("k", 100, T.a8, 0.9, "#ff3b3b");
    move("coc", 300, 380, T.a8 + 0.9, 0.7, "power3.out");
    tl.to("#coc-wingL", { rotation: -22, duration: 0.14, yoyo: true, repeat: 9 }, T.a8 + 0.9);
    tl.to("#coc-wingR", { rotation: 22, duration: 0.14, yoyo: true, repeat: 9 }, T.a8 + 0.9);
    S("#coc-vein", { opacity: 1 }, T.a8 + 1.8);
    tl.to("#hero-aura", { opacity: 1, duration: 0.6 }, T.a8);
    const dive = wt("a8", "chui") - 0.1;
    st("hero", "eb", "mo", dive);
    tl.to("#hero", { x: 170, y: 1000, scale: 0.3, duration: 0.9, ease: "power2.in" }, dive);
    S("#hero", { opacity: 0 }, dive + 0.9);
    tl.to("#hero-aura", { opacity: 0, duration: 0.3 }, dive);

    /* ---------- a9: Cốc swoops, pecks the wrong cricket ---------- */
    move("coc", 860, 560, T.a9 - 0.3, 0.5, "power3.in");
    const peck = T.a9 + 0.25;
    S("#bop", { scale: 0, opacity: 1 }, peck); tl.to("#bop", { scale: 1, duration: 0.3, ease: "back.out(3)" }, peck); tl.to("#bop", { opacity: 0, scale: 1.3, duration: 0.3 }, peck + 0.6);
    shake("#art", peck, 12, 11);
    st("choat", "ex", "mo", peck);
    move("choat", 620, 840, peck + 0.05, 0.3);
    tl.to("#choat-r", { rotation: 90, duration: 0.55, ease: "bounce.out" }, peck + 0.05);
    tl.to("#dim", { opacity: 0.4, duration: 0.8 }, peck + 0.3);
    move("coc", 860, -600, peck + 1.2, 0.6, "power2.in");

    /* ---------- a10: guilt ---------- */
    S("#hero", { x: 170, y: 990, scale: 0.55, opacity: 1 }, T.a10 - 0.2);
    st("hero", "eo", "md", T.a10 - 0.2);
    tl.to("#hero", { x: 450, y: 860, scale: 1, duration: 1.2, ease: "power2.inOut" }, T.a10 - 0.1);
    S("#hero-tears", { opacity: 1 }, T.a10 + 0.3);
    av("a10", "eo", "mo");
    tl.fromTo("#hero-tears", { y: 0 }, { y: 50, duration: 0.7, repeat: 4, ease: "power1.in", immediateRender: false }, T.a10 + 0.3);

    /* ---------- a11: lesson ---------- */
    S("#hero-tears", { opacity: 0 }, T.a11);
    pin("lesson", T.a11 - 0.05);
    fade("#p-lesson-l1", wt("a11", "kiêu"), 1, 0.2); fade("#p-lesson-l2", wt("a11", "làm"), 1, 0.2); fade("#p-lesson-l3", wt("a11", "rồi"), 1, 0.2);
    pout("lesson", at("a11", 1) + 0.3);

    /* ---------- a12: quick quiz ---------- */
    tl.to("#dim", { opacity: 0.65, duration: 0.4 }, T.a12 - 0.2);
    fade("#quiz", T.a12 - 0.15, 1, 0.3); fade("#m-k", T.a12 - 0.2, 0, 0.2);
    fade("#q-A", wt("a12", "A:") - 0.05, 1, 0.2); fade("#q-B", wt("a12", "B:") - 0.05, 1, 0.2); fade("#q-C", wt("a12", "C:") - 0.05, 1, 0.2);
    fade("#quiz", at("a12", 1) + 0.5, 0, 0.3);

    /* ---------- a13: answer in pinned comment, next character ---------- */
    S("#next", { opacity: 0, scale: 0.2 }, 0);
    tl.to("#hero, #choat", { opacity: 0, duration: 0.3 }, T.a13 - 0.1); tl.to("#dim", { opacity: 0.8, duration: 0.4 }, T.a13 - 0.1);
    tl.to("#next", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, wt("a13", "Tập"));
    tl.to("#follow", { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(3)" }, at("a13", 1) - 0.8);
    tl.to("#follow", { scale: 1.08, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, at("a13", 1) - 0.3);
