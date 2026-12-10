    /* ---------- pivots & initial state ---------- */
    O("#hero-wingL", -110, -150); O("#hero-wingR", 110, -150);
    O("#men-armL", -140, 30); O("#men-armR", 140, 30); O("#men-legL", -70, 105); O("#men-legR", 70, 105); O("#men-ant", 0, -118);
    O("#choat-r", 0, 150); O("#bop", 0, 0); O("#next", 420, 850); O("#art", 700, 700);
    S("#hero", { opacity: 0, scale: 0.2 }, 0);
    S("#men", { opacity: 0 }, 0); S("#choat", { opacity: 0 }, 0);
    st("hero", "ec", "ms", 0); st("men", "eo", "ms", 0); st("choat", "eb", "mo", 0);
    S("#bop", { scale: 0, opacity: 0 }, 0);
    S("#m-k", { opacity: 0 }, 0); S("#m-k-fill", { attr: { width: 6 } }, 0);
    ["#n1", "#n2", "#n3"].forEach(n => { O(n, 0, 0); S(n, { x: 170, y: 900, opacity: 0 }, 0); });
    const beak = (t0, t1) => { for (let t = t0, i = 0; t < t1 - 0.1; t += 0.17, i++) S("#hero-beak", { y: i % 2 ? 0 : 9 }, t); S("#hero-beak", { y: 0 }, t1); };
    const cam = (s, t, d = 0.4, ease = "power2.out") => tl.to("#art", { scale: s, duration: d, ease }, t);
    const peck = (t, amp = 14) => {
        tl.to("#hero", { x: 860, y: 600, scale: 0.95, duration: 0.2, ease: "power4.in" }, t - 0.2);
        tl.to("#flash", { opacity: 0.9, duration: 0.04 }, t); tl.to("#flash", { opacity: 0, duration: 0.3 }, t + 0.04);
        S("#bop", { scale: 0, opacity: 1 }, t); tl.to("#bop", { scale: 1.1, duration: 0.25, ease: "back.out(3)" }, t); tl.to("#bop", { opacity: 0, scale: 1.4, duration: 0.3 }, t + 0.3);
        shake("#art", t + 0.02, amp, 9);
        tl.to("#hero", { y: 430, scale: 0.9, duration: 0.22, ease: "power2.out" }, t + 0.06);
        tl.to("#choat", { x: "+=10", duration: 0.05, yoyo: true, repeat: 5 }, t);
    };

    /* ---------- c1: hook, silent morph (Bé Tròn becomes Chị Cốc) ---------- */
    S("#tron-zzz", { opacity: 1 }, 0);
    tl.to("#tron-zzz text", { y: -30, opacity: 0.25, duration: 0.5, stagger: 0.1, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0);
    S("#p-alert", { opacity: 1, y: 0 }, 0); shake("#p-alert", 0.02, 12, 5);
    pout("alert", at("c1", 1) + 0.15);
    S("#tron-zzz", { opacity: 0 }, at("c1", 1) - 0.4);
    const morph = at("c1", 1) + 0.55;
    st("tron", "eb", "mo", morph - 0.35); tl.to("#tron", { scale: 0.72, duration: 0.14, yoyo: true, repeat: 1 }, morph - 0.35);
    tl.to("#tron", { opacity: 0, scale: 0.15, duration: 0.2, ease: "power2.in" }, morph);
    tl.to("#hero", { opacity: 1, scale: 0.85, duration: 0.55, ease: "elastic.out(1,0.45)" }, morph + 0.05);
    S("#hero-you", { opacity: 1 }, morph + 0.35); S("#hero-you", { opacity: 0 }, morph + 2.8);
    tl.to("#hero-wingL", { rotation: -10, duration: 0.6, yoyo: true, repeat: 6, ease: "sine.inOut" }, morph + 0.3);
    tl.to("#hero-wingR", { rotation: 10, duration: 0.6, yoyo: true, repeat: 6, ease: "sine.inOut" }, morph + 0.3);

    /* ---------- c2: mission, rage meter ---------- */
    pin("quest", T.c2 - 0.05);
    fade("#m-k", T.c2 + 0.15); meter("k", 8, T.c2 + 0.3, 0.5);
    pout("quest", at("c2", 1) + 0.9);
    S("#choat", { x: 860, y: 900, scale: 0.55, opacity: 1 }, T.c2 + 0.5);

    /* ---------- c3: Mèn pops out of his hole and sings to tease her ---------- */
    S("#men", { x: 170, y: 1040, scale: 0.3, opacity: 1 }, T.c3 - 0.5);
    tl.to("#men", { y: 900, scale: 0.55, duration: 0.5, ease: "back.out(2)" }, T.c3 - 0.5);
    st("men", "eo", "mg", T.c3 - 0.1); talk("men", T.c3, at("c3", 1), "mg", "ms");
    tl.to("#men-armL", { rotation: -32, duration: 0.24, yoyo: true, repeat: 9, ease: "sine.inOut" }, T.c3);
    tl.to("#men-armR", { rotation: 32, duration: 0.24, yoyo: true, repeat: 9, ease: "sine.inOut" }, T.c3 + 0.12);
    ["#n1", "#n2", "#n3"].forEach((n, i) => tl.fromTo(n, { y: 900, x: 170 + (i - 1) * 20, opacity: 1 }, { y: 560 - i * 40, x: 170 + (i + 1) * 120, opacity: 0, duration: 1.0, repeat: 2, ease: "none", immediateRender: false }, T.c3 + 0.1 + i * 0.33));
    st("hero", "eo", "ms", T.c3 + 0.6); meter("k", 45, T.c3 + 0.8, 0.8);
    tl.to("#hero", { y: 660, duration: 0.3, yoyo: true, repeat: 1 }, T.c3 + 0.6);

    /* ---------- c4: 100% ---------- */
    meter("k", 100, T.c4, 0.7, "#ff3b3b");
    S("#hero-vein", { opacity: 1 }, T.c4 + 0.2); st("hero", "eo", "mf", T.c4 + 0.2);
    tl.to("#rage", { opacity: 0.25, duration: 0.5 }, T.c4);
    shake("#m-k", T.c4 + 0.6, 5, 5);

    /* ---------- c5: she explodes (camera pushes in) ---------- */
    tl.to("#hero", { x: 540, y: 470, scale: 1.3, duration: 0.45, ease: "power3.out" }, T.c5 - 0.35);
    beak(T.c5, at("c5", 1)); cam(1.12, T.c5 - 0.2, 0.5);
    tl.to("#rage", { opacity: 0.4, duration: 0.12, yoyo: true, repeat: 5 }, T.c5);
    shake("#art", T.c5, 10, 13);
    tl.to("#men", { x: 170, y: 1040, scale: 0.3, duration: 0.5, ease: "power2.in" }, at("c5", 0.6));
    S("#men", { opacity: 0 }, at("c5", 0.6) + 0.5);

    /* ---------- c6: she picks the shallow hole (menacing) ---------- */
    cam(1.0, T.c6 - 0.05, 0.5);
    beak(T.c6, at("c6", 1));
    tl.to("#hero", { x: 860, y: 440, scale: 1.1, duration: D.c6 + 0.2, ease: "power1.inOut" }, T.c6);
    tl.to("#dim", { opacity: 0.28, duration: 0.8 }, T.c6);

    /* ---------- c7: warning, someone is inside. Slow build-up ---------- */
    st("choat", "eb", "mo", T.c7 - 0.2);
    tl.to("#choat", { scale: 0.65, duration: 0.5 }, T.c7);
    tl.to("#choat", { x: "+=6", duration: 0.06, yoyo: true, repeat: 30, ease: "none" }, T.c7);
    cam(1.22, T.c7, D.c7 + 0.9, "power1.in");
    tl.to("#rage", { opacity: 0.3, duration: 1.0 }, T.c7);
    meter("k", 100, T.c7, 0.1);

    /* ---------- c8: THE PECKS, three in a row, then silence ---------- */
    peck(T.c8 + 0.1, 14); peck(T.c8 + 0.65, 16); peck(T.c8 + 1.2, 20);
    st("choat", "ex", "mo", T.c8 + 0.1);
    tl.to("#choat-r", { rotation: 90, duration: 0.5, ease: "bounce.out" }, T.c8 + 1.2);
    cam(1.4, T.c8 + 1.2, 0.08, "power2.out"); cam(1.0, T.c8 + 1.45, 1.0, "power1.inOut");
    tl.to("#rage", { opacity: 0.6, duration: 0.06 }, T.c8 + 1.2); tl.to("#rage", { opacity: 0, duration: 0.9 }, T.c8 + 1.3);
    tl.to("#dim", { opacity: 0.5, duration: 1.0 }, T.c8 + 1.5);
    fade("#m-k", T.c8 + 1.6, 0, 0.4);
    S("#hero-vein", { opacity: 0 }, T.c8 + 1.5);

    /* ---------- c9: Cốc freezes; red drains away, she is stunned ---------- */
    tl.to("#hero", { x: 700, y: 520, scale: 0.9, duration: 1.2, ease: "power1.out" }, T.c8 + 1.6);
    st("hero", "eb", "md", T.c9 - 0.2); talk("hero", T.c9, at("c9", 1), "mo", "md");
    S("#hero-sweat", { opacity: 1 }, T.c9);
    tl.to("#hero", { x: 700, y: 540, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, T.c9);

    /* ---------- c10: mission failed ---------- */
    pin("fail", T.c10 - 0.05);
    pout("fail", at("c10", 1) + 0.3);

    /* ---------- c11: lesson ---------- */
    pin("lesson", T.c11 - 0.05);
    fade("#p-lesson-l1", wt("c11", "nóng"), 1, 0.2); fade("#p-lesson-l2", wt("c11", "hại"), 1, 0.2); fade("#p-lesson-l3", wt("c11", "Ai"), 1, 0.2);
    pout("lesson", at("c11", 1) + 0.05);
    S("#hero-sweat", { opacity: 0 }, at("c11", 1));

    /* ---------- c12-c15: quick quiz about the message ---------- */
    tl.to("#dim", { opacity: 0.65, duration: 0.4 }, T.c12 - 0.2);
    fade("#quiz", T.c12 - 0.02, 1, 0.3);
    fade("#q-A", T.c13 - 0.05, 1, 0.2); fade("#q-B", T.c14 - 0.05, 1, 0.2); fade("#q-C", T.c15 - 0.05, 1, 0.2);
    fade("#quiz", at("c15", 1) + 0.45, 0, 0.3);

    /* ---------- c16: answer in pinned comment, next chapter ---------- */
    S("#next", { opacity: 0, scale: 0.2 }, 0);
    tl.to("#hero, #choat", { opacity: 0, duration: 0.3 }, T.c16 - 0.1); tl.to("#dim", { opacity: 0.8, duration: 0.4 }, T.c16 - 0.1);
    tl.to("#next", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, wt("c16", "hẹn"));
    tl.to("#follow", { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(3)" }, at("c16", 1) - 1.3);
    tl.to("#follow", { scale: 1.08, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, at("c16", 1) - 0.8);
