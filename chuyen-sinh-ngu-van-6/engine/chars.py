"""SVG character templates for the series.

Every character is drawn around its own (0,0) and wrapped as <g id="ID">...</g>.
All characters expose the same face state ids so the timeline helper `st()` works everywhere:
  eyes:  ID-ec (closed) ID-eo (open) ID-eb (big) ID-ex (X eyes)
  mouth: ID-ms (smile) ID-mf (flat) ID-mo (O) ID-mg (wide/sing) ID-md (sad) ID-mk (grit)
  extras: ID-sweat, ID-tears, ID-zzz, ID-arm?, ID-legL/R when the type has them.
The "@" token in the templates is replaced by the character id.
"""

INK = "#5b3a24"


def face(eye_dx=52, eye_y=-26, eye_r=22, mouth_y=46, k=1.0, blush_dx=96, blush_y=28, angry=False, eye_fill="#fff"):
    """Round-face states (closed/open/big/X eyes + 6 mouths) around a given eye/mouth position."""
    e = eye_dx
    r = eye_r
    big = r * 1.35
    my = mouth_y
    s = k
    brows = (f'<path id="@-brows" d="M{-e*1.8:.0f} {eye_y-52:.0f} L{-e*0.35:.0f} {eye_y-24:.0f} M{e*1.8:.0f} {eye_y-52:.0f} L{e*0.35:.0f} {eye_y-24:.0f}" class="ln" stroke-width="9" opacity="0"/>')
    return f'''
  <ellipse cx="{-blush_dx}" cy="{blush_y}" rx="{26*s:.0f}" ry="{16*s:.0f}" fill="#f29c8a" opacity=".75"/><ellipse cx="{blush_dx}" cy="{blush_y}" rx="{26*s:.0f}" ry="{16*s:.0f}" fill="#f29c8a" opacity=".75"/>
  <g id="@-ec"><path d="M{-e-26*s:.0f} {eye_y+2} Q{-e} {eye_y+24*s:.0f} {-e+26*s:.0f} {eye_y+2} M{e-26*s:.0f} {eye_y+2} Q{e} {eye_y+24*s:.0f} {e+26*s:.0f} {eye_y+2}" class="ln" stroke-width="{7*s:.0f}"/></g>
  <g id="@-eo" opacity="0"><circle cx="{-e}" cy="{eye_y}" r="{r}" fill="{eye_fill}" class="ln" stroke-width="{6*s:.0f}"/><circle cx="{e}" cy="{eye_y}" r="{r}" fill="{eye_fill}" class="ln" stroke-width="{6*s:.0f}"/>
    <circle id="@-pl" cx="{-e}" cy="{eye_y}" r="{r*0.42:.1f}" class="ink"/><circle id="@-pr" cx="{e}" cy="{eye_y}" r="{r*0.42:.1f}" class="ink"/></g>
  <g id="@-eb" opacity="0"><circle cx="{-e}" cy="{eye_y-2}" r="{big:.1f}" fill="{eye_fill}" class="ln" stroke-width="{6*s:.0f}"/><circle cx="{e}" cy="{eye_y-2}" r="{big:.1f}" fill="{eye_fill}" class="ln" stroke-width="{6*s:.0f}"/>
    <circle cx="{-e}" cy="{eye_y-2}" r="{5*s:.1f}" class="ink"/><circle cx="{e}" cy="{eye_y-2}" r="{5*s:.1f}" class="ink"/></g>
  <g id="@-ex" opacity="0"><path d="M{-e-18*s:.0f} {eye_y-18*s:.0f} l{36*s:.0f} {36*s:.0f} M{-e+18*s:.0f} {eye_y-18*s:.0f} l{-36*s:.0f} {36*s:.0f} M{e-18*s:.0f} {eye_y-18*s:.0f} l{36*s:.0f} {36*s:.0f} M{e+18*s:.0f} {eye_y-18*s:.0f} l{-36*s:.0f} {36*s:.0f}" class="ln" stroke-width="{7*s:.0f}"/></g>
  {brows}
  <path id="@-ms" d="M{-38*s:.0f} {my} Q{-6*s:.0f} {my+30*s:.0f} {40*s:.0f} {my-8*s:.0f}" class="ln" stroke-width="{7*s:.0f}"/>
  <path id="@-mf" d="M{-32*s:.0f} {my+8*s:.0f} H{32*s:.0f}" class="ln" stroke-width="{7*s:.0f}" opacity="0"/>
  <ellipse id="@-mo" cx="0" cy="{my+10*s:.0f}" rx="{17*s:.0f}" ry="{22*s:.0f}" class="ink" opacity="0"/>
  <ellipse id="@-mg" cx="0" cy="{my+10*s:.0f}" rx="{34*s:.0f}" ry="{30*s:.0f}" fill="#7a2f22" class="ln" stroke-width="{6*s:.0f}" opacity="0"/>
  <path id="@-md" d="M{-34*s:.0f} {my+20*s:.0f} Q0 {my-10*s:.0f} {34*s:.0f} {my+20*s:.0f}" class="ln" stroke-width="{7*s:.0f}" opacity="0"/>
  <path id="@-mk" d="M{-46*s:.0f} {my+4*s:.0f} H{46*s:.0f} M{-30*s:.0f} {my-6*s:.0f} v20 M{-10*s:.0f} {my-6*s:.0f} v20 M{10*s:.0f} {my-6*s:.0f} v20 M{30*s:.0f} {my-6*s:.0f} v20" class="ln" stroke-width="{6*s:.0f}" opacity="0"/>
  <path id="@-sweat" d="M{e*2.2:.0f} {eye_y-60} q-18 30 0 40 q18 -10 0 -40z" fill="#bfe3f5" class="ln" stroke-width="5" opacity="0"/>
  <g id="@-tears" opacity="0"><path d="M{-e-10:.0f} {eye_y+22} q-10 18 0 26 q10 -8 0 -26z" fill="#bfe3f5" class="ln" stroke-width="4"/><path d="M{e+10:.0f} {eye_y+22} q-10 18 0 26 q10 -8 0 -26z" fill="#bfe3f5" class="ln" stroke-width="4"/></g>'''


