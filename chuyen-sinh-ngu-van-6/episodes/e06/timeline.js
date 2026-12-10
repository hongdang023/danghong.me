    const morph = MORPH("f1", 0.8);
    O("#girl-r", 0, 300);
    st("girl", "ec", "md", 0); S("#girl", { opacity: 1 }, 0);
    tl.to("#girl-r", { rotation: 90, duration: 0.01 }, 0);
    S("#girl", { x: 520, y: 830 }, 0);
    S("#m-k-fill", { attr: { width: 60 } }, 0);
    /* f2 */
    pin("quest", T.f2 - 0.05); fade("#m-k", T.f2 + 0.15); pout("quest", at("f2", 1) + 0.9);
    /* f3: walks in hurried */
    const walk = (x0, x1, t, d) => { tl.fromTo("#hero", { x: x0 }, { x: x1, duration: d, ease: "none", immediateRender: false }, t); tl.to("#hero", { y: "-=14", duration: 0.2, yoyo: true, repeat: Math.round(d / 0.2) }, t); tl.to("#hero-armL", { rotation: 20, duration: 0.2, yoyo: true, repeat: Math.round(d / 0.2) }, t); tl.to("#hero-armR", { rotation: -20, duration: 0.2, yoyo: true, repeat: Math.round(d / 0.2) }, t); };
    walk(300, 560, T.f3 - 0.2, D.f3 + 0.5);
    st("hero", "eo", "mf", T.f3); talk("hero", T.f3, at("f3", 1), "mo", "mf");
    /* f4: glances at her, keeps walking: three passes while the meter does not move */
    st("hero", "eo", "mf", T.f4); talk("hero", T.f4, at("f4", 1), "mo", "mf");
    walk(560, 1250, T.f4 - 0.1, D.f4 + 0.9);
    S("#hero", { x: -300 }, at("f4", 1) + 1.0);
    walk(-300, 1250, at("f4", 1) + 1.0, 1.5);
    S("#hero", { x: -300 }, at("f4", 1) + 2.6);
    walk(-300, 1250, at("f4", 1) + 2.6, 1.0);
    tl.to("#dim", { opacity: 0.25, duration: 1.2 }, at("f4", 1));
    cam(1.25, at("f4", 1) + 0.6, 2.0, "power1.inOut");
    /* f5: what she saw: ghost visions above her */
    S("#stove", { x: 330, y: 560, scale: 0.4 }, 0); S("#goose", { x: 560, y: 520, scale: 0.35 }, 0); S("#tree", { x: 790, y: 560, scale: 0.4 }, 0);
    ["#stove", "#goose", "#tree"].forEach((v, i) => tl.to(v, { opacity: 0.55, duration: 0.6 }, T.f5 + i * 0.5));
    fade("#stove", T.f5 + 2.4, 0, 0.5); fade("#goose", T.f5 + 2.4, 0, 0.5); fade("#tree", T.f5 + 2.4, 0, 0.5);
    /* snow covers her */
    tl.to("#mound", { opacity: 1, duration: 1.5 }, T.f5 + 0.5); tl.to("#girl", { opacity: 0, duration: 1.5 }, T.f5 + 1.2);
    cam(1.0, at("f5", 1) + 0.4, 0.8, "power1.inOut");
    tl.to("#dim", { opacity: 0.5, duration: 1.0 }, at("f5", 1));
    /* f6: fail */
    pin("fail", T.f6 - 0.05); pout("fail", at("f6", 1) + 0.3); S("#hero", { opacity: 0 }, T.f5);
    /* f7: lesson */
    pin("lesson", T.f7 - 0.05);
    fade("#p-lesson-l1", wt("f7", "vô"), 1, 0.2); fade("#p-lesson-l2", wt("f7", "của"), 1, 0.2); fade("#p-lesson-l3", wt("f7", "với"), 1, 0.2);
    pout("lesson", at("f7", 1) + 0.05); fade("#m-k", at("f7", 1), 0, 0.3);
    QUIZ("f8", "f9", "f10", "f11");
    NEXT("f12", "hẹn", "#hero");
