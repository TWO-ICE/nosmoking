<template>
  <div class="timer-module">
    <!-- 动态样式组件 -->
    <component 
      :is="currentStyleComponent" 
      :quit-time="quitTime"
      :total-days="totalDays"
      :total-hours="totalHours"
      :total-minutes="totalMinutes"
      :total-seconds="totalSeconds"
      :normal-time="normalTime"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Clock, Calendar, Timer, Zap, PlayCircle } from 'lucide-vue-next'
import { useTimerStyle } from '../composables/useTimerStyle'
import ClassicTimerStyle from './timer-styles/ClassicTimerStyle.vue'
import CircularTimerStyle from './timer-styles/CircularTimerStyle.vue'
import GridTimerStyle from './timer-styles/GridTimerStyle.vue'
import LinearTimerStyle from './timer-styles/LinearTimerStyle.vue'

interface Props {
  quitTime: string
}

const props = defineProps<Props>()

// 使用计时器样式状态管理
const { currentTimerStyle, initTimerStyle } = useTimerStyle()

// 样式组件映射
const styleComponents = {
  classic: ClassicTimerStyle,
  circular: CircularTimerStyle,
  grid: GridTimerStyle,
  linear: LinearTimerStyle
}

// 当前样式组件
const currentStyleComponent = computed(() => {
  return styleComponents[currentTimerStyle.value] || ClassicTimerStyle
})

// 当前时间
const currentTime = ref(new Date())
let updateTimer: number | null = null

// 计算时间差（毫秒）
const timeDifference = computed(() => {
  const quitDate = new Date(props.quitTime)
  return currentTime.value.getTime() - quitDate.getTime()
})

// 总天数（精确到小数点后两位，基于毫秒计算实现流畅变化）
const totalDays = computed(() => {
  const days = timeDifference.value / (1000 * 60 * 60 * 24)
  const wholeDays = Math.floor(days)
  const fractionalPart = ((days - wholeDays) * 100) % 100
  return (wholeDays + fractionalPart / 100).toFixed(2)
})

// 总小时数（精确到小数点后两位，基于毫秒计算实现流畅变化）
const totalHours = computed(() => {
  const hours = timeDifference.value / (1000 * 60 * 60)
  const wholeHours = Math.floor(hours)
  const fractionalPart = ((hours - wholeHours) * 100) % 100
  return (wholeHours + fractionalPart / 100).toFixed(2)
})

// 总分钟数（精确到小数点后两位，基于毫秒计算实现流畅变化）
const totalMinutes = computed(() => {
  const minutes = timeDifference.value / (1000 * 60)
  const wholeMinutes = Math.floor(minutes)
  const fractionalPart = ((minutes - wholeMinutes) * 100) % 100
  return (wholeMinutes + fractionalPart / 100).toFixed(2)
})

// 总秒数（精确到小数点后两位，基于毫秒计算实现流畅变化）
const totalSeconds = computed(() => {
  const seconds = timeDifference.value / 1000
  const wholeSeconds = Math.floor(seconds)
  const fractionalPart = Math.floor((timeDifference.value % 1000) / 10) // 每10ms变化一次
  return (wholeSeconds + fractionalPart / 100).toFixed(2)
})

// 正常计时格式（不带小数点）
const normalTime = computed(() => {
  const totalMs = timeDifference.value
  
  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24))
  const hours = Math.floor((totalMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((totalMs % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((totalMs % (1000 * 60)) / 1000)
  
  return {
    days: days.toString().padStart(2, '0'),
    hours: hours.toString().padStart(2, '0'),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0')
  }
})

// 启动定时器
const startUpdateTimer = () => {
  updateTimer = setInterval(() => {
    currentTime.value = new Date()
  }, 10) // 改为10ms更新，实现流畅的小数点变化
}

// 停止定时器
const stopUpdateTimer = () => {
  if (updateTimer) {
    clearInterval(updateTimer)
    updateTimer = null
  }
}

// 生命周期
onMounted(async () => {
  await initTimerStyle()
  startUpdateTimer()
})

onUnmounted(() => {
  stopUpdateTimer()
})
</script>

<style scoped>
.timer-module {
  width: 100%;
}
</style>