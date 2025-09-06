<template>
  <div class="classic-timer-style">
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
      <div class="timer-card">
        <div class="time-display">
          <div class="time-row time-row-top">
            <div class="time-item">
              <span class="time-value">{{ normalTime.days }}</span>
              <span class="time-unit">天</span>
            </div>
            <div class="time-separator">:</div>
            <div class="time-item">
              <span class="time-value">{{ normalTime.hours }}</span>
              <span class="time-unit">时</span>
            </div>
          </div>
          <div class="time-row time-row-bottom">
            <div class="time-item">
              <span class="time-value">{{ normalTime.minutes }}</span>
              <span class="time-unit">分</span>
            </div>
            <div class="time-separator">:</div>
            <div class="time-item">
              <span class="time-value">{{ normalTime.seconds }}</span>
              <span class="time-unit">秒</span>
            </div>
          </div>
        </div>
        </div>
      </div>

    <!-- 详细统计 -->
    <div class="stats-container">
      <div class="stat-item">
        <Zap class="w-6 h-6 text-white" />
        <span class="stat-text">总秒数：{{ totalSeconds }}</span>
      </div>
      
      <div class="stat-item">
        <Timer class="w-6 h-6 text-white" />
        <span class="stat-text">总分钟：{{ totalMinutes }}</span>
      </div>
      
      <div class="stat-item">
        <Clock class="w-6 h-6 text-white" />
        <span class="stat-text">总小时：{{ totalHours }}</span>
      </div>
      
      <div class="stat-item">
        <Calendar class="w-6 h-6 text-white" />
        <span class="stat-text">总天数：{{ totalDays }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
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

defineProps<Props>()
</script>

<style scoped>
.classic-timer-style {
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
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.timer-card {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: 8px;
  padding: 24px;
  width: 100%;
  max-width: 32rem;
}

.time-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin: 1rem 0;
}

.time-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: nowrap;
}

.time-row-top {
  font-size: 1.1em;
}

.time-row-bottom {
  font-size: 1em;
  opacity: 0.9;
}

.time-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--bg-secondary);
  border-radius: 6px;
  padding: 16px;
  min-width: 80px;
  border: 1px solid var(--border-primary);
}

.time-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1;
}

@media (min-width: 768px) {
  .time-value {
    font-size: 2.5rem;
  }
}

.time-unit {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 4px;
  text-align: center;
}

.time-separator {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-muted);
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  margin: 0 8px;
  line-height: 1;
}

@media (min-width: 768px) {
  .time-separator {
    font-size: 2rem;
  }
}

.stats-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: 6px;
  padding: 16px;
  min-height: 60px;
}

.stat-text {
  font-size: 1rem;
  color: var(--text-primary);
  font-weight: 500;
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1.25;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .stat-text {
    font-size: 1.125rem;
  }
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
  
  .timer-card {
    padding: 16px;
  }
  
  .time-block {
    padding: 12px;
    min-width: 60px;
    flex-shrink: 0;
  }
  
  .time-value {
    font-size: 1.5rem;
  }
  
  .time-separator {
    font-size: 1.25rem;
    margin: 0 4px;
    flex-shrink: 0;
  }
  
  .time-unit-label {
    font-size: 0.625rem;
    margin-top: 2px;
  }
  
  .stats-container {
    gap: 8px;
  }
  
  .stat-item {
    padding: 12px;
  }
  
  .stat-text {
    font-size: 0.875rem;
  }
}
</style>