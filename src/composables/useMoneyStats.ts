import { ref, computed } from 'vue'
import type { MoneyStats } from '@/types/wishlist'

// 全局已花费金额状态
const totalSpent = ref(0)

// 从localStorage加载已花费金额
const loadSpentAmount = () => {
  try {
    const saved = localStorage.getItem('totalSpent')
    if (saved) {
      totalSpent.value = parseFloat(saved) || 0
    }
  } catch (error) {
    console.error('加载已花费金额失败:', error)
  }
}

// 保存已花费金额到localStorage
const saveSpentAmount = () => {
  try {
    localStorage.setItem('totalSpent', totalSpent.value.toString())
  } catch (error) {
    console.error('保存已花费金额失败:', error)
  }
}

// 添加花费
const addSpent = (amount: number) => {
  totalSpent.value += amount
  saveSpentAmount()
}

// 重置花费（可选功能）
const resetSpent = () => {
  totalSpent.value = 0
  saveSpentAmount()
}

export const useMoneyStats = () => {
  // 计算金钱统计
  const getMoneyStats = (currentSavings: number): MoneyStats => {
    const balance = currentSavings - totalSpent.value
    return {
      totalSaved: currentSavings,
      totalSpent: totalSpent.value,
      balance: Math.max(0, balance) // 确保结余不为负数
    }
  }

  return {
    totalSpent: computed(() => totalSpent.value),
    loadSpentAmount,
    saveSpentAmount,
    addSpent,
    resetSpent,
    getMoneyStats
  }
}

// 初始化时加载数据
loadSpentAmount()