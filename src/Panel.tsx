import { FOOD_GROUPS, type Food, type Side } from './foods'
import { FoodIcon } from './icons'
import Ring from './Ring'
import { useCountUp } from './useCountUp'

const THEME = {
  devil: {
    title: '快樂食物',
    text: 'text-devil',
    soft: 'bg-devil-soft',
    border: 'border-devil',
    chip: 'border-devil/30 hover:border-devil active:bg-devil-soft',
    ring: { color: '#c0262d', deep: '#6d1b3b', track: '#f6cdd0' },
  },
  angel: {
    title: '原型食物',
    text: 'text-angel',
    soft: 'bg-angel-soft',
    border: 'border-angel',
    chip: 'border-angel/30 hover:border-angel active:bg-angel-soft',
    ring: { color: '#1f8a5b', deep: '#0f4f33', track: '#cdebdc' },
  },
} as const

// 盤子上的食物越少，圖就越大（寫成完整 class 字串，Tailwind 才抓得到）
function plateSize(count: number): string {
  if (count <= 2) return 'text-6xl sm:text-8xl'
  if (count <= 4) return 'text-5xl sm:text-7xl'
  if (count <= 6) return 'text-4xl sm:text-6xl'
  return 'text-3xl sm:text-5xl'
}

interface PanelProps {
  side: Side
  foods: Food[]
  counts: Record<string, number>
  total: number
  bmr: number | null
  onAdd: (id: string) => void
  onRemove: (id: string) => void
}

export default function Panel({ side, foods, counts, total, bmr, onAdd, onRemove }: PanelProps) {
  const t = THEME[side]
  const shown = useCountUp(total)
  const onPlate = foods.filter((f) => (counts[f.id] ?? 0) > 0)

  return (
    <section className="flex flex-col gap-3 min-w-0" aria-label={t.title}>
      <div className="text-center">
        <h2 className={`text-lg sm:text-2xl font-bold ${t.text}`}>{t.title}</h2>
        <div className="flex items-center justify-center gap-1.5 sm:gap-3 mt-1">
          <Ring kcal={total} bmr={bmr} label={t.title} {...t.ring} />
          <p className={`text-2xl sm:text-4xl font-bold tabular-nums whitespace-nowrap ${t.text}`} aria-live="polite">
            {shown}<span className="text-sm sm:text-lg ml-0.5">大卡</span>
          </p>
        </div>
      </div>

      {/* 餐盤：點一下拿掉一份 */}
      <div className={`w-full min-h-44 sm:min-h-64 rounded-[2.5rem] border-4 border-dashed ${t.border} ${t.soft} flex flex-wrap content-center justify-center gap-x-2 gap-y-3 p-3 sm:p-5`}>
        {onPlate.length === 0 ? (
          <span className="text-sm text-ink-muted text-center px-2">點下面的食物<br />放到盤子上</span>
        ) : (
          onPlate.map((f) => (
            <button
              key={f.id}
              onClick={() => onRemove(f.id)}
              className={`relative leading-none animate-pop cursor-pointer ${plateSize(onPlate.length)}`}
              title={`拿掉一份${f.name}`}
              aria-label={`拿掉一份${f.name}`}
            >
              <FoodIcon emoji={f.emoji} icon={f.icon} />
              {counts[f.id] > 1 && (
                <span className="absolute -top-1 -right-2 min-w-6 h-6 px-1 rounded-full bg-ink text-white text-sm font-sans flex items-center justify-center">
                  {counts[f.id]}
                </span>
              )}
            </button>
          ))
        )}
      </div>
      {onPlate.length > 0 && <p className="text-xs text-ink-muted text-center -mt-1">點盤子上的食物可以拿掉</p>}

      {/* 食物選單：有分類就分排顯示 */}
      {foods.some((f) => f.group) ? (
        FOOD_GROUPS.map((g) => (
          <div key={g.id}>
            <h3 className={`text-sm sm:text-base font-bold mb-1.5 ${t.text}`}>{g.title}</h3>
            <FoodGrid foods={foods.filter((f) => f.group === g.id)} chip={t.chip} onAdd={onAdd} />
          </div>
        ))
      ) : (
        <FoodGrid foods={foods} chip={t.chip} onAdd={onAdd} />
      )}
    </section>
  )
}

function FoodGrid({ foods, chip, onAdd }: { foods: Food[]; chip: string; onAdd: (id: string) => void }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 items-stretch">
      {foods.map((f) => (
        <button
          key={f.id}
          onClick={() => onAdd(f.id)}
          className={`rounded-xl border-2 bg-white px-1 py-1.5 flex flex-col items-center text-center transition-colors cursor-pointer ${chip}`}
        >
          {/* 手機上一格很窄，所以圖、名字、熱量上下排，名字可以換行 */}
          <span className="text-2xl"><FoodIcon emoji={f.emoji} icon={f.icon} /></span>
          <span className="text-sm font-bold leading-tight mt-0.5">{f.name}</span>
          <span className="text-xs tabular-nums font-bold">{f.kcal} 卡</span>
          <span className="text-[11px] leading-tight text-ink-muted">{f.portion}</span>
        </button>
      ))}
    </div>
  )
}
