// 多关卡数据：每关一个 800x600 的卡通场景 SVG（data URL），以及对应热点

// 场景 1：快乐农场（与当前热点大致一致）
const svgFarm = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#87CEEB"/>
      <stop offset="100%" stop-color="#BDE6A1"/>
    </linearGradient>
    <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF59D"/>
      <stop offset="100%" stop-color="#FFD54F"/>
    </radialGradient>
    <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9BE77E"/>
      <stop offset="100%" stop-color="#5CBC4C"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#sky)"/>
  <path d="M0,420 C150,380 250,460 400,420 C550,380 650,450 800,420 L800,600 L0,600 Z" fill="url(#grassGrad)"/>
  <g id="sun" transform="translate(650,100)">
    <circle r="42" fill="url(#sunGrad)" stroke="#F9A825" stroke-width="3"/>
    <g stroke="#FBC02D" stroke-width="4" stroke-linecap="round">
      <line x1="0" y1="-60" x2="0" y2="-85"/>
      <line x1="42" y1="-42" x2="60" y2="-60"/>
      <line x1="60" y1="0" x2="85" y2="0"/>
      <line x1="42" y1="42" x2="60" y2="60"/>
      <line x1="0" y1="60" x2="0" y2="85"/>
      <line x1="-42" y1="42" x2="-60" y2="60"/>
      <line x1="-60" y1="0" x2="-85" y2="0"/>
      <line x1="-42" y1="-42" x2="-60" y2="-60"/>
    </g>
  </g>
  <g id="tree">
    <rect x="220" y="250" width="40" height="160" rx="6" fill="#8D6E63"/>
    <circle cx="240" cy="220" r="68" fill="#2E7D32" stroke="#1B5E20" stroke-width="3"/>
    <circle cx="210" cy="200" r="36" fill="#388E3C"/>
    <circle cx="275" cy="210" r="30" fill="#43A047"/>
    <circle cx="240" cy="260" r="28" fill="#4CAF50"/>
  </g>
  <g id="cow" transform="translate(80,315)">
    <rect x="0" y="10" width="120" height="70" rx="12" fill="#FFFFFF" stroke="#333" stroke-width="2"/>
    <path d="M20,35 c10,-8 18,6 8,16 c-12,12 -24,-6 -8,-16 Z" fill="#000" opacity="0.9"/>
    <path d="M60,50 c12,-6 16,10 4,16 c-10,8 -22,-4 -4,-16 Z" fill="#000" opacity="0.9"/>
    <g transform="translate(-22,22)">
      <circle cx="35" cy="20" r="22" fill="#FFF" stroke="#333" stroke-width="2"/>
      <circle cx="28" cy="20" r="3" fill="#000"/>
      <circle cx="42" cy="20" r="3" fill="#000"/>
      <ellipse cx="35" cy="28" rx="8" ry="6" fill="#FFC1A1" stroke="#B56B53" stroke-width="1"/>
    </g>
    <rect x="18" y="78" width="10" height="28" fill="#FFF" stroke="#333"/>
    <rect x="40" y="78" width="10" height="28" fill="#FFF" stroke="#333"/>
    <rect x="62" y="78" width="10" height="28" fill="#FFF" stroke="#333"/>
    <rect x="84" y="78" width="10" height="28" fill="#FFF" stroke="#333"/>
    <path d="M120,45 q18,-12 8,16" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g id="pig" transform="translate(280,420)">
    <ellipse cx="48" cy="44" rx="44" ry="30" fill="#FFB6C1" stroke="#C77890" stroke-width="2"/>
    <circle cx="18" cy="36" r="20" fill="#FFB6C1" stroke="#C77890" stroke-width="2"/>
    <circle cx="14" cy="36" r="3" fill="#6D4C41"/>
    <circle cx="22" cy="36" r="3" fill="#6D4C41"/>
    <ellipse cx="18" cy="44" rx="10" ry="7" fill="#FF6996"/>
    <rect x="30" y="70" width="8" height="16" fill="#FFB6C1"/>
    <rect x="42" y="70" width="8" height="16" fill="#FFB6C1"/>
    <rect x="54" y="70" width="8" height="16" fill="#FFB6C1"/>
    <rect x="66" y="70" width="8" height="16" fill="#FFB6C1"/>
    <path d="M92,44 q14,-8 6,18" fill="none" stroke="#FF6996" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g id="sheep" transform="translate(455,300)">
    <path d="M60,30 c18,-20 42,-14 50,6 c24,-6 40,14 32,28 c16,8 20,26 4,34 c-8,18 -38,16 -52,6 c-12,8 -30,8 -40,-6 c-18,6 -30,-10 -24,-22 c-12,-12 2,-28 30,-18 Z" fill="#F8F5E3" stroke="#8B6B3C" stroke-width="2"/>
    <ellipse cx="36" cy="32" rx="18" ry="14" fill="#E8DCC8"/>
    <circle cx="30" cy="30" r="3" fill="#5D4037"/>
    <circle cx="40" cy="30" r="3" fill="#5D4037"/>
    <rect x="70" y="84" width="6" height="22" fill="#8B6B3C"/>
    <rect x="86" y="84" width="6" height="22" fill="#8B6B3C"/>
    <rect x="102" y="84" width="6" height="22" fill="#8B6B3C"/>
    <rect x="118" y="84" width="6" height="22" fill="#8B6B3C"/>
  </g>
  <text x="400" y="46" text-anchor="middle" font-family="Arial" font-size="26" fill="#2C3E50">🌟 快乐农场 🌟</text>