ZZZ = '''<g id="@-zzz" opacity="0"><text x="130" y="-120" class="t-nun" font-size="52" fill="#5b3a24">z</text><text x="170" y="-170" class="t-nun" font-size="68" fill="#5b3a24">Z</text><text x="220" y="-230" class="t-nun" font-size="86" fill="#5b3a24">Z</text></g>'''

PLAYER = '''<g id="@-you" opacity="0"><path d="M0 -20 L-22 -52 H22 Z" fill="#7fe3ff" class="ln" stroke-width="5"/><text x="0" y="-62" text-anchor="middle" class="t-nun" font-size="30" fill="#7fe3ff" stroke="#243049" stroke-width="7" paint-order="stroke">BẠN</text></g>'''


def tron():
    """Bé Tròn: the cream round hero (the student)."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-60 118 V176" class="ln" stroke-width="16"/></g><g id="@-legR"><path d="M60 118 V176" class="ln" stroke-width="16"/></g>
  <ellipse id="@-body" cx="0" cy="0" rx="150" ry="135" class="ln" style="fill:#ffe9c2"/>
  <g id="@-armL"><circle cx="-150" cy="50" r="32" fill="#ffe9c2" class="ln" stroke-width="7"/></g><g id="@-armR"><circle cx="150" cy="50" r="32" fill="#ffe9c2" class="ln" stroke-width="7"/></g>
  {face()}
  {ZZZ}
</g>'''


def men():
    """Dế Mèn: chestnut cricket with antennae, wings and big claws."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-70 105 L-105 175 L-70 205" class="ln" stroke-width="14"/></g><g id="@-legR"><path d="M70 105 L105 175 L70 205" class="ln" stroke-width="14"/></g>
  <g id="@-wings"><ellipse cx="-95" cy="-30" rx="62" ry="115" transform="rotate(-24 -95 -30)" fill="#e8c9a0" class="ln" stroke-width="6"/><ellipse cx="95" cy="-30" rx="62" ry="115" transform="rotate(24 95 -30)" fill="#e8c9a0" class="ln" stroke-width="6"/></g>
  <ellipse id="@-body" cx="0" cy="0" rx="150" ry="135" class="ln" style="fill:#c97b45"/>
  <g id="@-ant"><path d="M-45 -118 Q-60 -190 -120 -235" class="ln"/><circle cx="-122" cy="-238" r="13" class="ink"/><path d="M45 -118 Q64 -195 118 -228" class="ln"/><circle cx="120" cy="-231" r="13" class="ink"/></g>
  <g id="@-armL"><path d="M-140 30 Q-205 55 -222 125" class="ln" stroke-width="26"/><path d="M-140 30 Q-205 55 -222 125" style="stroke:#c97b45" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M-258 128 Q-280 212 -222 218 Q-170 212 -186 128 Q-222 158 -258 128 Z" fill="#c97b45" class="ln" stroke-width="7"/></g>
  <g id="@-armR"><path d="M140 30 Q205 55 222 125" class="ln" stroke-width="26"/><path d="M140 30 Q205 55 222 125" style="stroke:#c97b45" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M258 128 Q280 212 222 218 Q170 212 186 128 Q222 158 258 128 Z" fill="#c97b45" class="ln" stroke-width="7"/></g>
  {face()}
  <g transform="translate(0 -300)">{PLAYER}</g>
  <g id="@-aura" opacity="0"><ellipse cx="0" cy="0" rx="210" ry="190" fill="#ff4d4d" opacity=".3"/></g>
  {ZZZ}
