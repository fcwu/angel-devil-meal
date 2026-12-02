// 基礎代謝率（BMR）：Mifflin-St Jeor 公式
export type Sex = 'female' | 'male'

export function calcBmr(sex: Sex, age: number, heightCm: number, weightKg: number): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age
  return Math.round(sex === 'male' ? base + 5 : base - 161)
}

// 還沒填基礎代謝率時，先用這個數字算百分比（營養標示的每日參考熱量）
export const DEFAULT_DAILY_KCAL = 2000

export const BMR_MIN = 800
export const BMR_MAX = 3500

const KEY = 'adm-bmr'

// 只是記住這台裝置上次填的數字，方便下次打開；讀不到就重新設定
export function loadBmr(): number | null {
  try {
    const n = Number(localStorage.getItem(KEY))
    return n >= BMR_MIN && n <= BMR_MAX ? n : null
  } catch {
    return null
  }
}

export function saveBmr(bmr: number) {
  try {
    localStorage.setItem(KEY, String(bmr))
  } catch {
    /* 無痕模式等情況存不了，沒關係 */
  }
}