</svg>
`;

// 场景 2：森林探险
const svgForest = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <rect width="800" height="600" fill="#B3E5FC"/>
  <rect y="380" width="800" height="220" fill="#A5D6A7"/>
  <g transform="translate(80,160)">
    <rect x="460" y="140" width="34" height="180" rx="6" fill="#8D6E63"/>
    <circle cx="540" cy="140" r="90" fill="#2E7D32"/>
  </g>
  <g id="sun" transform="translate(80,80)">
    <circle r="40" fill="#FFD54F" stroke="#F9A825" stroke-width="3"/>
  </g>
  <g id="river">
    <path d="M0,460 C200,440 300,500 500,480 C650,470 750,520 800,510 L800,600 L0,600 Z" fill="#81D4FA"/>
  </g>
  <g id="mushroom" transform="translate(200,500)">
    <ellipse cx="20" cy="10" rx="35" ry="18" fill="#E53935"/>
    <rect x="12" y="10" width="16" height="30" fill="#FFE0B2"/>
  </g>
  <g id="rabbit" transform="translate(320,440)">
    <ellipse cx="40" cy="20" rx="22" ry="16" fill="#ECEFF1"/>
    <ellipse cx="40" cy="50" rx="38" ry="24" fill="#CFD8DC"/>
    <rect x="24" y="64" width="8" height="22" fill="#B0BEC5"/>
    <rect x="48" y="64" width="8" height="22" fill="#B0BEC5"/>
  </g>
  <g id="bird" transform="translate(600,120)">
    <ellipse cx="24" cy="18" rx="18" ry="12" fill="#64B5F6"/>
    <polygon points="42,18 60,22 42,26" fill="#FF8F00"/>
  </g>
  <text x="400" y="40" text-anchor="middle" font-family="Arial" font-size="26" fill="#2C3E50">🌲 森林探险 🌲</text>
</svg>
`;

