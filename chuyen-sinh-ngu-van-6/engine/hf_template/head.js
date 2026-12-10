    /* ---------- pivots & initial state ---------- */
    O("#hero-armL", -90, 120); O("#hero-armR", 90, 120); O("#hero-r", 0, 300);
    O("#girl-armL", -90, 120); O("#girl-armR", 90, 120); O("#girl-r", 0, 300);
    O("#stove", 0, 0); O("#goose", 0, 0); O("#tree", 0, 0); O("#flame", 0, 0); O("#sstar", 0, 0);
    O("#bop", 0, 0); O("#next", 420, 850); O("#art", 700, 700);
    S("#hero", { opacity: 0, scale: 0.2 }, 0);
    st("hero", "eo", "ms", 0);
    S("#m-k", { opacity: 0 }, 0);
    const cam = (s, t, d = 0.4, ease = "power2.out") => tl.to("#art", { scale: s, duration: d, ease }, t);
    if (document.getElementById("sf0")) for (let i = 0; i < 30; i++) tl.fromTo("#sf" + i, { y: 0 }, { y: 2100, duration: 7 + (i % 5), ease: "none", repeat: Math.ceil(TOTAL / 7), immediateRender: false }, 0);
    const MORPH = (L, scale) => {
        S("#tron-zzz", { opacity: 1 }, 0);
        tl.to("#tron-zzz text", { y: -30, opacity: 0.25, duration: 0.5, stagger: 0.1, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0);
        S("#p-alert", { opacity: 1, y: 0 }, 0); shake("#p-alert", 0.02, 12, 5);
        pout("alert", at(L, 1) + 0.15);
        S("#tron-zzz", { opacity: 0 }, at(L, 1) - 0.4);
        const morph = at(L, 1) + 0.55;
        st("tron", "eb", "mo", morph - 0.35); tl.to("#tron", { scale: 0.72, duration: 0.14, yoyo: true, repeat: 1 }, morph - 0.35);
        tl.to("#tron", { opacity: 0, scale: 0.15, duration: 0.2, ease: "power2.in" }, morph);
        tl.to("#hero", { opacity: 1, scale: scale, duration: 0.55, ease: "elastic.out(1,0.45)" }, morph + 0.05);
        st("hero", "eb", "mo", morph); st("hero", "eo", "ms", morph + 1.0);
        S("#hero-you", { opacity: 1 }, morph + 0.35); S("#hero-you", { opacity: 0 }, morph + 2.8);
        return morph;
    };
    const QUIZ = (a, b, c, d, e) => {
        tl.to("#dim", { opacity: 0.65, duration: 0.4 }, T[a] - 0.2);
        fade("#quiz", T[a] - 0.02, 1, 0.3);
        fade("#q-A", T[b] - 0.05, 1, 0.2); fade("#q-B", T[c] - 0.05, 1, 0.2); fade("#q-C", T[d] - 0.05, 1, 0.2);
        fade("#quiz", at(d, 1) + 0.45, 0, 0.3);
    };
    const NEXT = (L, kw, hide) => {
        S("#next", { opacity: 0, scale: 0.2 }, 0);
        tl.to(hide, { opacity: 0, duration: 0.3 }, T[L] - 0.1); tl.to("#dim", { opacity: 0.8, duration: 0.4 }, T[L] - 0.1);
        tl.to("#next", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, wt(L, kw));
        tl.to("#follow", { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(3)" }, at(L, 1) - 1.3);
        tl.to("#follow", { scale: 1.08, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, at(L, 1) - 0.8);
    };
    const vis = (id, x, y, t, t1, s = 0.9) => { S("#" + id, { x, y, scale: 0.2 }, 0); tl.to("#" + id, { opacity: 1, scale: s, duration: 0.5, ease: "back.out(2)" }, t); fade("#" + id, t1, 0, 0.3); };
    const match = (x, y, t, t1) => { S("#flame", { x, y, scale: 0.9 }, 0); tl.to("#flame", { opacity: 1, duration: 0.15 }, t); tl.to("#flame", { scale: 1.05, duration: 0.12, yoyo: true, repeat: Math.max(1, Math.round((t1 - t) / 0.24)) }, t); fade("#flame", t1, 0, 0.2); };
