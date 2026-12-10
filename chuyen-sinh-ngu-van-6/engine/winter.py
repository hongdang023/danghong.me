"""Winter-night background and vision props for Màn 2 (Cô bé bán diêm)."""

BG_WINTER = '''
<g id="bg">
  <rect x="0" y="0" width="1080" height="1920" fill="#2e3a63"/>
  <rect x="0" y="0" width="1080" height="700" fill="#3a4878" opacity=".55"/>
  <circle cx="860" cy="560" r="64" fill="#fff4cf" stroke="#5b3a24" stroke-width="7"/>
  <g class="ln" fill="#1f2744" stroke-width="7">
    <path d="M0 1010 V780 L120 690 L240 780 V1010 Z"/><path d="M200 1010 V820 H400 V1010 Z"/><path d="M380 1010 V730 L500 650 L620 730 V1010 Z"/>
    <path d="M600 1010 V840 H820 V1010 Z"/><path d="M800 1010 V760 L930 680 L1060 760 V1010 Z"/>
  </g>
  <g fill="#ffd36b" stroke="#5b3a24" stroke-width="5">
    <rect x="60" y="820" width="50" height="60"/><rect x="450" y="780" width="50" height="60"/><rect x="900" y="800" width="50" height="60"/><rect x="660" y="880" width="60" height="50"/><rect x="260" y="870" width="50" height="50"/>
  </g>
  <path d="M0 1010 Q270 980 540 1010 T1080 1000 L1080 1920 L0 1920 Z" fill="#e6edf8" stroke="#5b3a24" stroke-width="8" stroke-linejoin="round"/>
  <path d="M0 1180 Q300 1130 600 1180 T1080 1160 L1080 1920 L0 1920 Z" fill="#cdd8ec" stroke="#5b3a24" stroke-width="8" stroke-linejoin="round"/>
  <g class="ln" stroke-width="9"><path d="M980 1010 V820"/><circle cx="980" cy="800" r="26" fill="#ffd36b"/></g>
</g>'''