</g>'''


def choat():
    """Dế Choắt: tall, thin, pale green cricket with drooping antennae."""
    return f'''<g id="@">
  <path id="@-legs" d="M-50 120 l-40 70 l30 22 M50 120 l40 70 l-30 22" class="ln"/>
  <g id="@-ant"><path d="M-26 -140 Q-60 -240 -130 -205" class="ln"/><path d="M26 -140 Q58 -245 120 -215" class="ln"/></g>
  <ellipse id="@-body" cx="0" cy="0" rx="72" ry="152" class="ln" style="fill:#b8c9a3"/>
  <path d="M-50 40 H50 M-54 82 H54 M-46 124 H46" class="ln" stroke-width="5"/>
  <g id="@-armL"><path d="M-68 10 Q-110 40 -100 90" class="ln" stroke-width="10"/></g><g id="@-armR"><path d="M68 10 Q110 40 100 90" class="ln" stroke-width="10"/></g>
  <g transform="translate(0 -52)">{face(eye_dx=28, eye_y=-12, eye_r=16, mouth_y=26, k=0.62, blush_dx=48, blush_y=2)}</g>
  <path id="@-band" d="M-70 -30 L70 -10" class="ln" stroke-width="20" opacity="0"/>
  <g transform="translate(0 -290)">{PLAYER}</g>
  {ZZZ}
</g>'''


def coc():
    """Chị Cốc: big black bird with orange beak, seen from the front."""
    return f'''<g id="@">
  <g id="@-wingL"><path d="M-110 -170 Q-300 -330 -420 -250 Q-330 -230 -380 -150 Q-260 -170 -220 -100 Q-150 -110 -110 -60 Z" fill="#3b3a45" stroke="#2a2024" stroke-width="8" stroke-linejoin="round"/></g>
  <g id="@-wingR"><path d="M110 -170 Q300 -330 420 -250 Q330 -230 380 -150 Q260 -170 220 -100 Q150 -110 110 -60 Z" fill="#3b3a45" stroke="#2a2024" stroke-width="8" stroke-linejoin="round"/></g>
  <ellipse id="@-body" cx="0" cy="-120" rx="170" ry="130" fill="#3b3a45" stroke="#2a2024" stroke-width="8"/>
  <circle cx="0" cy="0" r="88" fill="#3b3a45" stroke="#2a2024" stroke-width="8"/>
  <g id="@-beak"><path d="M-34 28 L34 28 L0 150 Z" fill="#f08a2c" stroke="#2a2024" stroke-width="8" stroke-linejoin="round"/></g>
  <g id="@-ec"><path d="M-62 -12 Q-40 0 -18 -12 M18 -12 Q40 0 62 -12" stroke="#f7f0e1" stroke-width="8" fill="none" stroke-linecap="round"/></g>
  <g id="@-eo" opacity="0"><circle cx="-40" cy="-14" r="19" fill="#fff" stroke="#2a2024" stroke-width="6"/><circle cx="40" cy="-14" r="19" fill="#fff" stroke="#2a2024" stroke-width="6"/><circle id="@-pl" cx="-36" cy="-8" r="8" fill="#e23b3b"/><circle id="@-pr" cx="36" cy="-8" r="8" fill="#e23b3b"/><path d="M-78 -52 L-18 -34 M78 -52 L18 -34" stroke="#f7f0e1" stroke-width="9" stroke-linecap="round"/></g>
  <g id="@-eb" opacity="0"><circle cx="-40" cy="-14" r="26" fill="#fff" stroke="#2a2024" stroke-width="6"/><circle cx="40" cy="-14" r="26" fill="#fff" stroke="#2a2024" stroke-width="6"/><circle cx="-40" cy="-14" r="6" fill="#2a2024"/><circle cx="40" cy="-14" r="6" fill="#2a2024"/></g>
  <g id="@-ex" opacity="0"><path d="M-58 -32 l36 36 M-22 -32 l-36 36 M22 -32 l36 36 M58 -32 l-36 36" stroke="#f7f0e1" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <g id="@-ms" opacity="0"></g><g id="@-mf" opacity="0"></g><g id="@-mo" opacity="0"></g><g id="@-mg" opacity="0"></g><g id="@-md" opacity="0"></g><g id="@-mk" opacity="0"></g>
  <g id="@-vein" opacity="0"><path d="M60 -70 l14 -16 l8 16 l14 -16" stroke="#ff4d4d" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path id="@-sweat" d="M0 0" opacity="0"/><g id="@-tears" opacity="0"></g><g id="@-zzz" opacity="0"></g>
  <g transform="translate(0 -360)">{PLAYER}</g>
