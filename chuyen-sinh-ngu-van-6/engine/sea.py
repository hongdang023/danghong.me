"""Seaside dawn background for Màn 3 (Cô Tô)."""

BG_SEA = '''
<g id="bg">
  <rect x="0" y="0" width="1080" height="960" fill="#9aa4ba"/>
  <rect id="sky2" x="0" y="0" width="1080" height="960" fill="#ffb7a3" opacity="0"/>
  <rect id="sky3" x="0" y="0" width="1080" height="960" fill="#ffe29c" opacity="0"/>
  <g id="clouds" class="ln" fill="#ffffff" stroke-width="6" opacity=".9">
    <path d="M90 560 q-10 -46 42 -48 q14 -42 66 -18 q52 -14 56 38 q38 4 24 38 h-180 q-26 -2 -8 -10z"/>
    <path d="M700 430 q-8 -38 34 -40 q12 -36 54 -16 q44 -10 48 30 q30 4 18 30 h-150 q-22 -2 -4 -4z"/>
  </g>
  <circle id="sglow" cx="540" cy="900" r="420" fill="#fff0b0" opacity="0"/>
  <g id="sun"><circle cx="540" cy="1010" r="124" fill="#ff8a52" stroke="#5b3a24" stroke-width="8"/><circle cx="540" cy="1010" r="92" fill="#ff9d63"/></g>
  <path d="M0 960 H1080 V1150 H0 Z" fill="#6fb0cf" stroke="#5b3a24" stroke-width="8"/>
  <g id="reflect" opacity="0" stroke="#fff0b0" stroke-width="12" stroke-linecap="round"><path d="M460 1000 H620"/><path d="M490 1040 H590"/><path d="M510 1080 H570"/></g>
  <g class="ln" style="stroke:#e9f6ff" stroke-width="7">
    <path id="wv1" d="M60 1010 q40 -22 80 0 t80 0 M620 1030 q40 -22 80 0 t80 0"/>
    <path id="wv2" d="M240 1070 q40 -22 80 0 t80 0 M820 1090 q40 -22 80 0 t80 0"/>
    <path id="wv3" d="M-20 1120 q40 -22 80 0 t80 0 M460 1120 q40 -22 80 0 t80 0"/>
  </g>
  <path d="M0 1150 Q270 1120 540 1150 T1080 1140 L1080 1920 L0 1920 Z" fill="#f3e3b8" stroke="#5b3a24" stroke-width="8" stroke-linejoin="round"/>
  <path d="M0 1300 Q300 1250 600 1300 T1080 1280 L1080 1920 L0 1920 Z" fill="#ead29a" stroke="#5b3a24" stroke-width="8" stroke-linejoin="round"/>
</g>'''

def senses():
    labels = [("MẮT", 190), ("TAI", 365), ("MŨI", 540), ("VỊ", 715), ("DA", 890)]
    out = ""
    for i, (t, x) in enumerate(labels, 1):
        out += (f'<g id="sn{i}" opacity="0"><rect x="{x-62}" y="318" width="124" height="52" rx="26" fill="#fff7e8" stroke="#5b3a24" stroke-width="5"/>'
                f'<text x="{x}" y="355" text-anchor="middle" class="t-nun" font-size="30" fill="#5b3a24">{t}</text></g>')
    return out
