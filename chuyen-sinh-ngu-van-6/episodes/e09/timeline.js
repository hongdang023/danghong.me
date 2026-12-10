    const morph = MORPH("i1", 0.7);
    O("#hero-armL", -80, 120); O("#hero-armR", 80, 120); O("#ba-armL", -92, 120); O("#ba-armR", 92, 120); O("#ngua-fire", 0, 100);
    S("#m-k-fill", { attr: { width: 20 } }, 0);
    /* i2 */
    pin("quest", T.i2 - 0.05); fade("#m-k", T.i2 + 0.15); pout("quest", at("i2", 1) + 0.9);
    st("hero", "ec", "mf", T.i2);
    /* i3: Mother brings the news */
    move("ba", 880, 820, T.i3 - 0.9, 0.8);
    st("ba", "eo", "ms", T.i3 - 0.1); talk("ba", T.i3, at("i3", 1), "mo", "ms");
    ["giac1", "giac2"].forEach((g, i) => tl.to("#" + g, { x: 140 + i * 130, duration: 1.6, ease: "power1.out" }, T.i3 + 0.8 + i * 0.3));
    tl.to("#dim", { opacity: 0.25, duration: 1.0 }, T.i3 + 1.0); meter("k", 30, T.i3 + 1.0, 0.8);
    /* i4: his first words */
    st("hero", "eb", "mo", T.i4 - 0.15); talk("hero", T.i4, at("i4", 1), "mo", "ms");
    tl.to("#hero", { scale: 0.8, duration: 0.3, yoyo: true, repeat: 1, ease: "back.out(2)" }, T.i4);
    tl.to("#ba", { x: 1100, duration: 0.5 }, T.i4); fade("#ba", T.i4 + 0.8, 0, 0.4);
    meter("k", 45, T.i4, 0.6);
    /* i5: asks for iron horse, sword and armor. Build-up */
    st("hero", "eo", "mf", T.i5 - 0.05); talk("hero", T.i5, at("i5", 1), "mg", "ms");
    tl.to("#hero-armR", { rotation: -50, duration: 0.3, ease: "back.out(2)" }, T.i5 + 1.2);
    meter("k", 70, T.i5 + 0.5, 1.4);
    cam(1.1, at("i5", 1) - 0.5, 2.6, "power1.in");
    tl.to("#rage", { opacity: 0.2, duration: 1.8 }, at("i5", 1));
    /* i6: THE GROWTH (peak): flash, shake, he rises to a warrior, the iron horse lands */
    const g0 = T.i6 + 0.3;
    tl.to("#flash", { opacity: 0.95, duration: 0.06 }, g0); tl.to("#flash", { opacity: 0, duration: 0.6 }, g0 + 0.06);
    shake("#art", g0, 14, 22);
    tl.to("#hero", { scale: 1.35, y: 780, duration: 1.2, ease: "elastic.out(1,0.5)" }, g0);
    S("#hero-armor", { opacity: 1 }, g0 + 0.2); st("hero", "eo", "mg", g0);
    tl.to("#ngua", { x: 230, y: 900, scale: 0.85, duration: 0.5, ease: "power3.in" }, g0 + 0.5); S("#ngua-fire", { opacity: 1 }, g0 + 1.2);
    meter("k", 100, g0, 1.0, "#ff3b3b");
    talk("hero", g0, g0, "mg", "mg");
    cam(1.0, g0 + 0.1, 1.2, "power2.out");
    /* i7: the battle: swings his iron staff, soldiers flung away */
    talk("hero", T.i7, at("i7", 1), "mo", "mg");
    tl.to("#hero-armR", { rotation: -110, duration: 0.25, ease: "power2.in" }, T.i7 + 0.4); tl.to("#hero-armR", { rotation: 40, duration: 0.2, ease: "power4.in" }, T.i7 + 0.7);
    tl.to("#flash", { opacity: 0.8, duration: 0.05 }, T.i7 + 0.9); tl.to("#flash", { opacity: 0, duration: 0.5 }, T.i7 + 0.95);
    shake("#art", T.i7 + 0.9, 18, 12);
    ["giac1", "giac2"].forEach((g, i) => tl.to("#" + g, { x: -500, rotation: -90, y: 700, duration: 0.5, ease: "power2.in" }, T.i7 + 0.95 + i * 0.1));
    tl.to("#rage", { opacity: 0, duration: 0.8 }, T.i7 + 1.0);
    /* i8: victory, he takes off his armor and flies to heaven */
    S("#hero-armor", { opacity: 0 }, at("i8", 0.35));
    tl.to("#hero", { y: -500, scale: 0.7, duration: 1.8, ease: "power1.in" }, at("i8", 0.4)); tl.to("#ngua", { y: -450, duration: 1.8, ease: "power1.in" }, at("i8", 0.45));
    tl.to("#dim", { opacity: 0.0, duration: 0.5 }, T.i8); fade("#m-k", at("i8", 1), 0, 0.3);
    /* i9 lesson, i10-13 quiz, i14 next */
    pin("lesson", T.i9 - 0.05);
    fade("#p-lesson-l1", wt("i9", "người"), 1, 0.2); fade("#p-lesson-l2", wt("i9", "đánh"), 1, 0.2); fade("#p-lesson-l3", wt("i9", "không"), 1, 0.2);
    pout("lesson", at("i9", 1) + 0.05);
    QUIZ("i10", "i11", "i12", "i13");
    NEXT("i14", "Tập", "#hero");