</g>'''


def girl():
    """Cô bé bán diêm: bare head, shawl, blue dress, bare feet, matchbox."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-40 290 V350" class="ln" stroke-width="16"/><ellipse cx="-40" cy="356" rx="22" ry="12" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <g id="@-legR"><path d="M40 290 V350" class="ln" stroke-width="16"/><ellipse cx="40" cy="356" rx="22" ry="12" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <path id="@-body" d="M-80 100 L-130 300 H130 L80 100 Z" class="ln" style="fill:#7a8fb8"/>
  <path d="M-100 104 Q0 170 100 104 L70 190 Q0 220 -70 190 Z" class="ln" style="fill:#c4572f"/>
  <g id="@-armL"><path d="M-84 120 Q-130 170 -100 230" class="ln" stroke-width="16"/><circle cx="-100" cy="236" r="16" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <g id="@-armR"><path d="M84 120 Q130 170 108 226" class="ln" stroke-width="16"/><rect x="92" y="216" width="40" height="26" rx="4" fill="#d8b06a" class="ln" stroke-width="5"/><circle cx="104" cy="236" r="12" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <circle cx="0" cy="0" r="125" class="ln" style="fill:#ffe3cc"/>
  <path d="M-128 -4 Q-146 -150 0 -148 Q146 -150 128 -4 Q92 -96 0 -90 Q-92 -96 -128 -4 Z" class="ln" style="fill:#6b4a34" stroke-width="7"/>
  {face()}
  <g transform="translate(0 -170)">{PLAYER}</g>
  {ZZZ}
</g>'''


def grandma():
    """Bà nội: white hair bun, soft glow, lilac dress."""
    return f'''<g id="@">
  <ellipse id="@-glow" cx="0" cy="150" rx="260" ry="320" fill="#fff3c4" opacity="0"/>
  <g id="@-legL"><path d="M-40 290 V350" class="ln" stroke-width="16"/></g><g id="@-legR"><path d="M40 290 V350" class="ln" stroke-width="16"/></g>
  <path id="@-body" d="M-90 100 L-150 310 H150 L90 100 Z" class="ln" style="fill:#b99ad6"/>
  <path d="M-60 150 H60 L80 310 H-80 Z" class="ln" style="fill:#f4e9ff" stroke-width="6"/>
  <g id="@-armL"><path d="M-92 120 Q-150 170 -120 236" class="ln" stroke-width="18"/><circle cx="-120" cy="242" r="17" fill="#f1d7bf" class="ln" stroke-width="5"/></g>
  <g id="@-armR"><path d="M92 120 Q150 170 120 236" class="ln" stroke-width="18"/><circle cx="120" cy="242" r="17" fill="#f1d7bf" class="ln" stroke-width="5"/></g>
  <circle cx="0" cy="-150" r="52" fill="#f6f6f6" class="ln" stroke-width="7"/>
  <circle cx="0" cy="0" r="122" class="ln" style="fill:#f1d7bf"/>
  <path d="M-124 -6 Q-140 -140 0 -140 Q140 -140 124 -6 Q90 -86 0 -80 Q-90 -86 -124 -6 Z" class="ln" style="fill:#f6f6f6" stroke-width="7"/>
  {face()}
  <g transform="translate(0 -230)">{PLAYER}</g>
  {ZZZ}
</g>'''


