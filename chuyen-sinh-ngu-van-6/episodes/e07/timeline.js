    const morph = MORPH("g1", 0.8);
    O("#sun", 540, 1010); S("#sun", { y: 150 }, 0); O("#sglow", 540, 900);
    S("#m-k-fill", { attr: { width: 6 } }, 0);
    ["#sn1", "#sn2", "#sn3", "#sn4", "#sn5"].forEach((n, i) => { O(n, [190, 365, 540, 715, 890][i], 344); S(n, { opacity: 0, scale: 0.3 }, 0); });
    const sense = (i, t, pct) => { tl.to("#sn" + i, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.4)" }, t); meter("k", pct, t, 0.4); };
    tl.to("#wv1", { x: 40, duration: 2, yoyo: true, repeat: Math.ceil(TOTAL / 2), ease: "sine.inOut" }, 0);
    tl.to("#wv2", { x: -50, duration: 2.4, yoyo: true, repeat: Math.ceil(TOTAL / 2.4), ease: "sine.inOut" }, 0);
    tl.to("#wv3", { x: 60, duration: 1.8, yoyo: true, repeat: Math.ceil(TOTAL / 1.8), ease: "sine.inOut" }, 0);
    tl.to("#clouds", { x: 90, duration: TOTAL, ease: "none" }, 0);
    /* g2 */
    pin("quest", T.g2 - 0.05); fade("#m-k", T.g2 + 0.15); pout("quest", at("g2", 1) + 0.9);
    /* g3: after the storm; he shades his eyes and looks */
    st("hero", "eo", "ms", T.g3 - 0.1); talk("hero", T.g3, at("g3", 1), "mo", "ms");
    tl.to("#hero-armR", { rotation: -125, duration: 0.5, ease: "back.out(2)" }, T.g3 + 0.3);
    tl.to("#sky2", { opacity: 0.15, duration: 3 }, T.g3);
    sense(1, T.g3 + 1.0, 20);
    /* g4: dawn builds; senses light up one by one; then a long silent beat */
    st("hero", "ec", "ms", T.g4 - 0.05); talk("hero", T.g4, at("g4", 1), "mo", "ms");
    tl.to("#sky2", { opacity: 1, duration: D.g4 + 2.4, ease: "power1.in" }, T.g4);
    sense(2, wt("g4", "Sóng"), 40); sense(3, wt("g4", "thơm"), 60); sense(4, wt("g4", "mặn"), 80); sense(5, wt("g4", "mát"), 100);
    cam(1.1, T.g4, D.g4 + 2.4, "power1.in");
    const sunUp = at("g4", 1) + 0.7;
    tl.to("#sun", { y: -170, duration: 2.1, ease: "power2.out" }, sunUp - 0.2);
    tl.to("#sglow", { opacity: 0.7, duration: 1.6 }, sunUp + 0.3);
    tl.to("#sky3", { opacity: 1, duration: 1.2 }, sunUp + 0.8);
    tl.to("#reflect", { opacity: 1, duration: 0.8 }, sunUp + 1.2);
    /* g5: the moment (flash, camera opens, hero in awe) */
    tl.to("#flash", { opacity: 0.6, duration: 0.1 }, T.g5 - 0.15); tl.to("#flash", { opacity: 0, duration: 0.8 }, T.g5 - 0.05);
    cam(1.0, T.g5 - 0.1, 1.2, "power2.out");
    st("hero", "eb", "mo", T.g5 - 0.2); talk("hero", T.g5, at("g5", 1), "mo", "mo");
    tl.to("#hero-armR", { rotation: 0, duration: 0.5 }, T.g5); tl.to("#hero", { y: 770, duration: 0.5, yoyo: true, repeat: 1 }, T.g5);
    st("hero", "eo", "ms", at("g5", 1) + 0.1);
    /* g6 lesson */
    pin("lesson", T.g6 - 0.05);
    fade("#p-lesson-l1", wt("g6", "yêu", 0), 1, 0.2); fade("#p-lesson-l2", wt("g6", "yêu", 1), 1, 0.2); fade("#p-lesson-l3", wt("g6", "biết"), 1, 0.2);
    pout("lesson", at("g6", 1) + 0.05); fade("#m-k", at("g6", 1), 0, 0.3);
    ["#sn1", "#sn2", "#sn3", "#sn4", "#sn5"].forEach(n => fade(n, at("g6", 1) - 0.4, 0, 0.3));
    QUIZ("g7", "g8", "g9", "g10");
    NEXT("g11", "Tập", "#hero");
