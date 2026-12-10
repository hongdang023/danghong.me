    /* ---------- pivots & initial state ---------- */
    O("#hero-r", 0, 150); O("#hero-armL", -68, 10); O("#hero-armR", 68, 10); O("#hero-ant", 0, -140);
    O("#men-armL", -140, 30); O("#men-armR", 140, 30); O("#men-legL", -70, 105); O("#men-legR", 70, 105); O("#men-ant", 0, -118);
    O("#coc-wingL", -110, -150); O("#coc-wingR", 110, -150); O("#bop", 0, 0); O("#next", 420, 850); O("#art", 700, 700);
    S("#hero", { opacity: 0, scale: 0.2 }, 0);
    st("hero", "eo", "ms", 0); st("men", "eo", "ms", 0); st("coc", "eo", "mf", 0);
    S("#bop", { scale: 0, opacity: 0, x: -530 }, 0);
    S("#m-k", { opacity: 0 }, 0); S("#m-k-fill", { attr: { width: 528 } }, 0);
    ["#n1", "#n2", "#n3"].forEach(n => { O(n, 0, 0); S(n, { x: 800, y: 880, opacity: 0 }, 0); });
    const beak = (t0, t1) => { for (let t = t0, i = 0; t < t1 - 0.1; t += 0.17, i++) S("#coc-beak", { y: i % 2 ? 0 : 9 }, t); S("#coc-beak", { y: 0 }, t1); };
    const cam = (s, t, d = 0.4, ease = "power2.out") => tl.to("#art", { scale: s, duration: d, ease }, t);

    /* ---------- b1: hook, silent morph (Bé Tròn becomes Choắt) ---------- */
    S("#tron-zzz", { opacity: 1 }, 0);
    tl.to("#tron-zzz text", { y: -30, opacity: 0.25, duration: 0.5, stagger: 0.1, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0);
    S("#p-alert", { opacity: 1, y: 0 }, 0); shake("#p-alert", 0.02, 12, 5);
    pout("alert", at("b1", 1) + 0.15);
    S("#tron-zzz", { opacity: 0 }, at("b1", 1) - 0.4);
    const morph = at("b1", 1) + 0.55;
    st("tron", "eb", "mo", morph - 0.35); tl.to("#tron", { scale: 0.72, duration: 0.14, yoyo: true, repeat: 1 }, morph - 0.35);
    tl.to("#tron", { opacity: 0, scale: 0.15, duration: 0.2, ease: "power2.in" }, morph);
    tl.to("#hero", { opacity: 1, scale: 1, duration: 0.55, ease: "elastic.out(1,0.45)" }, morph + 0.05);
    st("hero", "eb", "mo", morph); st("hero", "eo", "ms", morph + 1.0);
    S("#hero-you", { opacity: 1 }, morph + 0.35); S("#hero-you", { opacity: 0 }, morph + 2.8);
    tl.to("#hero-r", { rotation: 3, duration: 0.5, yoyo: true, repeat: 5, ease: "sine.inOut" }, morph + 0.7);

    /* ---------- b2: mission; health bar full ---------- */
    pin("quest", T.b2 - 0.05);
    fade("#m-k", T.b2 + 0.15);
    pout("quest", at("b2", 1) + 0.9);

    /* ---------- b3: Choắt asks Mèn (Mèn walks in) ---------- */
    move("hero", 330, 860, T.b3 - 0.9, 0.8);
    move("men", 800, 840, T.b3 - 0.9, 0.8);
    talk("hero", T.b3, at("b3", 1), "mo", "ms");
    tl.to("#hero-armR", { rotation: 30, duration: 0.3, ease: "back.out(2)" }, T.b3 + 0.3);
    meter("k", 88, T.b3 + 1.0, 0.6);
    tl.to("#hero-armR", { rotation: 0, duration: 0.3 }, at("b3", 1));

    /* ---------- b4: Mèn refuses ---------- */
    talk("men", T.b4, at("b4", 1), "mg", "ms");
    tl.to("#men-armR", { rotation: 55, duration: 0.25, ease: "back.out(2)" }, T.b4 + 0.15);
    tl.to("#men", { scale: 1.0, duration: 0.3, ease: "back.out(2)" }, T.b4 + 0.1);
    tl.to("#men-armR", { rotation: 0, duration: 0.3 }, at("b4", 1) + 0.1);

    /* ---------- b5: Choắt droops ---------- */
    st("hero", "ec", "md", T.b5 - 0.1); talk("hero", T.b5, at("b5", 1), "mo", "md");
    tl.to("#hero-r", { rotation: -6, duration: 0.5, ease: "sine.out" }, T.b5);
    meter("k", 80, T.b5, 0.6);

    /* ---------- b6: warning; Mèn starts to hop, Cốc appears far away ---------- */
    st("hero", "eb", "mo", T.b6);
    tl.to("#hero-r", { rotation: 0, duration: 0.3 }, T.b6);
    tl.to("#men", { y: 810, duration: 0.2, yoyo: true, repeat: 5, ease: "sine.inOut" }, T.b6 + 0.2);
    ["#n1", "#n2", "#n3"].forEach((n, i) => tl.fromTo(n, { y: 880, x: 800 + (i - 1) * 20, opacity: 1 }, { y: 560 - i * 40, x: 800 + (i - 1) * 180, opacity: 0, duration: 1.0, repeat: 1, ease: "none", immediateRender: false }, T.b6 + 0.2 + i * 0.33));
    move("coc", 900, 330, T.b6 + 0.5, 0.9, "power2.out"); tl.to("#coc", { scale: 0.4, duration: 0.9 }, T.b6 + 0.5);
    tl.to("#coc-wingL", { rotation: -18, duration: 0.18, yoyo: true, repeat: 9 }, T.b6 + 0.5); tl.to("#coc-wingR", { rotation: 18, duration: 0.18, yoyo: true, repeat: 9 }, T.b6 + 0.5);
    S("#hero-sweat", { opacity: 1 }, T.b6 + 0.6);

    /* ---------- b7: Choắt begs Mèn to stop ---------- */
    talk("hero", T.b7, at("b7", 1), "mo", "ms");
    tl.to("#hero-armL", { rotation: -40, duration: 0.2, yoyo: true, repeat: 5, ease: "sine.inOut" }, T.b7);
    tl.to("#hero-armR", { rotation: 40, duration: 0.2, yoyo: true, repeat: 5, ease: "sine.inOut" }, T.b7);
    meter("k", 70, T.b7, 0.5);
    tl.to("#hero", { x: "+=40", duration: 0.5, ease: "power2.out" }, T.b7);

    /* ---------- b8: Mèn laughs and dives into his deep hole ---------- */
    st("men", "eo", "mg", T.b8); talk("men", T.b8, at("b8", 0.75), "mg", "ms");
    const dive = at("b8", 0.7);
    tl.to("#men", { x: 800, y: 1010, scale: 0.3, duration: 0.7, ease: "power2.in" }, dive);
    S("#men", { opacity: 0 }, dive + 0.7);

    /* ---------- b9: Chị Cốc roars; long silent build-up as she glides to Choắt's shallow hole ---------- */
    tl.to("#coc", { x: 540, y: 430, scale: 1.3, duration: 0.45, ease: "power3.out" }, T.b9 - 0.35);
    S("#coc-vein", { opacity: 1 }, T.b9 - 0.2); st("coc", "eo", "mf", T.b9 - 0.2);
    beak(T.b9, at("b9", 1)); cam(1.12, T.b9 - 0.2, 0.5);
    tl.to("#rage", { opacity: 0.35, duration: 0.12, yoyo: true, repeat: 5 }, T.b9);
    shake("#art", T.b9, 10, 13);
    st("hero", "eb", "mo", T.b9);
    tl.to("#dim", { opacity: 0.28, duration: 0.8 }, at("b9", 1));
    tl.to("#coc", { x: 330, y: 400, scale: 1.2, duration: 2.0, ease: "power1.inOut" }, at("b9", 1) - 0.2);
    cam(1.28, at("b9", 1), 1.9, "power1.in");
    tl.to("#hero", { x: "+=7", duration: 0.06, yoyo: true, repeat: 30, ease: "none" }, at("b9", 1));
    tl.to("#rage", { opacity: 0.2, duration: 0.8 }, at("b9", 1) + 0.2);
    meter("k", 60, at("b9", 1) + 0.3, 0.8);

    /* ---------- b10: THE PECK (seen from the hole). Flash, punch-in, shake, silence ---------- */
    tl.to("#coc", { x: 330, y: 590, scale: 1.1, duration: 0.28, ease: "power4.in" }, T.b10 - 0.28);
    tl.to("#flash", { opacity: 0.95, duration: 0.05 }, T.b10); tl.to("#flash", { opacity: 0, duration: 0.4 }, T.b10 + 0.05);
    tl.to("#rage", { opacity: 0.5, duration: 0.06 }, T.b10); tl.to("#rage", { opacity: 0, duration: 0.6 }, T.b10 + 0.1);
    S("#bop", { scale: 0, opacity: 1 }, T.b10); tl.to("#bop", { scale: 1.2, duration: 0.3, ease: "back.out(3)" }, T.b10); tl.to("#bop", { opacity: 0, scale: 1.5, duration: 0.4 }, T.b10 + 0.8);
    cam(1.4, T.b10, 0.08, "power2.out"); cam(1.12, T.b10 + 0.2, 0.9);
    shake("#art", T.b10 + 0.1, 16, 15);
    st("hero", "ex", "mo", T.b10); talk("hero", T.b10, at("b10", 1), "mo", "mo");
    move("hero", 300, 860, T.b10 + 0.05, 0.3);
    tl.to("#hero-r", { rotation: 90, duration: 0.6, ease: "bounce.out" }, T.b10 + 0.05);
    S("#hero-sweat", { opacity: 0 }, T.b10);
    tl.to("#dim", { opacity: 0.5, duration: 0.9 }, T.b10 + 0.4);
    meter("k", 18, T.b10, 0.4, "#ff5a5a");
    move("coc", 330, -650, T.b10 + 1.0, 0.7, "power2.in");
    S("#coc-vein", { opacity: 0 }, T.b10 + 1.0);
    cam(1.0, T.b10 + 1.2, 1.0, "power1.inOut");

    /* ---------- b11: dying words; Mèn crawls out and kneels beside him ---------- */
    S("#men", { x: 800, y: 1010, scale: 0.4, opacity: 1 }, T.b11 - 1.1);
    st("men", "eo", "md", T.b11 - 1.1);
    tl.to("#men", { x: 680, y: 880, scale: 0.9, duration: 1.2, ease: "power2.inOut" }, T.b11 - 1.0);
    S("#men-tears", { opacity: 1 }, T.b11 + 0.4);
    tl.fromTo("#men-tears", { y: 0 }, { y: 50, duration: 0.7, repeat: 9, ease: "power1.in", immediateRender: false }, T.b11 + 0.4);
    st("hero", "eo", "md", T.b11 - 0.1); talk("hero", T.b11, at("b11", 1), "mo", "md");
    cam(1.12, T.b11, at("b11", 1) - T.b11, "power1.inOut");
    meter("k", 0, T.b11 + 1.0, at("b11", 1) - T.b11 - 1.0, "#ff5a5a");
    st("hero", "ec", "md", at("b11", 1) + 0.05);
    fade("#m-k", at("b11", 1) + 0.1, 0, 0.4);
    cam(1.0, at("b11", 1) + 0.05, 0.6);

    /* ---------- b12: lesson ---------- */
    pin("lesson", T.b12 - 0.05);
    fade("#p-lesson-l1", wt("b12", "hung"), 1, 0.2); fade("#p-lesson-l2", wt("b12", "sớm"), 1, 0.2); fade("#p-lesson-l3", wt("b12", "mang"), 1, 0.2);
    pout("lesson", at("b12", 1) + 0.05);
    S("#men-tears", { opacity: 0 }, at("b12", 1) + 0.3);

    /* ---------- b13-b16: quick quiz about the message ---------- */
    tl.to("#dim", { opacity: 0.65, duration: 0.4 }, T.b13 - 0.2);
    fade("#quiz", T.b13 - 0.02, 1, 0.3);
    fade("#q-A", T.b14 - 0.05, 1, 0.2); fade("#q-B", T.b15 - 0.05, 1, 0.2); fade("#q-C", T.b16 - 0.05, 1, 0.2);
    fade("#quiz", at("b16", 1) + 0.45, 0, 0.3);

    /* ---------- b17: answer in pinned comment, next character ---------- */
    S("#next", { opacity: 0, scale: 0.2 }, 0);
    tl.to("#hero, #men", { opacity: 0, duration: 0.3 }, T.b17 - 0.1); tl.to("#dim", { opacity: 0.8, duration: 0.4 }, T.b17 - 0.1);
    tl.to("#next", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, wt("b17", "Tập"));
    tl.to("#follow", { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(3)" }, at("b17", 1) - 1.3);
    tl.to("#follow", { scale: 1.08, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, at("b17", 1) - 0.8);