def walker():
    """Người qua đường: hat, scarf and a thick winter coat; walks past."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-44 380 V470" class="ln" stroke-width="22"/><ellipse cx="-52" cy="478" rx="34" ry="14" fill="#2a2a38" class="ln" stroke-width="5"/></g>
  <g id="@-legR"><path d="M44 380 V470" class="ln" stroke-width="22"/><ellipse cx="52" cy="478" rx="34" ry="14" fill="#2a2a38" class="ln" stroke-width="5"/></g>
  <path id="@-body" d="M-100 100 Q-120 260 -110 400 H110 Q120 260 100 100 Z" class="ln" style="fill:#3b4a6b"/>
  <path d="M0 110 V400" class="ln" stroke-width="5"/>
  <g id="@-armL"><path d="M-98 130 Q-140 230 -112 320" class="ln" stroke-width="22"/></g>
  <g id="@-armR"><path d="M98 130 Q140 230 112 320" class="ln" stroke-width="22"/></g>
  <circle cx="0" cy="0" r="112" class="ln" style="fill:#f0d0b0"/>
  <path d="M-150 -60 H150" class="ln" stroke-width="10"/><path d="M-96 -52 Q-90 -190 0 -190 Q90 -190 96 -52 Z" class="ln" style="fill:#2a2a38" stroke-width="7"/>
  <path d="M-112 96 Q0 150 112 96 L104 140 Q0 190 -104 140 Z" class="ln" style="fill:#d24a4a" stroke-width="7"/>
  {face(eye_dx=46, eye_y=-14, eye_r=19, mouth_y=44, k=0.9, blush_dx=84, blush_y=24)}
  <g transform="translate(0 -230)">{PLAYER}</g>
  {ZZZ}
</g>'''


def viewer():
    """Người ngắm bình minh: straw hat, light jacket, one hand shading the eyes."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-44 380 V470" class="ln" stroke-width="22"/><ellipse cx="-52" cy="478" rx="34" ry="14" fill="#8a5a34" class="ln" stroke-width="5"/></g>
  <g id="@-legR"><path d="M44 380 V470" class="ln" stroke-width="22"/><ellipse cx="52" cy="478" rx="34" ry="14" fill="#8a5a34" class="ln" stroke-width="5"/></g>
  <path id="@-body" d="M-100 100 Q-120 260 -110 400 H110 Q120 260 100 100 Z" class="ln" style="fill:#e9d9a8"/>
  <path d="M0 110 V400" class="ln" stroke-width="5"/>
  <g id="@-armL"><path d="M-98 130 Q-140 230 -112 320" class="ln" stroke-width="22"/></g>
  <g id="@-armR"><path d="M98 130 Q140 230 112 320" class="ln" stroke-width="22"/></g>
  <circle cx="0" cy="0" r="112" class="ln" style="fill:#f0d0b0"/>
  <ellipse cx="0" cy="-70" rx="170" ry="34" class="ln" style="fill:#e8c46a" stroke-width="7"/><path d="M-90 -72 Q-84 -170 0 -170 Q84 -170 90 -72 Z" class="ln" style="fill:#f1d27c" stroke-width="7"/><path d="M-92 -84 H92" class="ln" style="stroke:#c4572f" stroke-width="12"/>
  {face(eye_dx=46, eye_y=-14, eye_r=19, mouth_y=44, k=0.9, blush_dx=84, blush_y=24)}
  <g transform="translate(0 -230)">{PLAYER}</g>
  {ZZZ}
