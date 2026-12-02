// 小圓形進度條：這一餐的熱量佔基礎代謝率多少，百分比寫在中間。
// 超過 100% 時，多出來的部分用深色再繞一圈。
import { DEFAULT_DAILY_KCAL } from './bmr'

export default function Ring({ kcal, bmr, color, deep, track, label }: {
  kcal: number
  bmr: number | null
  color: string
  deep: string
  track: string
  label: string
}) {
  // 還沒填基礎代謝率時，先用 2000 大卡算
  const daily = bmr ?? DEFAULT_DAILY_KCAL
  const ratio = kcal / daily
  const pct = Math.round(ratio * 100)
  const r = 22
  const c = 2 * Math.PI * r
  const first = Math.min(ratio, 1)
  const over = Math.min(Math.max(ratio - 1, 0), 1)
  const arc = { transition: 'stroke-dasharray 0.5s ease-out' }

  return (
    <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0"
      title={`${label}佔一天需要量（${daily} 大卡）的 ${pct}%`}>
      <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90" role="img"
        aria-label={`${label}佔一天需要量 ${daily} 大卡的 ${pct}%`}>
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
      <span className={`absolute inset-0 flex items-center justify-center text-xs sm:text-sm font-bold tabular-nums font-sans ${pct > 100 ? 'text-devil' : 'text-ink'}`}>
        {pct}%
      </span>
    </div>
  )
}
