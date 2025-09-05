import type { UserSettings, UserData, CommonItem, PurchasableItem } from '../types/user';
import type { TimeStats, MoneyStats, GoalProgress } from '../types';
import { commonItems } from '../data/commonItems';

/**
 * 计算戒烟时长统计
 * @param quitDate 戒烟开始日期
 * @returns 时间统计对象
 */
export const calculateTimeStats = (quitDate: string): TimeStats => {
  const startTime = new Date(quitDate).getTime();
  const currentTime = Date.now();
  const diffMs = currentTime - startTime;

  // 确保时间差为正数
  if (diffMs < 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalHours: 0,
      totalMinutes: 0,
      totalSeconds: 0
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  const days = totalDays;
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;

  return {
    days: parseFloat(days.toFixed(2)),
    hours: parseFloat(hours.toFixed(2)),
    minutes: parseFloat(minutes.toFixed(2)),
    seconds: parseFloat(seconds.toFixed(2)),
    totalHours: parseFloat(totalHours.toFixed(2)),
    totalMinutes: parseFloat(totalMinutes.toFixed(2)),
    totalSeconds: parseFloat(totalSeconds.toFixed(2))
  };
};

/**
 * 计算精确的时间统计（包含小数部分）
 * @param quitDate 戒烟开始日期
 * @returns 精确时间统计对象
 */
export const calculatePreciseTimeStats = (quitDate: string): TimeStats => {
  const startTime = new Date(quitDate).getTime();
  const currentTime = Date.now();
  const diffMs = currentTime - startTime;

  if (diffMs < 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalHours: 0,
      totalMinutes: 0,
      totalSeconds: 0
    };
  }

  const totalSeconds = diffMs / 1000;
  const totalMinutes = totalSeconds / 60;
  const totalHours = totalMinutes / 60;
  const totalDays = totalHours / 24;

  const days = Math.floor(totalDays);
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;

  return {
    days: parseFloat(days.toFixed(2)),
    hours: parseFloat(hours.toFixed(2)),
    minutes: parseFloat(minutes.toFixed(2)),
    seconds: parseFloat(seconds.toFixed(2)),
    totalHours: parseFloat(totalHours.toFixed(2)),
    totalMinutes: parseFloat(totalMinutes.toFixed(2)),
    totalSeconds: parseFloat(totalSeconds.toFixed(2))
  };
};

/**
 * 计算节省的金钱统计
 * @param settings 用户设置
 * @param timeStats 时间统计
 * @returns 金钱统计对象
 */
export const calculateMoneyStats = (settings: UserSettings, timeStats: TimeStats): MoneyStats => {
  const { pricePerPack, cigarettesPerDay, cigarettesPerPack } = settings;
  
  // 计算每支香烟的价格
  const pricePerCigarette = pricePerPack / cigarettesPerPack;
  
  // 计算总共没有吸的香烟数量
  const cigarettesNotSmoked = (timeStats.totalHours / 24) * cigarettesPerDay;
  
  // 计算节省的金钱
  const savedMoney = cigarettesNotSmoked * pricePerCigarette;
  
  // 计算没有购买的香烟包数
  const packsNotBought = cigarettesNotSmoked / cigarettesPerPack;

  // 计算每日节省金额
  const dailySavings = cigarettesPerDay * pricePerCigarette;

  return {
    savedMoney: parseFloat(savedMoney.toFixed(2)),
    cigarettesNotSmoked: parseFloat(cigarettesNotSmoked.toFixed(2)),
    packsNotBought: parseFloat(packsNotBought.toFixed(2)),
    dailySavings: parseFloat(dailySavings.toFixed(2))
  };
};

/**
 * 计算目标进度
 * @param savedMoney 已节省的金钱
 * @param goalItem 目标物品
 * @param dailySavings 每日节省金额
 * @returns 目标进度对象
 */