</g>'''


def mother():
    """Chị Châu Hòa Mãn: headscarf, baby carried on her back, shoulder pole with two buckets."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-44 380 V470" class="ln" stroke-width="22"/><ellipse cx="-50" cy="478" rx="32" ry="13" fill="#8a5a34" class="ln" stroke-width="5"/></g>
  <g id="@-legR"><path d="M44 380 V470" class="ln" stroke-width="22"/><ellipse cx="50" cy="478" rx="32" ry="13" fill="#8a5a34" class="ln" stroke-width="5"/></g>
  <circle cx="-120" cy="190" r="58" class="ln" style="fill:#ffe3cc"/><path d="M-160 178 q16 14 32 0 M-110 178 q16 14 32 0" class="ln" stroke-width="5"/><path d="M-130 216 q12 10 24 0" class="ln" stroke-width="5"/>
  <path id="@-body" d="M-100 100 Q-120 260 -110 400 H110 Q120 260 100 100 Z" class="ln" style="fill:#d9776a"/>
  <path d="M-108 330 H108" class="ln" stroke-width="5"/>
  <g id="@-pole"><path d="M-300 118 H300" class="ln" stroke-width="12"/><path d="M-290 118 V300 M290 118 V300" class="ln" stroke-width="4"/><path d="M-340 300 H-240 L-252 380 H-328 Z" fill="#c9a36a" class="ln" stroke-width="6"/><path d="M240 300 H340 L328 380 H252 Z" fill="#c9a36a" class="ln" stroke-width="6"/></g>
  <g id="@-armL"><path d="M-98 130 Q-140 230 -112 320" class="ln" stroke-width="22"/></g>
  <g id="@-armR"><path d="M98 130 Q140 230 112 320" class="ln" stroke-width="22"/></g>
  <circle cx="0" cy="0" r="112" class="ln" style="fill:#f4d2b6"/>
  <path d="M-116 -20 Q-112 -150 0 -150 Q112 -150 116 -20 Q86 -86 0 -80 Q-86 -86 -116 -20 Z" class="ln" style="fill:#4f6fb0" stroke-width="7"/><path d="M-112 -20 q-40 30 -26 70 q30 -10 40 -40 Z" class="ln" style="fill:#4f6fb0" stroke-width="6"/>
  {face(eye_dx=46, eye_y=-10, eye_r=19, mouth_y=44, k=0.9, blush_dx=84, blush_y=24)}
  <g transform="translate(0 -230)">{PLAYER}</g>
  {ZZZ}
</g>'''


