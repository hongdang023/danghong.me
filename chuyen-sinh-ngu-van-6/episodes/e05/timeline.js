    const morph = MORPH("e1", 0.85);
    O("#hero-glow", 0, 0); S("#hero-glow", { opacity: 0 }, 0);
    st("girl", "eb", "mo", 0); S("#girl", { x: 1500 }, 0);
    S("#m-k-fill", { attr: { width: 528 } }, 0);
    /* e2 */
    pin("quest", T.e2 - 0.05); fade("#m-k", T.e2 + 0.15); pout("quest", at("e2", 1) + 0.9);
    /* e3: the girl comes in, desperate, and lights matches */
    move("girl", 800, 800, T.e3 - 0.9, 0.8);
    st("girl", "eb", "mo", T.e3 - 0.1); talk("girl", T.e3, at("e3", 1), "mo", "mo");
    tl.to("#girl-armR", { rotation: -40, duration: 0.3, ease: "back.out(2)" }, T.e3 + 0.2);
    tl.to("#girl-armL", { rotation: 35, duration: 0.2, yoyo: true, repeat: 5 }, T.e3 + 0.2);
    meter("k", 80, T.e3 + 0.4, 0.5);
    match(840, 930, T.e3 + 0.5, T.e4 + 1.2);
    /* e4: grandma's glow appears */
    S("#hero-glow", { opacity: 0 }, 0); tl.to("#hero-glow", { opacity: 0.8, duration: 0.6 }, T.e4 - 0.3);
    st("hero", "eo", "ms", T.e4 - 0.1); talk("hero", T.e4, at("e4", 1), "mo", "ms");
    tl.to("#hero-armL", { rotation: 30, duration: 0.5, ease: "back.out(2)" }, T.e4); tl.to("#hero-armR", { rotation: -30, duration: 0.5, ease: "back.out(2)" }, T.e4);
    tl.to("#hero", { x: 520, duration: 0.8, ease: "power2.out" }, T.e4);
    /* e5: she lights the whole bundle; then the peak */
    S("#flames2", { x: 0, y: 0, opacity: 0 }, 0);
    ["#fl1", "#fl2", "#fl3", "#fl4"].forEach((f, i) => { S(f, { x: 820 + i * 22, y: 1010 - i * 6, scale: 0.8, opacity: 0 }, 0); tl.to(f, { opacity: 1, scale: 1.1, duration: 0.2, ease: "back.out(3)" }, T.e5 + i * 0.5); tl.to(f, { scale: 1.3, duration: 0.14, yoyo: true, repeat: 40 }, T.e5 + i * 0.5 + 0.2); });
    S("#flames2", { opacity: 1 }, T.e5 - 0.1);
    meter("k", 0, T.e5, at("e5", 1) - T.e5 + 1.0, "#ff5a5a");
    tl.to("#bigglow", { opacity: 0.3, duration: 1.4 }, T.e5);
    cam(1.1, T.e5, D.e5 + 1.2, "power1.in");
    shake("#art", at("e5", 1) + 0.2, 4, 20);
    const peak = at("e5", 1) + 1.1;
    tl.to("#flash", { opacity: 1, duration: 0.08 }, peak); tl.to("#flash", { opacity: 0, duration: 0.7 }, peak + 0.1);
    tl.to("#bigglow", { opacity: 0.8, duration: 0.3 }, peak); tl.to("#bigglow", { opacity: 0, duration: 1.2 }, peak + 0.5);
    fade("#flames2", peak, 0, 0.1);
    cam(1.0, peak + 0.2, 0.8, "power1.inOut");
    tl.to("#hero", { x: 540, duration: 0.5 }, peak); tl.to("#girl", { x: 700, duration: 0.5 }, peak);
    tl.to("#hero", { y: 500, duration: 1.8, ease: "power1.inOut" }, peak + 0.4); tl.to("#girl", { y: 520, duration: 1.8, ease: "power1.inOut" }, peak + 0.4);
    st("girl", "eo", "ms", peak + 0.2);
    /* e6: they rise together */
    st("hero", "eo", "ms", T.e6); talk("hero", T.e6, at("e6", 1), "mo", "ms");
    tl.to("#hero-glow", { opacity: 1, duration: 0.5 }, T.e6);
    tl.to("#hero", { y: -400, duration: 4.0, ease: "power1.in" }, T.e6); tl.to("#girl", { y: -380, duration: 4.0, ease: "power1.in" }, T.e6 + 0.1);
    tl.to("#dim", { opacity: 0.35, duration: 1.0 }, T.e6);
    /* e7 lesson */
    pin("lesson", T.e7 - 0.05);
    fade("#p-lesson-l1", wt("e7", "tình"), 1, 0.2); fade("#p-lesson-l2", wt("e7", "của"), 1, 0.2); fade("#p-lesson-l3", wt("e7", "ấm"), 1, 0.2);
    pout("lesson", at("e7", 1) + 0.05); fade("#m-k", at("e7", 1) - 1, 0, 0.3);
    QUIZ("e8", "e9", "e10", "e11");
    NEXT("e12", "Tập", "#hero, #girl");