export const calculateGoalProgress = (
  savedMoney: number,
  goalItem: CommonItem,
  dailySavings: number
): GoalProgress => {
  const goalPrice = goalItem.price;
  const progressPercentage = Math.min((savedMoney / goalPrice) * 100, 100);
  const remainingAmount = Math.max(goalPrice - savedMoney, 0);
  const estimatedDays = dailySavings > 0 ? Math.ceil(remainingAmount / dailySavings) : 0;

  return {
    goalItem,
    savedMoney: parseFloat(savedMoney.toFixed(2)),
    remainingAmount: parseFloat(remainingAmount.toFixed(2)),
    progressPercentage: parseFloat(progressPercentage.toFixed(2)),
    estimatedDaysToGoal: estimatedDays
  };
};

/**
 * 计算每日节省金额
 * @param settings 用户设置
 * @returns 每日节省金额
 */
export const calculateDailySavings = (settings: UserSettings): number => {
  const { pricePerPack, cigarettesPerDay, cigarettesPerPack } = settings;
  const pricePerCigarette = pricePerPack / cigarettesPerPack;
  return parseFloat((cigarettesPerDay * pricePerCigarette).toFixed(2));
};

/**
 * 根据当前节省金额计算可购买的物品
 * @param savedMoney 已节省的金钱
 * @param itemCount 返回物品数量
 * @returns 可购买物品数组
 */
export const calculatePurchasableItems = (
  savedMoney: number,
  itemCount: number = 4
): PurchasableItem[] => {
  // 获取随机物品
  const randomItems = [...commonItems]
    .sort(() => 0.5 - Math.random())
    .slice(0, itemCount * 2); // 获取更多物品以便筛选

  const purchasableItems: PurchasableItem[] = [];

  for (const item of randomItems) {
    if (purchasableItems.length >= itemCount) break;
    
    const quantity = Math.floor(savedMoney / item.price);
    if (quantity > 0) {
      purchasableItems.push({
        name: item.name,
        price: item.price,
        quantity: quantity.toString(),
        category: item.category
      });
    }
  }

  // 如果可购买物品不足，添加一些便宜的物品
  if (purchasableItems.length < itemCount) {
    const cheapItems = commonItems
      .filter(item => item.price <= savedMoney)
      .filter(item => !purchasableItems.some(p => p.name === item.name))
      .sort((a, b) => a.price - b.price)
      .slice(0, itemCount - purchasableItems.length);

    for (const item of cheapItems) {
      const quantity = Math.floor(savedMoney / item.price);
      purchasableItems.push({
        name: item.name,
        price: item.price,
        quantity: quantity.toString(),
        category: item.category
      });
    }
  }

  return purchasableItems;
};

/**
 * 格式化金额显示
 * @param amount 金额
 * @returns 格式化后的金额字符串
 */
export const formatMoney = (amount: number): string => {
  return `¥${amount.toFixed(2)}`;
};

/**
 * 格式化时间显示
 * @param value 时间值
 * @param unit 时间单位
 * @returns 格式化后的时间字符串
 */
export const formatTime = (value: number, unit: string): string => {
  return `${value.toFixed(2)}${unit}`;
};

/**
 * 验证用户数据
 * @param userData 用户数据
 * @returns 验证结果
 */
export const validateUserData = (userData: Partial<UserData>): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!userData.quitTime) {
    errors.push('戒烟开始日期不能为空');
  } else {
    const quitTime = new Date(userData.quitTime);
    if (isNaN(quitTime.getTime())) {
      errors.push('戒烟开始日期格式无效');
    } else if (quitTime.getTime() > Date.now()) {
      errors.push('戒烟开始日期不能是未来时间');
    }
  }

  if (!userData.settings?.pricePerPack || userData.settings.pricePerPack <= 0) {
    errors.push('香烟价格必须大于0');
  }

  if (!userData.settings?.cigarettesPerDay || userData.settings.cigarettesPerDay <= 0) {
    errors.push('每日吸烟数量必须大于0');
  }

  if (!userData.settings?.cigarettesPerPack || userData.settings.cigarettesPerPack <= 0) {
    errors.push('每包香烟数量必须大于0');
  }

  // 目标价格验证已移除，因为goal是可选的

  return {
    isValid: errors.length === 0,
    errors
  };
};