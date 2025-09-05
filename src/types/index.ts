// 用户数据接口
export interface UserData {
  startTime: Date; // 戒烟开始时间
  cigarettePrice: number; // 每包香烟价格
  cigarettesPerPack: number; // 每包香烟数量
  dailyConsumption: number; // 每天吸烟数量
  goalItem: CommonItem | null; // 目标物品
}

// 常见物品接口
export interface CommonItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

// 时间统计接口
export interface TimeStats {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
}

// 金钱统计接口
export interface MoneyStats {
  savedMoney: number;
  cigarettesNotSmoked: number;
  packsNotBought: number;
  dailySavings: number;
}

// 目标进度接口
export interface GoalProgress {
  goalItem: CommonItem;
  savedMoney: number;
  remainingAmount: number;
  progressPercentage: number;
  estimatedDaysToGoal: number;
}

// 可购买物品接口
export interface PurchasableItem {
  item: CommonItem;
  quantity: number;
  totalValue: number;
}

// 应用设置接口
export interface AppSettings {
  theme: 'dark' | 'light';
  language: 'zh' | 'en';
  animationEnabled: boolean;
  soundEnabled: boolean;
}

// Cloudflare KV 存储键名
export const KV_KEYS = {
  USER_DATA: 'user_data',
  APP_SETTINGS: 'app_settings'
} as const;

// 动画配置接口
export interface AnimationConfig {
  duration: number;
  ease: string;
  delay?: number;
}

// 组件状态接口
export interface ComponentState {
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}