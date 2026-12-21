// Animated inline SVG illustrations for every exercise in the 12-week program.
// Uses CSS custom properties from styles.css so dark & light modes look crisp.

const WRAP_START = (label) => `<svg viewBox="0 0 240 160" class="ex-svg" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="240" height="160" rx="14" class="svg-bg"/>
  <line x1="20" y1="138" x2="220" y2="138" class="svg-floor"/>`;

const WRAP_END = `</svg>`;

const ILLUSTRATIONS = {
  'warmup-legs': () => `${WRAP_START('Pemanasan sepeda statis dan ayunan kaki')}
    <circle cx="62" cy="116" r="18" class="svg-equip-stroke" fill="none" stroke-width="3"/>
    <path d="M62 116 L84 86 L108 116 M84 86 L74 72 M100 94 L112 76" class="svg-equip-stroke" fill="none" stroke-width="3" stroke-linecap="round"/>
    <path d="M68 72 L82 72 M106 76 L118 76" class="svg-equip-stroke" stroke-width="4" stroke-linecap="round"/>
    <g class="anim-spin" style="transform-origin:84px 116px">
      <line x1="84" y1="116" x2="96" y2="116" class="svg-accent-stroke" stroke-width="3" stroke-linecap="round"/>
      <circle cx="96" cy="116" r="3" class="svg-accent-fill"/>
    </g>
    <line x1="158" y1="42" x2="158" y2="138" class="svg-equip-stroke" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="178" cy="54" r="9" class="svg-body-fill"/>
    <line x1="178" y1="63" x2="178" y2="96" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
    <line x1="178" y1="74" x2="158" y2="74" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <line x1="178" y1="96" x2="178" y2="136" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
    <g class="anim-swing" style="transform-origin:178px 96px">
      <line x1="178" y1="96" x2="196" y2="132" class="svg-accent-stroke" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M164 134 Q182 146 204 132" fill="none" class="svg-guide" stroke-dasharray="3 3" stroke-width="1.5"/>
    <text x="16" y="24" class="svg-tag">PEMANASAN 5 MNT</text>
  ${WRAP_END}`,

  'rdl': () => `${WRAP_START('Ilustrasi Dumbbell Romanian Deadlift')}
    <path d="M126 102 L126 138" class="svg-guide" stroke-dasharray="3 3" stroke-width="1.5"/>
    <g class="anim-rdl" style="transform-origin:122px 92px">
      <line x1="122" y1="92" x2="122" y2="52" class="svg-body-stroke" stroke-width="6" stroke-linecap="round"/>
      <line x1="115" y1="54" x2="115" y2="90" class="svg-accent-stroke" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="122" cy="40" r="10" class="svg-body-fill"/>
      <g class="anim-rdl-arm" style="transform-origin:122px 58px">
        <line x1="122" y1="58" x2="138" y2="94" class="svg-body-stroke" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="131" y="92" width="16" height="8" rx="3" class="svg-accent-fill"/>
      </g>
    </g>
    <path d="M122 92 L129 114 L126 136" fill="none" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="120" y1="136" x2="135" y2="136" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <path d="M110 86 L92 86" fill="none" class="svg-amber-stroke" stroke-width="2" stroke-linecap="round"/>
    <polygon points="90,86 96,82 96,90" class="svg-amber-fill"/>
    <text x="16" y="24" class="svg-tag">RDL · HAMSTRING</text>
    <text x="16" y="152" class="svg-sub">Punggung lurus · Pinggul ke belakang</text>
  ${WRAP_END}`,

  'hamstring-curl': () => `${WRAP_START('Ilustrasi Mesin Hamstring Curl')}
    <rect x="66" y="88" width="90" height="8" rx="4" class="svg-equip-fill"/>
    <rect x="78" y="96" width="8" height="42" class="svg-equip-fill"/>
    <rect x="140" y="96" width="8" height="42" class="svg-equip-fill"/>
    <rect x="176" y="64" width="22" height="74" rx="4" class="svg-equip-stroke" fill="none" stroke-width="2.5"/>
    <rect x="180" y="86" width="14" height="6" rx="2" class="svg-accent-fill anim-stack"/>
    <rect x="180" y="96" width="14" height="6" rx="2" class="svg-equip-fill"/>
    <rect x="180" y="106" width="14" height="6" rx="2" class="svg-equip-fill"/>
    <circle cx="80" cy="70" r="9" class="svg-body-fill"/>
    <line x1="88" y1="78" x2="122" y2="82" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
    <line x1="122" y1="82" x2="152" y2="82" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round"/>
    <g class="anim-curl" style="transform-origin:152px 82px">
      <line x1="152" y1="82" x2="152" y2="118" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="152" cy="112" r="6" class="svg-amber-fill"/>
    </g>
    <text x="16" y="24" class="svg-tag">HAMSTRING CURL</text>
    <text x="16" y="152" class="svg-sub">Tahan 1 dtk · Turun pelan 3 dtk</text>
  ${WRAP_END}`,

  'goblet-squat': () => `${WRAP_START('Ilustrasi Goblet Squat sudut aman 0–60 derajat')}
    <path d="M98 112 A24 24 0 0 1 116 90" fill="none" class="svg-amber-stroke" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="72" y="96" class="svg-angle">0–60°</text>
    <g class="anim-squat">
      <circle cx="122" cy="40" r="10" class="svg-body-fill"/>
      <line x1="122" y1="50" x2="118" y2="88" class="svg-body-stroke" stroke-width="6" stroke-linecap="round"/>
      <line x1="122" y1="60" x2="140" y2="66" class="svg-body-stroke" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="139" y="57" width="9" height="16" rx="3" class="svg-accent-fill"/>
    </g>
    <g class="anim-squat-legs">
      <polyline points="118,88 138,108 124,136" fill="none" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <line x1="115" y1="136" x2="136" y2="136" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <line x1="60" y1="108" x2="178" y2="108" class="svg-guide" stroke-dasharray="4 4" stroke-width="1.2"/>
    <text x="16" y="24" class="svg-tag">GOBLET SQUAT (AMAN ACL)</text>
    <text x="16" y="152" class="svg-sub">Setengah jongkok · Lutut sejajar jari kaki</text>
  ${WRAP_END}`,

  'box-step-up': () => `${WRAP_START('Ilustrasi Low Box Step-Up')}
    <rect x="122" y="108" width="54" height="30" rx="4" class="svg-equip-fill"/>
    <text x="130" y="128" class="svg-box-txt">20–30cm</text>
    <g class="anim-stepup">
      <circle cx="136" cy="36" r="9.5" class="svg-body-fill"/>
      <line x1="136" y1="46" x2="136" y2="78" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="136" y1="54" x2="148" y2="72" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
      <polyline points="136,78 144,94 140,108" fill="none" class="svg-accent-stroke" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="136" y1="78" x2="112" y2="116" class="svg-body-stroke" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <path d="M84 96 L84 64" fill="none" class="svg-amber-stroke" stroke-width="2" stroke-linecap="round"/>
    <polygon points="84,60 80,67 88,67" class="svg-amber-fill"/>
    <text x="16" y="24" class="svg-tag">LOW BOX STEP-UP</text>
    <text x="16" y="152" class="svg-sub">Dorong dari kaki atas · Turun pelan</text>
  ${WRAP_END}`,

  'single-leg-balance': () => `${WRAP_START('Ilustrasi Single-Leg Balance')}
    <line x1="76" y1="86" x2="164" y2="86" class="svg-guide" stroke-dasharray="4 3" stroke-width="1.5"/>
    <g class="anim-balance" style="transform-origin:120px 136px">
      <circle cx="120" cy="38" r="10" class="svg-body-fill"/>
      <line x1="120" y1="48" x2="120" y2="86" class="svg-body-stroke" stroke-width="6" stroke-linecap="round"/>
      <path d="M104 72 L120 58 L136 72 L128 84 M104 72 L112 84" fill="none" class="svg-body-stroke" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="116,86 119,112 116,136" fill="none" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="124,86 142,96 138,118" fill="none" class="svg-body-stroke" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <circle cx="116" cy="112" r="9" fill="none" class="svg-amber-stroke anim-pulse-ring" stroke-width="1.8"/>
    <text x="16" y="24" class="svg-tag">SINGLE-LEG BALANCE</text>
    <text x="16" y="152" class="svg-sub">Pinggul rata · Lutut tekuk sedikit</text>
  ${WRAP_END}`,

  'plank': () => `${WRAP_START('Ilustrasi Gerakan Plank')}
    <line x1="48" y1="100" x2="196" y2="112" class="svg-guide" stroke-dasharray="4 3" stroke-width="1.5"/>
    <g class="anim-breathe">
      <circle cx="62" cy="94" r="9" class="svg-body-fill"/>
      <line x1="70" y1="102" x2="128" y2="110" class="svg-accent-stroke" stroke-width="6" stroke-linecap="round"/>
      <line x1="128" y1="110" x2="188" y2="132" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <polyline points="74,104 74,134 94,134" fill="none" class="svg-body-stroke" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="188" y1="132" x2="194" y2="136" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    </g>
    <text x="16" y="24" class="svg-tag">PLANK · CORE</text>
    <text x="16" y="152" class="svg-sub">Garis lurus kepala sampai tumit</text>
  ${WRAP_END}`,

  'treadmill-incline': () => `${WRAP_START('Ilustrasi Jalan Cepat Menanjak di Treadmill')}
    <polygon points="54,134 186,102 186,112 54,138" class="svg-equip-fill"/>
    <line x1="176" y1="106" x2="184" y2="62" class="svg-equip-stroke" stroke-width="4" stroke-linecap="round"/>
    <line x1="168" y1="62" x2="192" y2="58" class="svg-equip-stroke" stroke-width="5" stroke-linecap="round"/>
    <g class="anim-bob">
      <circle cx="122" cy="36" r="9" class="svg-body-fill"/>
      <line x1="120" y1="45" x2="114" y2="80" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="118" y1="54" x2="132" y2="70" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
      <g class="anim-stride-a" style="transform-origin:114px 80px">
        <line x1="114" y1="80" x2="128" y2="116" class="svg-accent-stroke" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g class="anim-stride-b" style="transform-origin:114px 80px">
        <line x1="114" y1="80" x2="98" y2="122" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>
    <text x="16" y="24" class="svg-tag">INCLINE 6–10% · ZONA 2</text>
    <text x="16" y="152" class="svg-sub">HR 115–135 bpm · Jangan pegangan erat</text>
  ${WRAP_END}`,

  'stationary-bike': () => `${WRAP_START('Ilustrasi Sepeda Statis Zona 2')}
    <circle cx="76" cy="116" r="19" fill="none" class="svg-equip-stroke" stroke-width="3.5"/>
    <path d="M76 116 L112 84 L152 118 M112 84 L96 68 M136 96 L152 68" fill="none" class="svg-equip-stroke" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="88" y1="68" x2="106" y2="68" class="svg-equip-stroke" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="146" y1="68" x2="162" y2="66" class="svg-equip-stroke" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="116" cy="36" r="9" class="svg-body-fill"/>
    <line x1="112" y1="44" x2="100" y2="68" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
    <line x1="110" y1="48" x2="148" y2="66" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <g class="anim-spin" style="transform-origin:116px 116px">
      <line x1="116" y1="116" x2="132" y2="116" class="svg-accent-stroke" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="132" cy="116" r="4" class="svg-amber-fill"/>
    </g>
    <path d="M100 68 L124 92 L120 116" fill="none" class="svg-accent-stroke" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="16" y="24" class="svg-tag">SEPEDA STATIS · NOL BENTURAN</text>
    <text x="16" y="152" class="svg-sub">75–85 RPM · HR 115–135 bpm</text>
  ${WRAP_END}`,

  'running-interval': () => `${WRAP_START('Ilustrasi Lari Interval VO2max')}
    <g class="anim-run-lines">
      <line x1="28" y1="58" x2="62" y2="58" class="svg-rose-stroke" stroke-width="2" stroke-linecap="round"/>
      <line x1="18" y1="74" x2="54" y2="74" class="svg-amber-stroke" stroke-width="2" stroke-linecap="round"/>
      <line x1="34" y1="90" x2="64" y2="90" class="svg-rose-stroke" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="anim-bob-fast">
      <circle cx="138" cy="38" r="9.5" class="svg-body-fill"/>
      <line x1="132" y1="47" x2="118" y2="82" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <polyline points="128,54 150,62 158,50" fill="none" class="svg-body-stroke" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="anim-stride-fast-a" style="transform-origin:118px 82px">
        <polyline points="118,82 146,96 154,126" fill="none" class="svg-rose-stroke" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g class="anim-stride-fast-b" style="transform-origin:118px 82px">
        <polyline points="118,82 94,104 78,122" fill="none" class="svg-body-stroke" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    <text x="16" y="24" class="svg-tag svg-tag-rose">INTERVAL VO2MAX</text>
    <text x="16" y="152" class="svg-sub">Target HR 171–180 bpm saat fase cepat</text>
  ${WRAP_END}`,

  'running-easy': () => `${WRAP_START('Ilustrasi Lari Santai Daya Tahan')}
    <g class="anim-bob">
      <circle cx="128" cy="38" r="9.5" class="svg-body-fill"/>
      <line x1="125" y1="47" x2="118" y2="84" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <polyline points="124,54 140,68 150,62" fill="none" class="svg-body-stroke" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="anim-stride-a" style="transform-origin:118px 84px">
        <polyline points="118,84 138,104 142,134" fill="none" class="svg-accent-stroke" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g class="anim-stride-b" style="transform-origin:118px 84px">
        <polyline points="118,84 102,108 94,132" fill="none" class="svg-body-stroke" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    <text x="16" y="24" class="svg-tag">LARI SANTAI · ZONA 2</text>
    <text x="16" y="152" class="svg-sub">Langkah lurus · Permukaan rata</text>
  ${WRAP_END}`,

  'chest-press': () => `${WRAP_START('Ilustrasi Chest Press')}
    <rect x="64" y="102" width="104" height="10" rx="4" class="svg-equip-fill"/>
    <rect x="76" y="112" width="8" height="26" class="svg-equip-fill"/>
    <rect x="148" y="112" width="8" height="26" class="svg-equip-fill"/>
    <circle cx="80" cy="84" r="9" class="svg-body-fill"/>
    <line x1="88" y1="92" x2="146" y2="94" class="svg-body-stroke" stroke-width="6" stroke-linecap="round"/>
    <polyline points="146,94 166,102 168,136" fill="none" class="svg-body-stroke" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="anim-press-up">
      <line x1="102" y1="92" x2="102" y2="54" class="svg-accent-stroke" stroke-width="5" stroke-linecap="round"/>
      <rect x="92" y="48" width="20" height="8" rx="3" class="svg-amber-fill"/>
    </g>
    <text x="16" y="24" class="svg-tag">CHEST PRESS / PUSH-UP</text>
    <text x="16" y="152" class="svg-sub">Jangan kunci siku penuh di atas</text>
  ${WRAP_END}`,

  'lat-pulldown': () => `${WRAP_START('Ilustrasi Lat Pulldown')}
    <line x1="76" y1="26" x2="164" y2="26" class="svg-equip-stroke" stroke-width="4"/>
    <line x1="120" y1="26" x2="120" y2="54" class="svg-guide" stroke-width="2"/>
    <rect x="96" y="106" width="48" height="8" rx="4" class="svg-equip-fill"/>
    <rect x="116" y="114" width="8" height="24" class="svg-equip-fill"/>
    <circle cx="120" cy="68" r="9" class="svg-body-fill"/>
    <line x1="120" y1="77" x2="120" y2="104" class="svg-accent-stroke" stroke-width="6" stroke-linecap="round"/>
    <g class="anim-pull-down">
      <line x1="88" y1="48" x2="152" y2="48" class="svg-amber-stroke" stroke-width="4" stroke-linecap="round"/>
      <polyline points="116,78 96,68 92,48" fill="none" class="svg-body-stroke" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="124,78 144,68 148,48" fill="none" class="svg-body-stroke" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <text x="16" y="24" class="svg-tag">LAT PULLDOWN</text>
    <text x="16" y="152" class="svg-sub">Tarik ke dada atas · Belikat rapat</text>
  ${WRAP_END}`,

  'seated-row': () => `${WRAP_START('Ilustrasi Seated Cable Row')}
    <rect x="52" y="106" width="54" height="8" rx="4" class="svg-equip-fill"/>
    <line x1="186" y1="54" x2="186" y2="138" class="svg-equip-stroke" stroke-width="5"/>
    <circle cx="76" cy="56" r="9" class="svg-body-fill"/>
    <line x1="76" y1="65" x2="76" y2="102" class="svg-accent-stroke" stroke-width="6" stroke-linecap="round"/>
    <polyline points="76,102 126,104 166,116" fill="none" class="svg-body-stroke" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="anim-row">
      <line x1="78" y1="76" x2="122" y2="82" class="svg-body-stroke" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="122" y1="82" x2="184" y2="82" class="svg-guide" stroke-width="2"/>
      <circle cx="122" cy="82" r="4.5" class="svg-amber-fill"/>
    </g>
    <text x="16" y="24" class="svg-tag">SEATED CABLE ROW</text>
    <text x="16" y="152" class="svg-sub">Punggung tegak · Tarik ke perut atas</text>
  ${WRAP_END}`,

  'shoulder-press': () => `${WRAP_START('Ilustrasi Shoulder Press')}
    <rect x="96" y="108" width="48" height="8" rx="4" class="svg-equip-fill"/>
    <circle cx="120" cy="68" r="9" class="svg-body-fill"/>
    <line x1="120" y1="77" x2="120" y2="106" class="svg-body-stroke" stroke-width="6" stroke-linecap="round"/>
    <g class="anim-ohp">
      <polyline points="116,78 96,74 96,50" fill="none" class="svg-accent-stroke" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="124,78 144,74 144,50" fill="none" class="svg-accent-stroke" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="86" y="46" width="18" height="7" rx="2.5" class="svg-amber-fill"/>
      <rect x="136" y="46" width="18" height="7" rx="2.5" class="svg-amber-fill"/>
    </g>
    <text x="16" y="24" class="svg-tag">SHOULDER PRESS</text>
    <text x="16" y="152" class="svg-sub">Dorong lurus ke atas · Core kencang</text>
  ${WRAP_END}`,

  'arm-isolation': () => `${WRAP_START('Ilustrasi Bicep Curl dan Tricep Pushdown')}
    <circle cx="88" cy="44" r="9" class="svg-body-fill"/>
    <line x1="88" y1="53" x2="88" y2="92" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
    <line x1="88" y1="92" x2="88" y2="136" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
    <line x1="88" y1="62" x2="90" y2="86" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <g class="anim-bicep" style="transform-origin:90px 86px">
      <line x1="90" y1="86" x2="112" y2="74" class="svg-accent-stroke" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="114" cy="72" r="5" class="svg-amber-fill"/>
    </g>
    <circle cx="164" cy="44" r="9" class="svg-body-fill"/>
    <line x1="164" y1="53" x2="164" y2="92" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
    <line x1="164" y1="92" x2="164" y2="136" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
    <line x1="164" y1="62" x2="162" y2="84" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <g class="anim-tricep" style="transform-origin:162px 84px">
      <line x1="162" y1="84" x2="146" y2="108" class="svg-accent-stroke" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="146" y1="26" x2="146" y2="108" class="svg-guide" stroke-width="1.5"/>
    </g>
    <text x="16" y="24" class="svg-tag">BICEP &amp; TRICEP (OPSIONAL)</text>
  ${WRAP_END}`,

  'stretching': () => `${WRAP_START('Ilustrasi Peregangan Kaki')}
    <g class="anim-stretch" style="transform-origin:86px 128px">
      <circle cx="116" cy="84" r="9" class="svg-body-fill"/>
      <line x1="86" y1="128" x2="112" y2="92" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="112" y1="94" x2="152" y2="122" class="svg-accent-stroke" stroke-width="4" stroke-linecap="round"/>
    </g>
    <line x1="86" y1="128" x2="158" y2="128" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round"/>
    <line x1="158" y1="128" x2="158" y2="118" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <text x="16" y="24" class="svg-tag">PEREGANGAN 30 DTK / SISI</text>
    <text x="16" y="152" class="svg-sub">Raih perlahan · Jangan memantul</text>
  ${WRAP_END}`,

  'glute-bridge': () => `${WRAP_START('Ilustrasi Glute Bridge')}
    <circle cx="62" cy="126" r="8.5" class="svg-body-fill"/>
    <g class="anim-bridge" style="transform-origin:74px 132px">
      <line x1="74" y1="132" x2="128" y2="104" class="svg-accent-stroke" stroke-width="6" stroke-linecap="round"/>
      <line x1="128" y1="104" x2="162" y2="106" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round"/>
    </g>
    <line x1="162" y1="106" x2="168" y2="136" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
    <line x1="164" y1="136" x2="180" y2="136" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
    <text x="16" y="24" class="svg-tag">GLUTE BRIDGE</text>
    <text x="16" y="152" class="svg-sub">Kencangkan bokong 1 dtk di atas</text>
  ${WRAP_END}`,

  'single-leg-glute-bridge': () => `${WRAP_START('Ilustrasi Single-Leg Glute Bridge')}
    <circle cx="62" cy="126" r="8.5" class="svg-body-fill"/>
    <g class="anim-bridge" style="transform-origin:74px 132px">
      <line x1="74" y1="132" x2="128" y2="100" class="svg-accent-stroke" stroke-width="6" stroke-linecap="round"/>
      <line x1="128" y1="100" x2="162" y2="104" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="128" y1="100" x2="176" y2="66" class="svg-amber-stroke" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <line x1="162" y1="104" x2="168" y2="136" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
    <text x="16" y="24" class="svg-tag">SINGLE-LEG GLUTE BRIDGE</text>
    <text x="16" y="152" class="svg-sub">Level Bulan 2–3 · Bergantian kiri/kanan</text>
  ${WRAP_END}`,

  'calf-raise': () => `${WRAP_START('Ilustrasi Standing Calf Raise')}
    <rect x="86" y="126" width="68" height="12" rx="3" class="svg-equip-fill"/>
    <g class="anim-calf">
      <circle cx="120" cy="34" r="9.5" class="svg-body-fill"/>
      <line x1="120" y1="44" x2="120" y2="82" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="120" y1="82" x2="120" y2="122" class="svg-accent-stroke" stroke-width="5.5" stroke-linecap="round"/>
    </g>
    <line x1="112" y1="126" x2="132" y2="126" class="svg-amber-stroke" stroke-width="4" stroke-linecap="round"/>
    <path d="M164 114 L164 84" fill="none" class="svg-amber-stroke" stroke-width="2" stroke-linecap="round"/>
    <polygon points="164,80 160,87 168,87" class="svg-amber-fill"/>
    <text x="16" y="24" class="svg-tag">STANDING CALF RAISE</text>
    <text x="16" y="152" class="svg-sub">Jinjit penuh · Tahan 1 dtk · Turun pelan</text>
  ${WRAP_END}`,

  'rest-walk': () => `${WRAP_START('Ilustrasi Jalan Santai Pemulihan')}
    <g class="anim-bob">
      <circle cx="120" cy="40" r="9.5" class="svg-body-fill"/>
      <line x1="120" y1="50" x2="120" y2="86" class="svg-body-stroke" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="120" y1="60" x2="132" y2="78" class="svg-body-stroke" stroke-width="4" stroke-linecap="round"/>
      <g class="anim-stride-a" style="transform-origin:120px 86px">
        <line x1="120" y1="86" x2="132" y2="134" class="svg-accent-stroke" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g class="anim-stride-b" style="transform-origin:120px 86px">
        <line x1="120" y1="86" x2="108" y2="134" class="svg-body-stroke" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>
    <text x="16" y="24" class="svg-tag">JALAN SANTAI / PEMULIHAN</text>
    <text x="16" y="152" class="svg-sub">Napas rileks · HR turun &lt; 120 bpm</text>
  ${WRAP_END}`,

  'test-5k': () => `${WRAP_START('Ilustrasi Tes Lari 5 KM')}
    <rect x="44" y="106" width="152" height="6" rx="3" class="svg-equip-fill"/>
    <circle cx="52" cy="109" r="5" class="svg-body-fill"/>
    <circle cx="120" cy="109" r="5" class="svg-amber-fill"/>
    <circle cx="188" cy="109" r="6" class="svg-accent-fill anim-pulse-ring"/>
    <text x="42" y="128" class="svg-sub">KM 1</text>
    <text x="108" y="128" class="svg-sub">KM 3</text>
    <text x="174" y="128" class="svg-sub">KM 5</text>
    <path d="M188 102 L188 64 L212 72 L188 80" fill="none" class="svg-accent-stroke" stroke-width="2.5" stroke-linejoin="round"/>
    <text x="44" y="64" class="svg-big-5k">5.0 KM</text>
    <text x="44" y="84" class="svg-sub">Stabil KM 1–3 · Naik KM 4 · Gas KM 5</text>
    <text x="16" y="24" class="svg-tag svg-tag-rose">TES AKHIR BULAN</text>
  ${WRAP_END}`,
};

export function getExerciseSvg(svgId) {
  const fn = ILLUSTRATIONS[svgId] || ILLUSTRATIONS['rest-walk'];
  return fn();
}

export function hasIllustration(svgId) {
  return Boolean(ILLUSTRATIONS[svgId]);
}

