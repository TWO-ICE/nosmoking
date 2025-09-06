export interface UserSettings {
  pricePerPack: number
  cigarettesPerDay: number
  cigarettesPerPack: number
  timerStyle: 'classic' | 'circular' | 'grid' | 'linear'
}

export interface Goal {
  name: string
  price: number
  image?: string // 图片URL或base64
  createdAt: Date
}

export interface UserData {
  quitTime: string
  settings: UserSettings
  goal?: Goal
}

export interface PurchasableItem {
  name: string
  price: number
  quantity: string
  category: string
}

export interface CommonItem {
  id: string
  name: string
  price: number
  category: string
}

export interface HealthMetrics {
  heartRiskReduction: number
  lungFunctionImprovement: number
  coronaryRiskReduction: number
  strokeRiskReduction: number
  lungCancerRiskReduction: number
}

export interface TimeMetrics {
  totalDays: number
  totalHours: number
  totalMinutes: number
  totalSeconds: number
  normalTime: {
    days: number
    hours: number
    minutes: number
    seconds: number
  }
}

export interface MoneyMetrics {
  savedAmount: number
  goalProgress: number
  purchasableItems: PurchasableItem[]
}