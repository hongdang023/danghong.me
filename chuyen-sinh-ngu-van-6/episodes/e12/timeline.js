    const morph = MORPH("H1", 0.8);
    S("#m-k-fill", { attr: { width: 20 } }, 0);
    pin("quest", T.H2 - 0.05); fade("#m-k", T.H2 + 0.15); pout("quest", at("H2", 1) + 0.9);
    st("vua", "eo", "ms", T.s1 - 0.1); talk("vua", T.s1, at("s1", 1), "mo", "ms");
    st("hero", "eo", "ms", T.s2 - 0.1); talk("hero", T.s2, at("s2", 1), "mo", "ms");
    st("tt", "eo", "ms", T.s4 - 0.1); talk("tt", T.s4, at("s4", 1), "mo", "ms");
    st("hero", "eo", "ms", T.s6 - 0.1); talk("hero", T.s6, at("s6", 1), "mo", "ms");
    tl.to("#vua", { x: 860, y: 820, duration: 1.0, ease: "power1.out" }, T.s1 - 0.3);
    tl.to("#vua", { opacity: 0, duration: 0.4 }, T.s3);
    tl.to("#tt", { x: 800, y: 820, duration: 1.0, ease: "power1.out" }, T.s4 - 0.3);
    meter("k", 25, T.s2, 0.8);
    meter("k", 50, T.s4, 0.8);
    cam(1.12, T.s5 - 1.6, 1.6, "power1.in"); tl.to("#flash", { opacity: 0.9, duration: 0.06 }, T.s5); tl.to("#flash", { opacity: 0, duration: 0.6 }, T.s5 + 0.06); shake("#art", T.s5, 14, 16); cam(1.0, T.s5 + 0.1, 0.8, "power2.out"); meter("k", 100, T.s5, 0.8, "#ff3b3b"); tl.to("#rage", { opacity: 0.3, duration: 0.08, yoyo: true, repeat: 3 }, T.s5);

    pin("lesson", T.L - 0.05); fade("#p-lesson-l1", wt("L", "người"), 1, 0.2); fade("#p-lesson-l2", wt("L", "chế"), 1, 0.2); fade("#p-lesson-l3", wt("L", "chiến"), 1, 0.2);
    pout("lesson", at("L", 1) + 0.05); fade("#m-k", at("L", 1), 0, 0.3);
    QUIZ("Q", "QA", "QB", "QC");
    NEXT("X", "Tập", "#hero");