def giong():
    """Thánh Gióng: a small boy with a topknot; armor group appears when he grows into the warrior."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-36 290 V350" class="ln" stroke-width="18"/><ellipse cx="-36" cy="356" rx="22" ry="12" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <g id="@-legR"><path d="M36 290 V350" class="ln" stroke-width="18"/><ellipse cx="36" cy="356" rx="22" ry="12" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <path id="@-body" d="M-76 100 L-100 300 H100 L76 100 Z" class="ln" style="fill:#e8c46a"/>
  <g id="@-armL"><path d="M-80 120 Q-130 170 -104 230" class="ln" stroke-width="16"/><circle cx="-104" cy="236" r="16" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <g id="@-armR"><path d="M80 120 Q130 170 104 230" class="ln" stroke-width="16"/><circle cx="104" cy="236" r="16" fill="#ffd9bf" class="ln" stroke-width="5"/></g>
  <circle cx="0" cy="0" r="118" class="ln" style="fill:#ffe3cc"/>
  <circle cx="0" cy="-128" r="34" class="ln" style="fill:#3a2616"/><path d="M-120 -20 Q-122 -110 0 -112 Q122 -110 120 -20 Q80 -80 0 -76 Q-80 -80 -120 -20 Z" class="ln" style="fill:#3a2616" stroke-width="7"/>
  {face()}
  <g id="@-armor" opacity="0"><path d="M-104 -66 Q0 -150 104 -66 L90 -30 Q0 -90 -90 -30 Z" fill="#9aa4b4" class="ln" stroke-width="7"/><path d="M-84 110 H84 L72 250 H-72 Z" fill="#aab4c4" class="ln" stroke-width="7"/><circle cx="0" cy="170" r="22" fill="#7a8494" class="ln" stroke-width="5"/></g>
  <g transform="translate(0 -190)">{PLAYER}</g>
  {ZZZ}
</g>'''


def ngua():
    """Ngựa sắt: a grey iron horse seen from the front, red mane, nostrils that can breathe fire."""
    return f'''<g id="@">
  <g id="@-legL"><path d="M-60 120 V290 M-20 120 V290" class="ln" stroke-width="24"/></g><g id="@-legR"><path d="M20 120 V290 M60 120 V290" class="ln" stroke-width="24"/></g>
  <ellipse id="@-body" cx="0" cy="40" rx="130" ry="130" class="ln" style="fill:#8f98a8"/>
  <path d="M-70 -110 L-90 -190 L-30 -130 Z M70 -110 L90 -190 L30 -130 Z" class="ln" style="fill:#8f98a8" stroke-width="7"/>
  <path d="M-30 -150 Q0 -230 30 -150 Q60 -120 40 -40 H-40 Q-60 -120 -30 -150 Z" fill="#d24a4a" class="ln" stroke-width="7"/>
  <ellipse cx="0" cy="-10" rx="92" ry="110" class="ln" style="fill:#aab2c0"/>
  <ellipse cx="0" cy="70" rx="56" ry="40" class="ln" style="fill:#8f98a8"/><circle cx="-20" cy="72" r="7" class="ink"/><circle cx="20" cy="72" r="7" class="ink"/>
  <g id="@-fire" opacity="0"><path d="M-30 100 q-30 50 -10 90 q30 -20 20 -60 Z M30 100 q30 50 10 90 q-30 -20 -20 -60 Z" fill="#ff9a2e" stroke="#5b3a24" stroke-width="5"/></g>
  {face(eye_dx=34, eye_y=-40, eye_r=17, mouth_y=30, k=0.6, blush_dx=70, blush_y=-8)}
  <g transform="translate(0 -250)">{PLAYER}</g>
  {ZZZ}
</g>'''


def giac():
    """Giặc Ân: a soldier, red helmet and dark armor (walker with other colors)."""
    return walker().replace("#3b4a6b", "#5a2a3a").replace("#2a2a38", "#8a1f1f").replace("#d24a4a", "#c9a36a")


def _variant(base, *pairs):
    def f():
        x = base()
        for a, b in pairs: x = x.replace(a, b)
        return x
    return f

def _mk_variants():
    return {
        "sontinh": _variant(viewer, ("#e9d9a8", "#5f8a4e"), ("#f1d27c", "#6b4a2a"), ("#e8c46a", "#5a3a1f"), ("#c4572f", "#d8c27a")),
        "thuytinh": _variant(walker, ("#3b4a6b", "#2f6fa8"), ("#2a2a38", "#1d4f7a"), ("#d24a4a", "#7fd4e8")),
        "vua": _variant(viewer, ("#e9d9a8", "#b8322f"), ("#f1d27c", "#ffd84d"), ("#e8c46a", "#e0a82a"), ("#c4572f", "#ffd84d")),
        "sanh": _variant(giong, ("#e8c46a", "#5f8a4e")),
        "lythong": _variant(walker, ("#3b4a6b", "#8a5a34"), ("#2a2a38", "#3b2a1a"), ("#d24a4a", "#c9a36a")),
        "congchua": _variant(girl, ("#7a8fb8", "#e86a9a"), ("#c4572f", "#ffd84d"), ("#6b4a34", "#2a1a14")),
        "chan": _variant(men, ("#c97b45", "#4a7a3a"), ("#e8c9a0", "#2f5a2a")),
    }


TYPES = {"tron": tron, "men": men, "choat": choat, "coc": coc, "girl": girl, "grandma": grandma, "walker": walker, "viewer": viewer, "mother": mother, "giong": giong, "ngua": ngua, "giac": giac}
TYPES.update(_mk_variants())


def render(char_type, char_id):
    """Wrap every character as <g id=ID><g id=ID-r>...</g></g>: move/scale ID, rotate ID-r around a local pivot."""
    svg = TYPES[char_type]()
    assert svg.startswith('<g id="@">') and svg.rstrip().endswith("</g>")
    svg = svg.replace('<g id="@">', '<g id="@"><g id="@-r">', 1).rstrip() + "</g>"
    return svg.replace("@", char_id)
