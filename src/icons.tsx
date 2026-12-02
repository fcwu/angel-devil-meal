// 沒有合適 emoji 的食物，用自己畫的 SVG。大小跟著外層的 font-size（1em）。

function EggWhole() {
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      <ellipse cx="32" cy="34" rx="26" ry="22" fill="#fffdf7" stroke="#d9cfbf" strokeWidth="2.5" />
      <circle cx="32" cy="35" r="12" fill="#f7b928" stroke="#e39a12" strokeWidth="2" />
      <circle cx="28" cy="31" r="3" fill="#fde08a" />
    </svg>
  )
}

function EggWhite() {
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      <ellipse cx="32" cy="34" rx="26" ry="22" fill="#fffdf7" stroke="#d9cfbf" strokeWidth="2.5" />
      {/* 挖掉蛋黃的凹槽 */}
      <ellipse cx="32" cy="35" rx="12" ry="11" fill="#f1ece2" stroke="#e2d8c6" strokeWidth="2" />
    </svg>
  )
}

function ChipsBag() {
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      {/* 袋子 */}
      <path d="M14 8 Q32 4 50 8 L52 13 Q49 32 52 51 L50 56 Q32 60 14 56 L12 51 Q15 32 12 13 Z"
        fill="#e23b2e" stroke="#a5241b" strokeWidth="2.5" strokeLinejoin="round" />
      {/* 上下封口鋸齒 */}
      <path d="M14 8 l3 4 l3-4 l3 4 l3-4 l3 4 l3-4 l3 4 l3-4 l3 4 l3-4 l3 4 l3-4"
        fill="none" stroke="#a5241b" strokeWidth="1.5" />
      <path d="M14 56 l3-4 l3 4 l3-4 l3 4 l3-4 l3 4 l3-4 l3 4 l3-4 l3 4 l3-4 l3 4"
        fill="none" stroke="#a5241b" strokeWidth="1.5" />
      {/* 標籤 + 洋芋片 */}
      <ellipse cx="32" cy="33" rx="15" ry="12" fill="#ffd23f" />
      <path d="M23 35 Q27 25 35 27 Q43 30 40 38 Q33 44 26 41 Z" fill="#f5b843" stroke="#c98a1c" strokeWidth="1.5" />
      <path d="M29 31 q1 1 0 2 M35 34 q1 1 0 2" stroke="#c98a1c" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function CupNoodles() {
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      {/* 蓋子掀開一角 */}
      <path d="M10 18 Q32 10 54 18 L50 12 Q32 5 14 12 Z" fill="#f4f1ea" stroke="#b9b2a3" strokeWidth="2" strokeLinejoin="round" />
      {/* 杯身 */}
      <path d="M10 20 L54 20 L48 58 Q32 62 16 58 Z" fill="#ffffff" stroke="#b9b2a3" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 30 L52 30 L50.5 40 L13.5 40 Z" fill="#e23b2e" />
      <text x="32" y="38.5" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#fff">NOODLE</text>
      {/* 麵條冒出來 */}
      <path d="M16 20 q3-5 6 0 q3-5 6 0 q3-5 6 0 q3-5 6 0 q3-5 6 0" fill="none" stroke="#f2c14e" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function ColdNoodles() {
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      {/* 盤子 */}
      <ellipse cx="32" cy="40" rx="29" ry="15" fill="#ffffff" stroke="#b9c3cc" strokeWidth="2.5" />
      {/* 麵 */}
      <ellipse cx="32" cy="36" rx="21" ry="10" fill="#f3d58a" />
      <path d="M14 36 q6-6 12 0 t12 0 t12 0 M16 40 q6-5 12 0 t12 0 t10 0 M18 32 q6-5 12 0 t12 0"
        fill="none" stroke="#dcb258" strokeWidth="1.8" strokeLinecap="round" />
      {/* 麻醬 + 小黃瓜絲 */}
      <ellipse cx="34" cy="33" rx="9" ry="4.5" fill="#a8672a" />
      <path d="M20 30 l8-6 M24 31 l9-7 M38 27 l8 5 M41 26 l7 6" stroke="#4caf50" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function RiceRoll() {
  // 台式飯糰：切開的胖飯糰，露出油條、肉鬆、菜脯，下半包在塑膠袋裡
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      {/* 飯（凹凸邊像米粒） */}
      <path d="M32 5 q5 0 8 2 q5 1 8 5 q4 4 5 9 q2 5 1 10 q0 6-3 10 L11 41 q-3-4-3-10 q-1-5 1-10 q1-5 5-9 q3-4 8-5 q3-2 8-2 Z"
        fill="#fffdf6" stroke="#cfc7b5" strokeWidth="2" strokeLinejoin="round" />
      {/* 餡料：肉鬆、油條、菜脯、酸菜 */}
      <ellipse cx="32" cy="25" rx="15" ry="12" fill="#b9773c" />
      <path d="M19 25 q3-4 6-1 q3-4 6-1 q3-4 6-1 q3-4 6 1" stroke="#8d5322" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <rect x="20" y="21" width="24" height="9" rx="4.5" fill="#f0b443" stroke="#c88417" strokeWidth="1.5" />
      <path d="M25 22.5 v6 M30 22.5 v6 M35 22.5 v6 M40 22.5 v6" stroke="#c88417" strokeWidth="1.1" />
      <rect x="22" y="31" width="4" height="3" rx="1" fill="#f6d65a" />
      <rect x="37" y="31" width="4" height="3" rx="1" fill="#f6d65a" />
      <rect x="30" y="15" width="4" height="3" rx="1" fill="#6fae4a" />
      {/* 塑膠袋（下半） */}
      <path d="M6 36 Q32 30 58 36 L54 58 Q32 63 10 58 Z" fill="#dcebf5" fillOpacity="0.92" stroke="#93adc0" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 41 L18 55 M30 40 L30 57 M44 41 L42 55" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
    </svg>
  )
}

function BrownRice() {
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      {/* 飯 */}
      <path d="M10 34 Q12 18 32 17 Q52 18 54 34 Z" fill="#c9a574" />
      <g fill="#a87a45">
        <ellipse cx="22" cy="28" rx="2.2" ry="1.2" /><ellipse cx="30" cy="23" rx="2.2" ry="1.2" />
        <ellipse cx="38" cy="27" rx="2.2" ry="1.2" /><ellipse cx="45" cy="30" rx="2.2" ry="1.2" />
        <ellipse cx="27" cy="31" rx="2.2" ry="1.2" /><ellipse cx="35" cy="31" rx="2.2" ry="1.2" />
        <ellipse cx="18" cy="32" rx="2.2" ry="1.2" />
      </g>
      {/* 碗 */}
      <path d="M8 33 L56 33 Q54 52 32 54 Q10 52 8 33 Z" fill="#ffffff" stroke="#9fb0bd" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 40 Q32 44 52 40" stroke="#5b8fb9" strokeWidth="2" fill="none" />
      <rect x="24" y="53" width="16" height="4" rx="2" fill="#dfe6ec" stroke="#9fb0bd" strokeWidth="1.5" />
    </svg>
  )
}

function SoyMilk() {
  // 豆漿：米色的一杯，旁邊一顆黃豆
  return (
    <svg viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true">
      <path d="M14 10 L46 10 L42 58 Q30 61 18 58 Z" fill="#ffffff" stroke="#a9b6c0" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M15.6 22 L44.4 22 L42 56 Q30 59 18 56 Z" fill="#f1e3c2" />
      <path d="M20 27 L22 52" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      {/* 黃豆 */}
      <ellipse cx="52" cy="48" rx="8" ry="6.5" fill="#e9c46a" stroke="#c99a2e" strokeWidth="2" />
      <path d="M48 47 q4 3 8 0" stroke="#c99a2e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

const ICONS = {
  'egg-whole': EggWhole,
  'egg-white': EggWhite,
  'chips-bag': ChipsBag,
  'cup-noodles': CupNoodles,
  'cold-noodles': ColdNoodles,
  'rice-roll': RiceRoll,
  'brown-rice': BrownRice,
  'soy-milk': SoyMilk,
} as const

export type IconName = keyof typeof ICONS

// 顯示食物圖：有自訂 SVG 就用 SVG，否則用 emoji
export function FoodIcon({ emoji, icon }: { emoji: string; icon?: IconName }) {
  if (icon) {
    const Icon = ICONS[icon]
    return <span className="inline-flex leading-none" aria-hidden="true"><Icon /></span>
  }
  return <span className="leading-none" aria-hidden="true">{emoji}</span>
}
