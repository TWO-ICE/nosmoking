import { ref, computed } from 'vue'
import type { UserSettings } from '../types/user'
import { getUserData, updateUserData } from '../utils/storage'

type TimerStyle = 'classic' | 'circular' | 'grid' | 'linear'

// 全局状态
const currentTimerStyle = ref<TimerStyle>('classic')

// 计时器样式配置
const timerStyleConfig = {
  classic: {
    name: '经典数字',
    description: '传统的数字显示风格',
    preview: '04 : 07 : 37 : 47'
  },
  circular: {
    name: '圆形进度',
    description: '圆形进度条显示',
    preview: '圆形进度环'
  },
  grid: {
    name: '卡片网格',
    description: '网格卡片布局',
    preview: '网格布局'
  },
  linear: {
    name: '简约线性',
    description: '线性进度条风格',
    preview: '线性进度条'
  }
}

export const useTimerStyle = () => {
  // 初始化计时器样式
  const initTimerStyle = async () => {
    try {
      const userData = await getUserData()
      if (userData?.settings?.timerStyle) {
        currentTimerStyle.value = userData.settings.timerStyle
      }
    } catch (error) {
      console.error('Failed to load timer style:', error)
    }
  }

  // 切换计时器样式
  const setTimerStyle = async (style: TimerStyle) => {
    try {
      currentTimerStyle.value = style
      
      // 更新用户数据
      const userData = await getUserData()
      if (userData) {
        await updateUserData({
          settings: {
            ...userData.settings,
            timerStyle: style
          }
        })
      }
    } catch (error) {
      console.error('Failed to save timer style:', error)
      throw new Error('保存计时器样式失败')
    }
  }

  // 获取样式配置
  const getStyleConfig = (style: TimerStyle) => {
    return timerStyleConfig[style]
  }

  // 获取所有样式选项
  const getAllStyles = () => {
    return Object.entries(timerStyleConfig).map(([key, config]) => ({
      id: key as TimerStyle,
      ...config
    }))
  }

  // 计算属性：当前样式配置
  const currentStyleConfig = computed(() => {
    return timerStyleConfig[currentTimerStyle.value]
  })

  return {
    // 状态
    currentTimerStyle: computed(() => currentTimerStyle.value),
    currentStyleConfig,
    
    // 方法
    initTimerStyle,
    setTimerStyle,
    getStyleConfig,
    getAllStyles
  }
}

// 导出类型
export type { TimerStyle }