PROPS = '''
<g id="winter-props">
  <ellipse id="mound" cx="760" cy="1060" rx="170" ry="46" fill="#ffffff" stroke="#5b3a24" stroke-width="7" opacity="0"/>
  <circle id="bigglow" cx="540" cy="700" r="520" fill="#fff6d0" opacity="0"/>
  <g id="stove" opacity="0"><circle cx="0" cy="0" r="250" fill="#ffb347" opacity=".25"/><rect x="-40" y="-240" width="80" height="120" class="ln" style="fill:#5a4a4a"/>
    <rect x="-150" y="-130" width="300" height="250" rx="20" class="ln" style="fill:#7a686c"/><rect x="-100" y="-60" width="200" height="130" rx="14" class="ln" style="fill:#2a1f1a"/>
    <path d="M-60 60 Q-70 -10 -20 -30 Q-30 10 0 20 Q10 -40 40 -50 Q70 0 60 60 Z" fill="#ff9a2e" stroke="#5b3a24" stroke-width="5"/><path d="M-26 60 Q-30 20 0 6 Q26 22 24 60 Z" fill="#ffd84d"/></g>
  <g id="goose" opacity="0"><circle cx="0" cy="0" r="250" fill="#ffb347" opacity=".2"/><rect x="-240" y="70" width="480" height="34" rx="8" class="ln" style="fill:#8a5a34"/><path d="M-190 104 V190 M190 104 V190" class="ln"/>
    <ellipse cx="0" cy="62" rx="170" ry="30" class="ln" style="fill:#fff7e8"/><ellipse cx="0" cy="-10" rx="125" ry="80" class="ln" style="fill:#c4723a"/>
    <path d="M-90 40 l-26 34 M90 40 l26 34" class="ln" stroke-width="12"/><path d="M-50 -40 Q-20 -70 20 -44 M-60 0 Q0 20 60 -4" class="ln" stroke-width="6" style="stroke:#8a4a1e"/>
    <path d="M-40 -120 q-14 -30 0 -50 M10 -128 q-14 -30 0 -54 M60 -118 q-14 -30 0 -50" class="ln" stroke-width="6" style="stroke:#ffffff;opacity:.8"/></g>
  <g id="tree" opacity="0"><circle cx="0" cy="0" r="300" fill="#ffd84d" opacity=".18"/><rect x="-24" y="150" width="48" height="70" class="ln" style="fill:#6b4a2a"/>
    <polygon points="0,-190 -110,-60 110,-60" class="ln" style="fill:#4f9a5a"/><polygon points="0,-120 -150,40 150,40" class="ln" style="fill:#4f9a5a"/><polygon points="0,-50 -190,150 190,150" class="ln" style="fill:#4f9a5a"/>
    <polygon id="tstar" points="0,-250 14,-216 50,-214 22,-192 32,-156 0,-176 -32,-156 -22,-192 -50,-214 -14,-216" fill="#ffd84d" stroke="#5b3a24" stroke-width="5" stroke-linejoin="round"/>
    <g id="tree-lights" fill="#ffe27a" stroke="#5b3a24" stroke-width="4"><circle cx="-60" cy="-70" r="11"/><circle cx="50" cy="-90" r="11"/><circle cx="-100" cy="20" r="11"/><circle cx="20" cy="10" r="11"/><circle cx="110" cy="30" r="11"/><circle cx="-140" cy="110" r="11"/><circle cx="-30" cy="100" r="11"/><circle cx="80" cy="120" r="11"/><circle cx="150" cy="130" r="11"/></g>
    <g fill="#e23b3b" stroke="#5b3a24" stroke-width="4"><circle cx="-20" cy="-30" r="9"/><circle cx="70" cy="60" r="9"/><circle cx="-80" cy="70" r="9"/></g></g>
  <g id="sstar" opacity="0"><path d="M0 0 L-300 -130" stroke="#fff6c8" stroke-width="12" stroke-linecap="round" opacity=".8"/>
    <polygon points="0,-34 10,-10 36,-8 16,10 22,36 0,22 -22,36 -16,10 -36,-8 -10,-10" fill="#fff6c8" stroke="#5b3a24" stroke-width="5" stroke-linejoin="round"/></g>
  <g id="flame" opacity="0"><circle cx="0" cy="-20" r="90" fill="#ffb347" opacity=".35"/><path d="M0 -62 C26 -28 30 8 0 26 C-30 8 -26 -28 0 -62Z" fill="#ff9a2e" stroke="#5b3a24" stroke-width="5"/><path d="M0 -28 C10 -10 12 6 0 14 C-12 6 -10 -10 0 -28Z" fill="#ffe27a"/></g>
  <g id="flames2" opacity="0"><g id="fl1"><path d="M0 -50 C22 -22 26 6 0 22 C-26 6 -22 -22 0 -50Z" fill="#ff9a2e" stroke="#5b3a24" stroke-width="5"/></g>
    <g id="fl2"><path d="M0 -50 C22 -22 26 6 0 22 C-26 6 -22 -22 0 -50Z" fill="#ffb347" stroke="#5b3a24" stroke-width="5"/></g>
    <g id="fl3"><path d="M0 -50 C22 -22 26 6 0 22 C-26 6 -22 -22 0 -50Z" fill="#ff9a2e" stroke="#5b3a24" stroke-width="5"/></g>
    <g id="fl4"><path d="M0 -50 C22 -22 26 6 0 22 C-26 6 -22 -22 0 -50Z" fill="#ffd84d" stroke="#5b3a24" stroke-width="5"/></g></g>
  <g id="snow" fill="#ffffff" opacity=".9">__FLAKES__</g>
</g>'''

import random
_r = random.Random(7)
FLAKES = "".join(f'<circle id="sf{i}" cx="{_r.randint(10,1070)}" cy="{_r.randint(-200,1900)}" r="{_r.choice([4,5,6,8])}"/>' for i in range(30))
PROPS = PROPS.replace("__FLAKES__", FLAKES)
