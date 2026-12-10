    /* ---------- pivots & initial state ---------- */
    O("#hero-armL", -140, 30); O("#hero-armR", 140, 30); O("#hero-legL", -70, 105); O("#hero-legR", 70, 105); O("#hero-ant", 0, -118);
    O("#choat-r", 0, 150); O("#coc-wingL", -110, -150); O("#coc-wingR", 110, -150); O("#bop", 0, 0); O("#next", 420, 850);
    S("#hero", { opacity: 0, scale: 0.2 }, 0);
    st("choat", "eo", "ms", 0); st("coc", "eo", "mf", 0); st("hero", "eo", "ms", 0);
    S("#bop", { scale: 0, opacity: 0 }, 0);
    S("#m-k", { opacity: 0 }, 0); S("#m-k-fill", { attr: { width: 6 } }, 0);
    const beak = (t0, t1) => { for (let t = t0, i = 0; t < t1 - 0.1; t += 0.17, i++) S("#coc-beak", { y: i % 2 ? 0 : 8 }, t); S("#coc-beak", { y: 0 }, t1); };

    /* ---------- a1: hook. Alert is on frame 0 while Bé Tròn sleeps ---------- */
    S("#tron-zzz", { opacity: 1 }, 0);
    tl.to("#tron-zzz text", { y: -30, opacity: 0.25, duration: 0.5, stagger: 0.1, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0);
    S("#p-alert", { opacity: 1, y: 0 }, 0); shake("#p-alert", 0.02, 12, 5);
    pout("alert", at("a1", 1) + 0.2);
    S("#tron-zzz", { opacity: 0 }, T.a2 - 0.1);

    /* ---------- a2: Bé Tròn wakes in panic, then becomes Dế Mèn ---------- */
    st("tron", "eb", "ms", T.a2); talk("tron", T.a2, at("a2", 1), "mo", "ms");
    tl.to("#tron", { scale: 0.7, duration: 0.14, yoyo: true, repeat: 1 }, T.a2);
    const morph = at("a2", 1) + 0.25;
    tl.to("#tron", { opacity: 0, scale: 0.15, duration: 0.2, ease: "power2.in" }, morph);
    tl.to("#hero", { opacity: 1, scale: 1, duration: 0.55, ease: "elastic.out(1,0.45)" }, morph + 0.05);
    st("hero", "eb", "mo", morph); st("hero", "eo", "mf", morph + 0.9);

    /* ---------- a3: mission ---------- */
    pin("quest", T.a3 - 0.05);
    fade("#m-k", T.a3 + 0.1); meter("k", 10, T.a3 + 0.25, 0.5);
    pout("quest", at("a3", 1) + 0.9);

    /* ---------- a4-a5: the body brags; the player whispers from inside ---------- */
    talk("hero", T.a4, at("a4", 1), "mg", "ms");
    tl.to("#hero-armL", { rotation: -38, duration: 0.35, ease: "back.out(2)" }, T.a4 + 0.2);
    tl.to("#hero-armR", { rotation: 38, duration: 0.35, ease: "back.out(2)" }, T.a4 + 0.2);
    tl.to("#hero", { scale: 1.1, duration: 0.4, ease: "back.out(2)" }, T.a4 + 0.4);
    meter("k", 35, T.a4 + 0.4, 0.8);
    st("hero", "eo", "ms", at("a4", 1) + 0.05);
    tl.to("#hero-armL, #hero-armR", { rotation: 0, duration: 0.3 }, at("a4", 1));
    tl.to("#hero", { scale: 1.0, duration: 0.3 }, T.a5);
    av("a5", "eo", "mo"); S("#hero-sweat", { opacity: 1 }, T.a5 + 0.2);

    /* ---------- a6-a8: Choắt asks for a side tunnel and is refused ---------- */
    move("choat", 860, 840, T.a6 - 0.9, 0.8);
    tl.to("#choat-r", { rotation: 4, duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut" }, T.a6 - 0.9);
    talk("choat", T.a6, at("a6", 1), "mo", "ms");
    av("a7", "eb", "mo");
    S("#hero-sweat", { opacity: 0 }, T.a8);
    talk("hero", T.a8, at("a8", 1), "mg", "ms");
    tl.to("#hero-armR", { rotation: 55, duration: 0.25, ease: "back.out(2)" }, T.a8 + 0.2);
    st("choat", "ec", "md", T.a8 + 0.6);
    meter("k", 70, T.a8, 0.8);
    tl.to("#hero-armR", { rotation: 0, duration: 0.3 }, at("a8", 1) + 0.1);

    /* ---------- a9: 100% ---------- */
    meter("k", 100, T.a9, 0.7, "#ff3b3b");
    tl.to("#hero-aura", { opacity: 1, duration: 0.5 }, T.a9);
    st("hero", "eb", "mo", T.a9 + 0.2);
    shake("#m-k", T.a9 + 0.6, 5, 5);

    /* ---------- a10-a12: Cốc is teased, Mèn hides, Choắt is pecked ---------- */
    move("coc", 300, 380, T.a10 - 0.5, 0.6, "power3.out");
    tl.to("#coc-wingL", { rotation: -22, duration: 0.14, yoyo: true, repeat: 11 }, T.a10 - 0.5);
    tl.to("#coc-wingR", { rotation: 22, duration: 0.14, yoyo: true, repeat: 11 }, T.a10 - 0.5);
    S("#coc-vein", { opacity: 1 }, T.a10); beak(T.a10, at("a10", 1));
    st("hero", "eo", "mg", T.a11); talk("hero", T.a11, at("a11", 0.7), "mg", "ms");
    tl.to("#hero-aura", { opacity: 0, duration: 0.3 }, at("a11", 0.6));
    const dive = at("a11", 0.65);
    tl.to("#hero", { x: 170, y: 1000, scale: 0.3, duration: 0.8, ease: "power2.in" }, dive);
    S("#hero", { opacity: 0 }, dive + 0.8);
    move("coc", 860, 560, T.a12 - 0.45, 0.45, "power3.in");
    S("#bop", { scale: 0, opacity: 1 }, T.a12); tl.to("#bop", { scale: 1, duration: 0.3, ease: "back.out(3)" }, T.a12); tl.to("#bop", { opacity: 0, scale: 1.3, duration: 0.3 }, T.a12 + 0.7);
    shake("#art", T.a12, 12, 11);
    st("choat", "ex", "mo", T.a12);
    move("choat", 620, 840, T.a12 + 0.05, 0.3);
    tl.to("#choat-r", { rotation: 90, duration: 0.55, ease: "bounce.out" }, T.a12 + 0.05);
    tl.to("#dim", { opacity: 0.4, duration: 0.9 }, T.a12 + 0.3);
    move("coc", 860, -600, T.a12 + 0.9, 0.6, "power2.in");
    fade("#m-k", T.a12 + 0.6, 0, 0.4);

    /* ---------- a13: Bé Tròn says sorry, Mèn comes out of the hole ---------- */
    S("#hero", { x: 170, y: 990, scale: 0.55, opacity: 1 }, T.a13 - 0.3);
    st("hero", "eo", "md", T.a13 - 0.3);
    tl.to("#hero", { x: 450, y: 860, scale: 1, duration: 1.3, ease: "power2.inOut" }, T.a13 - 0.2);
    S("#hero-tears", { opacity: 1 }, T.a13 + 0.2);
    tl.fromTo("#hero-tears", { y: 0 }, { y: 50, duration: 0.7, repeat: 6, ease: "power1.in", immediateRender: false }, T.a13 + 0.2);
    av("a13", "eo", "md");

    /* ---------- a14: lesson ---------- */
    pin("lesson", T.a14 - 0.05);
    fade("#p-lesson-l1", wt("a14", "kiêu"), 1, 0.2); fade("#p-lesson-l2", wt("a14", "hại"), 1, 0.2); fade("#p-lesson-l3", wt("a14", "rồi"), 1, 0.2);
    pout("lesson", at("a14", 1) + 0.3);
    S("#hero-tears", { opacity: 0 }, at("a14", 1) + 0.3);

    /* ---------- a15: quick quiz about the message ---------- */
    tl.to("#dim", { opacity: 0.65, duration: 0.4 }, T.a15 - 0.2);
    fade("#quiz", T.a15 - 0.15, 1, 0.3);
    fade("#q-A", T.a16 - 0.05, 1, 0.2); fade("#q-B", T.a17 - 0.05, 1, 0.2); fade("#q-C", T.a18 - 0.05, 1, 0.2);
    fade("#quiz", at("a18", 1) + 0.5, 0, 0.3);

    /* ---------- a16: answer in the pinned comment, next character ---------- */
    S("#next", { opacity: 0, scale: 0.2 }, 0);
    tl.to("#hero, #choat", { opacity: 0, duration: 0.3 }, T.a19 - 0.1); tl.to("#dim", { opacity: 0.8, duration: 0.4 }, T.a19 - 0.1);
    tl.to("#next", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, wt("a19", "Tập"));
    tl.to("#follow", { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(3)" }, at("a19", 1) - 1.3);
    tl.to("#follow", { scale: 1.08, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, at("a19", 1) - 0.8);
