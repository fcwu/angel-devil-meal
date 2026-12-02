import { useState } from 'react'
import Panel from './Panel'
import BmrBar from './BmrBar'
import { loadBmr, saveBmr } from './bmr'
import {
  ANGEL_FOODS, DEVIL_FOODS, DEVIL_STARTER,
  GRAMS_PER_SUGAR_CUBE, KCAL_PER_KG, KCAL_PER_WALK_MINUTE,
  type Food,
} from './foods'

type Counts = Record<string, number>

const sum = (foods: Food[], counts: Counts, pick: (f: Food) => number) =>
  foods.reduce((acc, f) => acc + (counts[f.id] ?? 0) * pick(f), 0)

const change = (counts: Counts, id: string, delta: number): Counts => {
  const next = { ...counts, [id]: Math.max(0, (counts[id] ?? 0) + delta) }
  if (next[id] === 0) delete next[id]
  return next
}

const walkTime = (kcal: number) => {
  const min = Math.round(kcal / KCAL_PER_WALK_MINUTE)
  return min >= 60 ? `${Math.floor(min / 60)} 小時 ${min % 60} 分` : `${min} 分鐘`
}

export default function App() {
  const [devil, setDevil] = useState<Counts>(DEVIL_STARTER)
  const [angel, setAngel] = useState<Counts>({})
  const [shareMsg, setShareMsg] = useState('')
  const [bmr, setBmr] = useState<number | null>(loadBmr)

  const devilKcal = sum(DEVIL_FOODS, devil, (f) => f.kcal)
  const angelKcal = sum(ANGEL_FOODS, angel, (f) => f.kcal)
  const devilSugar = sum(DEVIL_FOODS, devil, (f) => f.sugar ?? 0)
  const saved = devilKcal - angelKcal
  const bothChosen = devilKcal > 0 && angelKcal > 0
  const cubes = Math.round(devilSugar / GRAMS_PER_SUGAR_CUBE)
  const monthKg = ((saved * 30) / KCAL_PER_KG).toFixed(1)

  const reset = () => {
    setDevil({})
    setAngel({})
    setShareMsg('')
  }

  const share = async () => {
    const text = saved > 0
      ? `我的方便餐 ${devilKcal} 大卡，換成原型食物只要 ${angelKcal} 大卡，省下 ${saved} 大卡！😇`
      : `我的方便餐 ${devilKcal} 大卡 vs 原型食物餐 ${angelKcal} 大卡，你會怎麼選？`
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: '天使與惡魔的餐盤', text, url })
        return
      }
      await navigator.clipboard.writeText(`${text}\n${url}`)
      setShareMsg('已複製，可以貼到 LINE 分享 👍')
    } catch {
      /* 使用者取消分享 */
    }
  }

  return (
    <main className="min-h-screen px-3 py-4 sm:px-6 sm:py-8">
      {/* 白板 */}
      <div className="max-w-4xl mx-auto rounded-3xl bg-board border-[10px] border-frame shadow-xl px-3 py-5 sm:px-8 sm:py-8">

        <div className="mb-4">
          <BmrBar bmr={bmr} onChange={(v) => { setBmr(v); if (v !== null) saveBmr(v) }} />
        </div>

        <div className="relative grid grid-cols-2 gap-3 sm:gap-8">
          {/* 中間的白板分隔線 */}
          <div className="absolute inset-y-0 left-1/2 border-l-2 border-dashed border-frame" aria-hidden="true" />
          {/* 重來：放在兩邊標題中間 */}
          <button
            onClick={reset}
            aria-label="重來"
            title="重來"
            className="absolute left-1/2 top-0 -translate-x-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-ink/20 bg-white shadow-sm flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink/40 active:scale-95 transition cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 11a8 8 0 1 0-2.3 5.7" />
              <path d="M20 4v7h-7" />
            </svg>
          </button>
          <Panel
            side="devil"
            foods={DEVIL_FOODS}
            counts={devil}
            total={devilKcal}
            bmr={bmr}
            onAdd={(id) => setDevil((c) => change(c, id, 1))}
            onRemove={(id) => setDevil((c) => change(c, id, -1))}
          />
          <Panel
            side="angel"
            foods={ANGEL_FOODS}
            counts={angel}
            total={angelKcal}
            bmr={bmr}
            onAdd={(id) => setAngel((c) => change(c, id, 1))}
            onRemove={(id) => setAngel((c) => change(c, id, -1))}
          />
        </div>

        {/* 比較結果：兩邊都選了才出現 */}
        {bothChosen && (
          <section className="mt-5 rounded-2xl border-2 border-ink/15 bg-white px-4 py-4 sm:px-6" aria-live="polite">
            <div className="space-y-3">
              <p className="text-center text-lg sm:text-2xl font-bold">
                {saved > 0 ? (
                  <>選原型食物，這一餐少吃 <span className="text-angel text-2xl sm:text-3xl tabular-nums">{saved}</span> 大卡！</>
                ) : (
                  <>原型食物比較多了 <span className="text-devil tabular-nums">{-saved}</span> 大卡，拿掉一些吧</>
                )}
              </p>
              <ul className="grid sm:grid-cols-3 gap-2 text-sm sm:text-base">
                <li className="rounded-xl bg-devil-soft px-3 py-2">
                  🚶 方便餐要快走 <b className="text-devil">{walkTime(devilKcal)}</b> 才消耗得掉
                  <span className="block text-ink-muted">原型食物只要 {walkTime(angelKcal)}</span>
                </li>
                <li className="rounded-xl bg-devil-soft px-3 py-2">
                  🍬 方便餐裡有 <b className="text-devil">{cubes} 顆方糖</b>
                  {cubes > 0 && (
                    <span className="block mt-1 leading-none" aria-hidden="true">
                      {Array.from({ length: Math.min(cubes, 30) }, (_, i) => (
                        <span key={i} className="inline-block w-3 h-3 mr-0.5 mb-0.5 rounded-sm bg-white border border-devil/40" />
                      ))}
                    </span>
                  )}
                </li>
                <li className="rounded-xl bg-angel-soft px-3 py-2">
                  📅 每天這樣換一餐，一個月約少 <b className="text-angel">{saved > 0 ? monthKg : '0'} 公斤</b> 脂肪
                </li>
              </ul>
            </div>
            <div className="mt-4 flex justify-center">
              <button
                onClick={share}
                className="rounded-full border-2 border-ink/20 bg-white font-bold px-5 py-2.5 hover:border-ink/40 active:scale-95 transition cursor-pointer"
              >
                📤 分享結果
              </button>
            </div>
            {shareMsg && <p className="text-center text-sm text-angel mt-2">{shareMsg}</p>}
          </section>
        )}

        {/* QR Code：讓看到的人掃描來體驗 */}
        <figure className="mt-8 flex flex-col items-center">
          <img src="/qr.svg" alt="掃描 QR Code 打開這個網頁" width={160} height={160}
            className="w-36 h-36 sm:w-40 sm:h-40 rounded-xl border-2 border-ink/10 bg-white p-2" />
          <figcaption className="mt-2 text-center">
            <span className="block font-bold">📱 掃描 QR Code，一起來體驗</span>
            <span className="block text-xs text-ink-muted">meal.dorowu.cc</span>
          </figcaption>
        </figure>

        <p className="text-center text-xs text-ink-muted mt-4">熱量為約略值，實際依份量與做法不同。</p>
      </div>
    </main>
  )
}
