// 食物清單：熱量、糖都是「約略值」，參考衛福部食品營養成分資料庫與常見包裝標示。
// 要新增或修改食物，只要改這個檔案。
// sugar：添加糖（公克），用來換算成方糖（1 顆約 4 公克）。

import type { IconName } from './icons'

export type Side = 'devil' | 'angel'

// 原型食物的分類（依序顯示）
export const FOOD_GROUPS = [
  { id: 'starch', title: '澱粉食物' },
  { id: 'protein', title: '蛋白質食物' },
  { id: 'veg', title: '蔬菜類食物' },
  { id: 'drink', title: '飲品' },
] as const
export type FoodGroup = (typeof FOOD_GROUPS)[number]['id']

export interface Food {
  id: string
  name: string
  emoji: string
  icon?: IconName
  portion: string
  kcal: number
  sugar?: number
  group?: FoodGroup
}

export const DEVIL_FOODS: Food[] = [
  { id: 'burger', name: '漢堡', emoji: '🍔', portion: '1 個', kcal: 530, sugar: 9 },
  { id: 'fries', name: '薯條', emoji: '🍟', portion: '中份', kcal: 340 },
  { id: 'cola', name: '可樂', emoji: '🥤', portion: '中杯', kcal: 210, sugar: 53 },
  { id: 'bento', name: '便當', emoji: '🍱', portion: '排骨／雞腿 1 個', kcal: 800 },
  { id: 'beef-noodles', name: '牛肉麵', emoji: '🍜', portion: '1 碗', kcal: 700 },
  { id: 'sesame-noodles', name: '麻醬麵', emoji: '🍝', portion: '1 碗', kcal: 550 },
  { id: 'cold-noodles', name: '涼麵', emoji: '🍝', icon: 'cold-noodles', portion: '1 份含醬', kcal: 500 },
  { id: 'rice-ball', name: '飯糰', emoji: '🍙', icon: 'rice-roll', portion: '傳統 1 個', kcal: 450 },
  { id: 'boba', name: '珍珠奶茶', emoji: '🧋', portion: '全糖大杯', kcal: 650, sugar: 55 },
  { id: 'chicken-cutlet', name: '炸雞排', emoji: '🍗', portion: '1 片', kcal: 630 },
  { id: 'popcorn-chicken', name: '鹽酥雞', emoji: '🍢', portion: '1 份', kcal: 540 },
  { id: 'fried-chicken', name: '炸雞', emoji: '🍖', portion: '2 塊', kcal: 500 },
  { id: 'pizza', name: '披薩', emoji: '🍕', portion: '2 片', kcal: 560 },
  { id: 'instant-noodles', name: '泡麵', emoji: '🍜', icon: 'cup-noodles', portion: '1 碗', kcal: 450 },
  { id: 'chips', name: '洋芋片', emoji: '🥔', icon: 'chips-bag', portion: '1 包', kcal: 400 },
  { id: 'donut', name: '甜甜圈', emoji: '🍩', portion: '1 個', kcal: 300, sugar: 15 },
  { id: 'cake', name: '蛋糕', emoji: '🍰', portion: '1 片', kcal: 350, sugar: 30 },
]

export const ANGEL_FOODS: Food[] = [
  { id: 'white-rice', name: '白飯', emoji: '🍚', portion: '1 碗', kcal: 280, group: 'starch' },
  { id: 'brown-rice', name: '糙米飯', emoji: '🍚', icon: 'brown-rice', portion: '1 碗', kcal: 280, group: 'starch' },
  { id: 'toast', name: '吐司', emoji: '🍞', portion: '2 片', kcal: 160, group: 'starch' },
  { id: 'sweet-potato', name: '地瓜', emoji: '🍠', portion: '1 條', kcal: 180, group: 'starch' },
  { id: 'corn', name: '玉米', emoji: '🌽', portion: '1 根', kcal: 130, group: 'starch' },
  { id: 'potato', name: '馬鈴薯', emoji: '🥔', portion: '1 顆', kcal: 120, group: 'starch' },
  { id: 'carrot', name: '紅蘿蔔', emoji: '🥕', portion: '1 根', kcal: 40, group: 'starch' },
  { id: 'chicken-leg', name: '烤雞腿', emoji: '🍗', portion: '去皮 1 隻', kcal: 220, group: 'protein' },
  { id: 'chicken-breast', name: '雞胸肉', emoji: '🐔', portion: '1 份', kcal: 165, group: 'protein' },
  { id: 'salmon', name: '鮭魚', emoji: '🐟', portion: '1 片', kcal: 200, group: 'protein' },
  { id: 'egg', name: '全蛋', emoji: '🥚', icon: 'egg-whole', portion: '1 顆', kcal: 75, group: 'protein' },
  { id: 'egg-white', name: '蛋白', emoji: '🥚', icon: 'egg-white', portion: '1 顆份', kcal: 17, group: 'protein' },
  { id: 'tofu', name: '豆腐', emoji: '🧈', portion: '半盒', kcal: 90, group: 'protein' },
  { id: 'greens', name: '燙青菜', emoji: '🥬', portion: '1 盤', kcal: 30, group: 'veg' },
  { id: 'broccoli', name: '花椰菜', emoji: '🥦', portion: '1 盤', kcal: 35, group: 'veg' },
  { id: 'tea', name: '無糖茶', emoji: '🍵', portion: '1 杯', kcal: 0, group: 'drink' },
  { id: 'coffee', name: '咖啡', emoji: '☕', portion: '黑咖啡 1 杯', kcal: 5, group: 'drink' },
  { id: 'seaweed-soup', name: '紫菜蛋花湯', emoji: '🍲', portion: '1 碗', kcal: 60, group: 'drink' },
  { id: 'ginger-seaweed-soup', name: '薑絲紫菜湯', emoji: '🥣', portion: '不加蛋 1 碗', kcal: 20, group: 'drink' },
  { id: 'milk', name: '牛奶', emoji: '🥛', portion: '鮮奶 1 杯', kcal: 150, group: 'drink' },
  { id: 'soy-milk', name: '豆漿', emoji: '🥛', icon: 'soy-milk', portion: '無糖 1 杯', kcal: 100, group: 'drink' },
]

// 預設惡魔餐：漢堡 + 薯條 + 可樂
export const DEVIL_STARTER: Record<string, number> = {
  burger: 1,
  fries: 1,
  cola: 1,
}

// 快走約每分鐘消耗 4 大卡（以 60 公斤成人估算）
export const KCAL_PER_WALK_MINUTE = 4
export const GRAMS_PER_SUGAR_CUBE = 4
// 約 7700 大卡 ≈ 1 公斤脂肪
export const KCAL_PER_KG = 7700
