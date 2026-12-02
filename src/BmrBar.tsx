import { useState } from 'react'
import { BMR_MAX, BMR_MIN, DEFAULT_DAILY_KCAL, calcBmr, type Sex } from './bmr'

const small =
  'min-w-0 rounded-lg border-2 border-ink/15 bg-white px-2 py-1 text-base tabular-nums text-center focus:outline-none focus:border-angel'

// 白板上方的一列：直接輸入基礎代謝率，或展開「幫我算」
export default function BmrBar({ bmr, onChange }: { bmr: number | null; onChange: (bmr: number | null) => void }) {
  const [text, setText] = useState(bmr ? String(bmr) : '')
  const [open, setOpen] = useState(false)
  const [sex, setSex] = useState<Sex>('female')
  const [age, setAge] = useState('')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')

  const update = (v: string) => {
    setText(v)
    const n = Number(v)
    onChange(n >= BMR_MIN && n <= BMR_MAX ? Math.round(n) : null)
  }

  const calculated =
    Number(age) > 0 && Number(height) > 0 && Number(weight) > 0
      ? calcBmr(sex, Number(age), Number(height), Number(weight))
      : null
  const calcValid = calculated !== null && calculated >= BMR_MIN && calculated <= BMR_MAX
  const invalid = text !== '' && bmr === null

  return (
    <div className={`mx-auto max-w-md rounded-2xl border-2 px-3 py-2 ${bmr === null ? 'border-halo bg-[#fff8e1]' : 'border-ink/10 bg-white'}`}>
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <label htmlFor="bmr" className="text-sm sm:text-base font-bold whitespace-nowrap">我的基礎代謝率</label>
        <span className="flex items-center gap-1">
          <input id="bmr" className={`${small} w-20`} inputMode="numeric" value={text}
            onChange={(e) => update(e.target.value)} placeholder="2000" />
          <span className="text-sm whitespace-nowrap">大卡</span>
        </span>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open}
          className="text-sm text-angel font-bold underline underline-offset-2 cursor-pointer whitespace-nowrap">
          {open ? '收起' : '不知道？幫我算'}
        </button>
      </div>
      {invalid && <p className="text-xs text-devil text-center mt-1">請輸入 {BMR_MIN}～{BMR_MAX} 之間的數字</p>}
      {bmr === null && !invalid && (
        <p className="text-xs text-ink-muted text-center mt-1">還沒填的話，圓圈先用一天 {DEFAULT_DAILY_KCAL} 大卡計算百分比</p>
      )}

      {open && (
        <div className="mt-2 pt-2 border-t border-ink/10">
          <div className="grid grid-cols-[auto_1fr_1fr_1fr] gap-1.5 items-end text-xs text-ink-muted">
            <div className="flex rounded-lg border-2 border-ink/15 overflow-hidden self-end">
              {([['female', '女'], ['male', '男']] as const).map(([s, label]) => (
                <button key={s} onClick={() => setSex(s)} aria-pressed={sex === s}
                  className={`px-2.5 py-1 text-base font-bold cursor-pointer ${sex === s ? 'bg-angel text-white' : 'bg-white text-ink-muted'}`}>
                  {label}
                </button>
              ))}
            </div>
            <label>年齡<input className={`${small} w-full`} inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} placeholder="40" /></label>
            <label>身高 cm<input className={`${small} w-full`} inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="160" /></label>
            <label>體重 kg<input className={`${small} w-full`} inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="60" /></label>
          </div>
          <div className="mt-2 flex items-center justify-center gap-2 text-sm">
            <span className="text-ink-muted">
              {calculated !== null ? <>算出來約 <b className="text-ink tabular-nums">{calculated}</b> 大卡</> : '填好就會算出來'}
            </span>
            <button disabled={!calcValid}
              onClick={() => { update(String(calculated)); setOpen(false) }}
              className="rounded-full bg-angel text-white font-bold px-3 py-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
              用這個數字
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
