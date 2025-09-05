<template>
  <div class="timer-module">
    <!-- 模块标题 -->
    <div class="module-header">
      <h2 class="module-title">
        <Clock class="w-5 h-5" />
        戒烟计时
      </h2>
      <div class="update-indicator">
        <div class="pulse-dot"></div>
        <span class="update-text">实时更新</span>
      </div>
    </div>

    <!-- 主要时间显示 -->
    <div class="main-timer">
      <div class="normal-time-display">
        <div class="time-block">
          <div class="time-value-container">
            <span class="time-value">{{ normalTime.days }}</span>
          </div>
          <div class="time-unit-label">天</div>
        </div>
        <div class="time-separator">:</div>
        <div class="time-block">
          <div class="time-value-container">
            <span class="time-value">{{ normalTime.hours }}</span>
          </div>
          <div class="time-unit-label">时</div>
        </div>
        <div class="time-separator">:</div>
        <div class="time-block">
          <div class="time-value-container">
            <span class="time-value">{{ normalTime.minutes }}</span>
          </div>
          <div class="time-unit-label">分</div>
        </div>
        <div class="time-separator">:</div>
        <div class="time-block">
          <div class="time-value-container">
            <span class="time-value">{{ normalTime.seconds }}</span>
          </div>
          <div class="time-unit-label">秒</div>
        </div>
      </div>
    </div>

    <!-- 详细统计 -->
    <div class="stats-grid">
      <div class="stat-item">
        <Zap class="w-4 h-4 text-cyan-400" />
        <div class="stat-content">
          <div class="stat-value">{{ totalSeconds }}</div>
          <div class="stat-label">总秒数</div>
        </div>
      </div>
      
      <div class="stat-item">
        <Timer class="w-4 h-4 text-cyan-400" />
        <div class="stat-content">
          <div class="stat-value">{{ totalMinutes }}</div>
          <div class="stat-label">总分钟</div>
        </div>
      </div>
      
      <div class="stat-item">
        <Clock class="w-4 h-4 text-cyan-400" />
        <div class="stat-content">
          <div class="stat-value">{{ totalHours }}</div>
          <div class="stat-label">总小时</div>
        </div>
      </div>
      
      <div class="stat-item">
        <Calendar class="w-4 h-4 text-cyan-400" />
        <div class="stat-content">
          <div class="stat-value">{{ totalDays }}</div>
          <div class="stat-label">总天数</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Clock, Calendar, Timer, Zap, PlayCircle } from 'lucide-vue-next'

interface Props {
  quitTime: string
}

const props = defineProps<Props>()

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
onMounted(() => {
  startUpdateTimer()
})

onUnmounted(() => {
  stopUpdateTimer()
})
</script>

<style scoped>
.module-header {
  @apply flex items-center justify-between;
  @apply p-4 border-b border-white/10;
}

.module-title {
  @apply flex items-center gap-2;
  @apply text-lg font-bold text-white;
}

.main-timer {
  @apply flex items-center justify-center;
  @apply p-6;
}

.normal-time-display {
  @apply flex items-center gap-2;
}

.time-block {
  @apply flex flex-col items-center;
  @apply bg-white/5 rounded-xl;
  @apply p-4 min-w-[80px];
  @apply border border-cyan-500/20;
}

.time-value-container {
  @apply relative;
  @apply flex items-center justify-center;
}

.time-value {
  @apply text-4xl font-bold font-mono;
  @apply bg-gradient-to-r from-cyan-400 to-blue-400;
  @apply bg-clip-text text-transparent;
  @apply leading-none;
}

.time-unit-label {
  @apply text-sm text-cyan-300;
  @apply font-medium;
  @apply mt-2;
  @apply text-center;
}

.time-separator {
  @apply text-cyan-400 text-3xl font-bold;
  @apply mx-2;
  @apply leading-none;
}

.stats-grid {
  @apply grid grid-cols-2 gap-3 p-4;
}

.stat-item {
  @apply flex items-center gap-3;
  @apply bg-white/5 rounded-lg;
  @apply p-3 border border-white/10;
  @apply transition-all duration-300;
  @apply hover:bg-white/10;
}

.stat-content {
  @apply flex-1;
}

.stat-value {
  @apply text-lg font-bold font-mono;
  @apply bg-gradient-to-r from-cyan-400 to-blue-400;
  @apply bg-clip-text text-transparent;
}

.stat-label {
  @apply text-xs text-cyan-300;
}

/* 更新指示器 */
.update-indicator {
  @apply flex items-center gap-2;
  @apply text-xs text-cyan-400;
}

.pulse-dot {
  @apply w-2 h-2 rounded-full;
  @apply bg-cyan-400;
  animation: pulse 2s infinite;
}

.update-text {
  @apply text-cyan-300;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .main-timer {
    @apply p-4;
  }
  
  .time-block {
    @apply p-3 min-w-[70px];
  }
  
  .time-value {
    @apply text-3xl;
  }
  
  .time-separator {
    @apply text-2xl;
    @apply mx-1.5;
  }
  
  .time-unit-label {
    @apply text-xs;
    @apply mt-1;
  }
  
  .stats-grid {
    @apply grid-cols-1 gap-2;
  }
  
  .stat-item {
    @apply p-2;
  }
  
  .stat-value {
    @apply text-base;
  }
}
</style>