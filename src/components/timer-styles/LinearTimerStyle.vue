<template>
  <div class="linear-timer-style">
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

    <!-- 线性时间显示 -->
    <div class="main-timer">
      <div class="linear-container">
        <!-- 主要时间显示 -->
        <div class="primary-time">
          <div class="time-flow">
            <div class="time-segment">
              <div class="time-value primary">{{ normalTime.days }}</div>
              <div class="time-label">天</div>
            </div>
            <div class="separator">:</div>
            <div class="time-segment">
              <div class="time-value">{{ normalTime.hours }}</div>
              <div class="time-label">时</div>
            </div>
            <div class="separator">:</div>
            <div class="time-segment">
              <div class="time-value">{{ normalTime.minutes }}</div>
              <div class="time-label">分</div>
            </div>
            <div class="separator">:</div>
            <div class="time-segment">
              <div class="time-value">{{ normalTime.seconds }}</div>
              <div class="time-label">秒</div>
            </div>
          </div>
        </div>

        <!-- 进度条 -->
        <div class="progress-section">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: progressPercentage + '%' }"></div>
          </div>
          <div class="progress-text">持续戒烟中...</div>
        </div>
      </div>
    </div>

    <!-- 线性统计 -->
    <div class="stats-container">
      <div class="stats-linear">
        <div class="stat-item">
          <div class="stat-icon">
            <Zap class="w-4 h-4" />
          </div>
          <div class="stat-content">
            <div class="stat-label">总秒数</div>
            <div class="stat-value">{{ totalSeconds }}</div>
          </div>
        </div>
        
        <div class="stat-divider"></div>
        
        <div class="stat-item">
          <div class="stat-icon">
            <Timer class="w-4 h-4" />
          </div>
          <div class="stat-content">
            <div class="stat-label">总分钟</div>
            <div class="stat-value">{{ totalMinutes }}</div>
          </div>
        </div>
        
        <div class="stat-divider"></div>
        
        <div class="stat-item">
          <div class="stat-icon">
            <Clock class="w-4 h-4" />
          </div>
          <div class="stat-content">
            <div class="stat-label">总小时</div>
            <div class="stat-value">{{ totalHours }}</div>
          </div>
        </div>
        
        <div class="stat-divider"></div>
        
        <div class="stat-item">
          <div class="stat-icon">
            <Calendar class="w-4 h-4" />
          </div>
          <div class="stat-content">
            <div class="stat-label">总天数</div>
            <div class="stat-value">{{ totalDays }}</div>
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

// 计算进度百分比（基于一天的进度）
const progressPercentage = computed(() => {
  const hours = parseInt(props.normalTime.hours)
  const minutes = parseInt(props.normalTime.minutes)
  const seconds = parseInt(props.normalTime.seconds)
  
  const totalSecondsInDay = hours * 3600 + minutes * 60 + seconds
  const percentage = (totalSecondsInDay / 86400) * 100
  
  return Math.min(percentage, 100)
})
</script>

<style scoped>
.linear-timer-style {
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

.linear-container {
  width: 100%;
}

.primary-time {
  margin-bottom: 24px;
}

.time-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 20px;
  background: linear-gradient(135deg, var(--bg-tertiary) 0%, rgba(59, 130, 246, 0.05) 100%);
  border: 1px solid var(--border-primary);
  border-radius: 12px;
}

.time-segment {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.time-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1;
  min-width: 60px;
  text-align: center;
}

.time-value.primary {
  font-size: 2.5rem;
  color: rgb(59, 130, 246);
}

.time-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.separator {
  font-size: 1.5rem;
  color: var(--text-secondary);
  font-weight: 300;
  margin: 0 8px;
}

.progress-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background-color: var(--bg-tertiary);
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--border-primary);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, rgb(59, 130, 246) 0%, rgb(147, 197, 253) 100%);
  border-radius: 3px;
  transition: width 1s ease;
}

.progress-text {
  text-align: center;
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.stats-container {
  padding: 16px;
  border-top: 1px solid var(--border-primary);
}

.stats-linear {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: 6px;
  color: var(--text-secondary);
  flex-shrink: 0;
}

.stat-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.stat-label {
  font-size: 0.625rem;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-value {
  font-size: 0.875rem;
  color: var(--text-primary);
  font-weight: 600;
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stat-divider {
  width: 1px;
  height: 32px;
  background-color: var(--border-primary);
  flex-shrink: 0;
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
  
  .time-flow {
    gap: 12px;
    padding: 16px;
  }
  
  .time-value {
    font-size: 1.5rem;
    min-width: 48px;
  }
  
  .time-value.primary {
    font-size: 1.875rem;
  }
  
  .separator {
    font-size: 1.25rem;
    margin: 0 4px;
  }
  
  .stats-linear {
    flex-wrap: wrap;
    gap: 12px;
  }
  
  .stat-item {
    flex: 1 1 calc(50% - 6px);
    min-width: 120px;
  }
  
  .stat-divider {
    display: none;
  }
}

@media (max-width: 480px) {
  .time-flow {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .separator {
    display: none;
  }
  
  .time-segment {
    width: 100%;
  }
  
  .time-value {
    font-size: 2rem;
  }
  
  .time-value.primary {
    font-size: 2.5rem;
  }
  
  .stats-linear {
    flex-direction: column;
    gap: 12px;
  }
  
  .stat-item {
    flex: none;
    width: 100%;
  }
}
</style>