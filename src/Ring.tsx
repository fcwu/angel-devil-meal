// 小圓形進度條：這一餐的熱量佔基礎代謝率多少，百分比寫在中間。
// 超過 100% 時，多出來的部分用深色再繞一圈。
export default function Ring({ kcal, bmr, color, deep, track, label }: {
  kcal: number
  bmr: number | null
  color: string
  deep: string
  track: string
  label: string
}) {
  // 還沒填基礎代謝率時，只畫空的圈
  const ratio = bmr ? kcal / bmr : 0
  const pct = bmr ? Math.round(ratio * 100) : null
  const r = 22
  const c = 2 * Math.PI * r
  const first = Math.min(ratio, 1)
  const over = Math.min(Math.max(ratio - 1, 0), 1)
  const arc = { transition: 'stroke-dasharray 0.5s ease-out' }

  return (
    <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0"
      title={pct === null ? '填上基礎代謝率看百分比' : `${label}佔基礎代謝率 ${pct}%`}>
      <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90" role="img"
        aria-label={pct === null ? `${label}：還沒填基礎代謝率` : `${label}佔基礎代謝率 ${pct}%`}>
        <circle cx="28" cy="28" r={r} fill="none" stroke={track} strokeWidth="6" />
        {first > 0 && (
          <circle cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={`${first * c} ${c}`} style={arc} />
        )}
        {over > 0 && (
          <circle cx="28" cy="28" r={r} fill="none" stroke={deep} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={`${over * c} ${c}`} style={arc} />
        )}
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center text-xs sm:text-sm font-bold tabular-nums font-sans ${pct !== null && pct > 100 ? 'text-devil' : 'text-ink'}`}>
        {pct === null ? '–' : `${pct}%`}
      </span>
    </div>
  )
}
