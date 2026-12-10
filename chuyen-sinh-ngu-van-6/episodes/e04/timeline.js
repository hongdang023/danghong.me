    const morph = MORPH("d1", 0.85);
    tl.to("#hero", { x: "+=5", duration: 0.07, yoyo: true, repeat: 400, ease: "none" }, morph + 0.7);
    S("#m-k-fill", { attr: { width: 264 } }, 0); S("#m-k-fill", { fill: "#ffb347" }, 0);
    /* d2 */
    pin("quest", T.d2 - 0.05); fade("#m-k", T.d2 + 0.15); pout("quest", at("d2", 1) + 0.9);
    /* d3: first match */
    talk("hero", T.d3, at("d3", 1), "mo", "ms"); st("hero", "ec", "md", T.d3 - 0.1);
    tl.to("#hero-armR", { rotation: -35, duration: 0.3, ease: "back.out(2)" }, at("d3", 1) - 0.3);
    meter("k", 35, T.d3, 0.5, "#7fb8ff");
    match(632, 930, at("d3", 1) + 0.15, T.d4 + 2.6);
    meter("k", 75, at("d3", 1) + 0.2, 0.4, "#ffb347");
    /* d4: stove */
    st("hero", "eb", "mo", T.d4 - 0.1); talk("hero", T.d4, at("d4", 1), "mo", "ms");
    vis("stove", 540, 450, T.d4 - 0.2, at("d4", 1) + 0.5); tl.to("#dim", { opacity: 0.2, duration: 0.5 }, T.d4 - 0.2);
    meter("k", 95, T.d4, 0.6);
    /* d5: goose */
    match(632, 930, T.d5 - 0.5, at("d5", 1) + 0.5);
    st("hero", "eb", "mo", T.d5 - 0.1); talk("hero", T.d5, at("d5", 1), "mo", "ms");
    vis("goose", 540, 450, T.d5 - 0.2, at("d5", 1) + 0.5); meter("k", 100, T.d5, 0.5);
    /* d6: tree, the peak. candles rise into stars, a star falls, silence */
    match(632, 930, T.d6 - 0.5, at("d6", 1) + 2.0);
    st("hero", "eb", "mo", T.d6 - 0.1); talk("hero", T.d6, at("d6", 1), "mo", "mo");
    vis("tree", 540, 460, T.d6 - 0.2, at("d6", 1) + 1.9, 0.95);
    tl.to("#hero", { y: 790, duration: 0.5, ease: "sine.out" }, T.d6); cam(1.1, T.d6, D.d6 + 1.2, "power1.in");
    tl.to("#tree-lights circle", { y: -320, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power1.in" }, at("d6", 1) - 0.1);
    S("#sstar", { x: 360, y: 260, opacity: 0 }, 0);
    tl.to("#sstar", { opacity: 1, duration: 0.05 }, at("d6", 1) + 0.5); tl.to("#sstar", { x: 840, y: 560, duration: 0.8, ease: "power2.in" }, at("d6", 1) + 0.5); fade("#sstar", at("d6", 1) + 1.2, 0, 0.2);
    tl.to("#flash", { opacity: 0.8, duration: 0.05 }, at("d6", 1) + 1.1); tl.to("#flash", { opacity: 0, duration: 0.5 }, at("d6", 1) + 1.15);
    tl.to("#bigglow", { opacity: 0.55, duration: 0.5 }, at("d6", 1) + 0.9); tl.to("#bigglow", { opacity: 0, duration: 0.8 }, at("d6", 1) + 1.4);
    cam(1.0, at("d6", 1) + 1.5, 0.8, "power1.inOut");
    tl.to("#dim", { opacity: 0.55, duration: 0.9 }, at("d6", 1) + 1.6);
    meter("k", 0, at("d6", 1) + 1.7, 0.6, "#7fb8ff");
    st("hero", "ec", "md", at("d6", 1) + 1.7);
    /* d7: lesson */
    pin("lesson", T.d7 - 0.05);
    fade("#p-lesson-l1", wt("d7", "khát"), 1, 0.2); fade("#p-lesson-l2", wt("d7", "ấm"), 1, 0.2); fade("#p-lesson-l3", wt("d7", "và"), 1, 0.2);
    pout("lesson", at("d7", 1) + 0.05); fade("#m-k", at("d7", 1), 0, 0.3);
    QUIZ("d8", "d9", "d10", "d11");
    NEXT("d12", "Tập", "#hero");
