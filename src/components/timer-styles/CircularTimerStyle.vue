<template>
  <div class="circular-timer-style">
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

    <!-- 圆形进度显示 -->
    <div class="main-timer">
      <div class="circular-container">
        <!-- 天数圆形进度 -->
        <div class="circular-progress-wrapper">
          <div class="circular-progress">
            <svg class="progress-ring" width="120" height="120">
              <circle
                class="progress-ring-background"
                cx="60"
                cy="60"
                r="50"
                fill="transparent"
                stroke="var(--border-primary)"
                stroke-width="8"
              />
              <circle
                class="progress-ring-progress"
                cx="60"
                cy="60"
                r="50"
                fill="transparent"
                stroke="var(--accent-blue)"
                stroke-width="8"
                stroke-linecap="round"
                :stroke-dasharray="circumference"
                :stroke-dashoffset="dayProgressOffset"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div class="progress-content">
              <div class="progress-value">{{ normalTime.days }}</div>
              <div class="progress-label">天</div>
            </div>
          </div>
        </div>

        <!-- 时分秒显示 -->
        <div class="time-details">
          <div class="time-row">
            <div class="time-item">
              <span class="time-value">{{ normalTime.hours }}</span>
              <span class="time-label">时</span>
            </div>
            <div class="time-item">
              <span class="time-value">{{ normalTime.minutes }}</span>
              <span class="time-label">分</span>
            </div>
            <div class="time-item">
              <span class="time-value">{{ normalTime.seconds }}</span>
              <span class="time-label">秒</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 详细统计 -->
    <div class="stats-container">
      <div class="stat-grid">
        <div class="stat-card">
          <Zap class="w-5 h-5 text-white" />
          <div class="stat-info">
            <div class="stat-value">{{ totalSeconds }}</div>
            <div class="stat-label">总秒数</div>
          </div>
        </div>
        
        <div class="stat-card">
          <Timer class="w-5 h-5 text-white" />
          <div class="stat-info">
            <div class="stat-value">{{ totalMinutes }}</div>
            <div class="stat-label">总分钟</div>
          </div>
        </div>
        
        <div class="stat-card">
          <Clock class="w-5 h-5 text-white" />
          <div class="stat-info">
            <div class="stat-value">{{ totalHours }}</div>
            <div class="stat-label">总小时</div>
          </div>
        </div>
        
        <div class="stat-card">
          <Calendar class="w-5 h-5 text-white" />
          <div class="stat-info">
            <div class="stat-value">{{ totalDays }}</div>
            <div class="stat-label">总天数</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Clock, Calendar, Timer, Zap } from 'lucide-vue-next'

interface Props {
  normalTime: {
    days: string
    hours: string
    minutes: string
    seconds: string
  }
  totalSeconds: string
  totalMinutes: string
  totalHours: string
  totalDays: string
}

const props = defineProps<Props>()

// 圆形进度计算
const circumference = 2 * Math.PI * 50 // r=50

const dayProgressOffset = computed(() => {
  const days = parseInt(props.normalTime.days)
  const hours = parseInt(props.normalTime.hours)
  const progress = (hours / 24) * 100 // 基于24小时的进度
  const offset = circumference - (progress / 100) * circumference
  return offset
})
</script>

<style scoped>
.circular-timer-style {
  background: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: 8px;
}

.module-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--border-primary);
}

.module-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.main-timer {
  padding: 24px;
}

.circular-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.circular-progress-wrapper {
  display: flex;
  justify-content: center;
}

.circular-progress {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-ring {
  transform: rotate(-90deg);
}

.progress-ring-progress {
  transition: stroke-dashoffset 0.3s ease;
}

.progress-content {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.progress-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1;
}

.progress-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
  margin-top: 4px;
}

.time-details {
  width: 100%;
  max-width: 300px;
}

.time-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.time-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: 6px;
  padding: 12px;
  flex: 1;
}

.time-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1;
}

.time-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  margin-top: 4px;
}

.stats-container {
  padding: 16px;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: 6px;
  padding: 16px;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 1rem;
  color: var(--text-primary);
  font-weight: 600;
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  margin-top: 2px;
}

/* 更新指示器 */
.update-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background-color: var(--accent-blue);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.update-text {
  color: var(--text-secondary);
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .main-timer {
    padding: 16px;
  }
  
  .circular-container {
    gap: 16px;
  }
  
  .progress-ring {
    width: 100px;
    height: 100px;
  }
  
  .progress-value {
    font-size: 1.5rem;
  }
  
  .progress-label {
    font-size: 0.75rem;
  }
  
  .time-row {
    gap: 8px;
  }
  
  .time-item {
    padding: 8px;
  }
  
  .time-value {
    font-size: 1.25rem;
  }
  
  .time-label {
    font-size: 0.625rem;
  }
  
  .stat-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .stat-card {
    padding: 12px;
    gap: 8px;
  }
  
  .stat-value {
    font-size: 0.875rem;
  }
  
  .stat-label {
    font-size: 0.625rem;
  }
}
</style>