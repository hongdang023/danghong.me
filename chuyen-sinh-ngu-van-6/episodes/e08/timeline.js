    const morph = MORPH("h1", 0.72);
    O("#hero-pole", 0, 118); O("#sun", 540, 1010); O("#sglow", 540, 900);
    S("#bg", { y: -80, scaleY: 1.05, svgOrigin: "0 0" }, 0); S("#sun", { y: -170 }, 0); S("#sky2", { opacity: 0.3 }, 0); S("#sky3", { opacity: 0.85 }, 0); S("#sglow", { opacity: 0.45 }, 0); S("#reflect", { opacity: 1 }, 0);
    ["#v1", "#v2", "#v3"].forEach(v => st(v.slice(1), "eo", "ms", 0));
    S("#m-k-fill", { attr: { width: 6 } }, 0);
    tl.to("#wv1", { x: 40, duration: 2, yoyo: true, repeat: Math.ceil(TOTAL / 2), ease: "sine.inOut" }, 0);
    tl.to("#wv2", { x: -50, duration: 2.4, yoyo: true, repeat: Math.ceil(TOTAL / 2.4), ease: "sine.inOut" }, 0);
    tl.to("#clouds", { x: 90, duration: TOTAL, ease: "none" }, 0);
    tl.to("#hero-pole", { rotation: 2, duration: 0.5, yoyo: true, repeat: Math.ceil(TOTAL / 0.5), ease: "sine.inOut" }, morph + 0.5);
    /* h2 */
    pin("quest", T.h2 - 0.05); fade("#m-k", T.h2 + 0.15); pout("quest", at("h2", 1) + 0.9);
    /* h3: cheerful, ready to go */
    st("hero", "eo", "ms", T.h3 - 0.1); talk("hero", T.h3, at("h3", 1), "mo", "ms");
    tl.to("#hero", { y: 772, duration: 0.25, yoyo: true, repeat: 5, ease: "sine.inOut" }, T.h3);
    meter("k", 25, T.h3 + 0.6, 0.6);
    /* h4: neighbours arrive at the well, laughter; the peak builds, then a hush */
    st("hero", "eo", "mg", T.h4); talk("hero", T.h4, at("h4", 1), "mg", "ms");
    const arrive = (id, x, y, d) => { tl.to("#" + id, { x, y, duration: 1.6, ease: "power1.out" }, T.h4 - 0.4 + d); tl.to("#" + id, { y: y - 12, duration: 0.2, yoyo: true, repeat: 7, ease: "sine.inOut" }, T.h4 + 1.4 + d); };
    arrive("v1", 640, 900, 0); arrive("v2", 930, 920, 0.3); arrive("v3", 1020, 900, 0.6);
    tl.to("#hero", { x: 420, duration: 1.2, ease: "power1.inOut" }, T.h4);
    meter("k", 60, T.h4 + 0.8, 0.8); meter("k", 100, at("h4", 1) + 0.2, 1.4);
    cam(1.1, at("h4", 1) - 1.0, 2.6, "power1.in");
    ["v1", "v2", "v3"].forEach((v, i) => st(v, "eo", "mg", T.h4 + 1.6 + i * 0.2));
    /* hush: everything calms, she looks out to the sea, baby laughs */
    const hush = at("h4", 1) + 0.9;
    tl.to("#flash", { opacity: 0.5, duration: 0.1 }, hush); tl.to("#flash", { opacity: 0, duration: 0.8 }, hush + 0.1);
    cam(1.0, hush, 1.2, "power2.out");
    ["v1", "v2", "v3"].forEach((v, i) => st(v, "eo", "ms", hush));
    st("hero", "eo", "ms", hush); tl.to("#hero", { x: 380, duration: 1.4, ease: "sine.inOut" }, hush);
    /* h5 lesson */
    pin("lesson", T.h5 - 0.05);
    fade("#p-lesson-l1", wt("h5", "vẻ"), 1, 0.2); fade("#p-lesson-l2", wt("h5", "cuộc"), 1, 0.2); fade("#p-lesson-l3", wt("h5", "đảo."), 1, 0.2);
    pout("lesson", at("h5", 1) + 0.05); fade("#m-k", at("h5", 1), 0, 0.3);
    QUIZ("h6", "h7", "h8", "h9");
    NEXT("h10", "Hết", "#hero, #v1, #v2, #v3");