// 场景 3：沙滩度假
const svgBeach = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <rect width="800" height="600" fill="#BBDEFB"/>
  <rect y="360" width="800" height="240" fill="#FFE082"/>
  <g id="sun" transform="translate(680,80)">
    <circle r="38" fill="#FFD54F" stroke="#F9A825" stroke-width="3"/>
  </g>
  <g id="sea">
    <rect y="420" width="800" height="100" fill="#4FC3F7"/>
  </g>
  <g id="umbrella" transform="translate(200,420)">
    <rect x="40" y="20" width="8" height="100" fill="#6D4C41"/>
    <path d="M0,20 L80,20 L40,-40 Z" fill="#EF5350"/>
  </g>
  <g id="coconutTree" transform="translate(580,240)">
    <rect x="60" y="60" width="18" height="180" rx="6" fill="#8D6E63"/>
    <path d="M60,60 C10,20 0,0 0,0 C60,20 80,40 80,40 C90,10 120,0 120,0 C100,40 80,60 80,60 Z" fill="#43A047"/>
  </g>
  <g id="crab" transform="translate(360,500)">
    <ellipse cx="40" cy="20" rx="28" ry="16" fill="#E53935"/>
    <circle cx="24" cy="8" r="4" fill="#000"/>
    <circle cx="56" cy="8" r="4" fill="#000"/>
  </g>
  <g id="boat" transform="translate(520,420)">
    <rect x="0" y="20" width="120" height="20" rx="10" fill="#8D6E63"/>
    <path d="M60,20 L60,-40 L20,20 Z" fill="#90CAF9"/>
  </g>
  <text x="400" y="40" text-anchor="middle" font-family="Arial" font-size="26" fill="#2C3E50">🏖️ 沙滩度假 🏖️</text>
</svg>
`;

const makeDataUrl = (svg) => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)

export const levels = [
  {
    id: 1,
    name: '快乐农场',
    image: makeDataUrl(svgFarm),
    items: [
      { id: 'cow', name: '牛', en: 'cow', isFound: false, hotspot: { x: 80, y: 315, w: 120, h: 90 } },
      { id: 'pig', name: '猪', en: 'pig', isFound: false, hotspot: { x: 280, y: 420, w: 100, h: 80 } },
      { id: 'sheep', name: '羊', en: 'sheep', isFound: false, hotspot: { x: 455, y: 300, w: 130, h: 110 } },
      { id: 'sun', name: '太阳', en: 'sun', isFound: false, hotspot: { x: 608, y: 50, w: 160, h: 160 } },
      { id: 'tree', name: '树', en: 'tree', isFound: false, hotspot: { x: 210, y: 200, w: 120, h: 220 } },
    ]
  },
  {
    id: 2,
    name: '森林探险',
    image: makeDataUrl(svgForest),
    items: [
      { id: 'rabbit', name: '兔子', en: 'rabbit', isFound: false, hotspot: { x: 320, y: 440, w: 80, h: 60 } },
      { id: 'bird', name: '小鸟', en: 'bird', isFound: false, hotspot: { x: 600, y: 120, w: 60, h: 40 } },
      { id: 'mushroom', name: '蘑菇', en: 'mushroom', isFound: false, hotspot: { x: 200, y: 500, w: 40, h: 40 } },
      { id: 'river', name: '小河', en: 'river', isFound: false, hotspot: { x: 420, y: 480, w: 260, h: 80 } },
      { id: 'tree', name: '树', en: 'tree', isFound: false, hotspot: { x: 540, y: 220, w: 130, h: 260 } },
    ]
  },
  {
    id: 3,
    name: '沙滩度假',
    image: makeDataUrl(svgBeach),
    items: [
      { id: 'crab', name: '螃蟹', en: 'crab', isFound: false, hotspot: { x: 360, y: 500, w: 80, h: 60 } },
      { id: 'umbrella', name: '遮阳伞', en: 'umbrella', isFound: false, hotspot: { x: 200, y: 420, w: 120, h: 120 } },
      { id: 'coconutTree', name: '椰子树', en: 'coconut tree', isFound: false, hotspot: { x: 580, y: 240, w: 140, h: 260 } },
      { id: 'boat', name: '小船', en: 'boat', isFound: false, hotspot: { x: 520, y: 420, w: 120, h: 80 } },
      { id: 'sun', name: '太阳', en: 'sun', isFound: false, hotspot: { x: 640, y: 40, w: 120, h: 120 } },
    ]
  }
]