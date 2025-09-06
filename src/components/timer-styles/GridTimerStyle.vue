<template>
  <div class="grid-timer-style">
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

    <!-- 网格时间显示 -->
    <div class="main-timer">
      <div class="grid-container">
        <div class="time-grid">
          <div class="time-card primary">
            <div class="card-icon">
              <Calendar class="w-6 h-6" />
            </div>
            <div class="card-content">
              <div class="card-value">{{ normalTime.days }}</div>
              <div class="card-label">天</div>
            </div>
          </div>
          
          <div class="time-card secondary">
            <div class="card-icon">
              <Clock class="w-6 h-6" />
            </div>
            <div class="card-content">
              <div class="card-value">{{ normalTime.hours }}</div>
              <div class="card-label">时</div>
            </div>
          </div>
          
          <div class="time-card secondary">
            <div class="card-icon">
              <Timer class="w-6 h-6" />
            </div>
            <div class="card-content">
              <div class="card-value">{{ normalTime.minutes }}</div>
              <div class="card-label">分</div>
            </div>
          </div>
          
          <div class="time-card secondary">
            <div class="card-icon">
              <Zap class="w-6 h-6" />
            </div>
            <div class="card-content">
              <div class="card-value">{{ normalTime.seconds }}</div>
              <div class="card-label">秒</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 统计网格 -->
    <div class="stats-container">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <Zap class="w-4 h-4 text-blue-400" />
            <span class="stat-title">总秒数</span>
          </div>
          <div class="stat-value">{{ totalSeconds }}</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-header">
            <Timer class="w-4 h-4 text-green-400" />
            <span class="stat-title">总分钟</span>
          </div>
          <div class="stat-value">{{ totalMinutes }}</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-header">
            <Clock class="w-4 h-4 text-purple-400" />
            <span class="stat-title">总小时</span>
          </div>
          <div class="stat-value">{{ totalHours }}</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-header">
            <Calendar class="w-4 h-4 text-orange-400" />
            <span class="stat-title">总天数</span>
          </div>
          <div class="stat-value">{{ totalDays }}</div>
        </div>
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
.grid-timer-style {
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

.grid-container {
  width: 100%;
}

.time-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.time-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: 8px;
  padding: 20px;
  transition: all 0.2s ease;
}

.time-card.primary {
  grid-column: 1 / -1;
  background: linear-gradient(135deg, var(--bg-tertiary) 0%, rgba(59, 130, 246, 0.1) 100%);
  border-color: rgba(59, 130, 246, 0.3);
}

.time-card.primary .card-value {
  font-size: 2.5rem;
  color: rgb(59, 130, 246);
}

.time-card.primary .card-icon {
  color: rgb(59, 130, 246);
}

.card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background-color: var(--bg-secondary);
  border-radius: 8px;
  color: var(--text-secondary);
  flex-shrink: 0;
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.card-value {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1;
}

.card-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
  margin-top: 4px;
}

.stats-container {
  padding: 16px;
  border-top: 1px solid var(--border-primary);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.stat-card {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  border-radius: 6px;
  padding: 16px;
}

.stat-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.stat-title {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-value {
  font-size: 1.125rem;
  color: var(--text-primary);
  font-weight: 600;
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
  
  .time-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .time-card {
    padding: 16px;
    gap: 12px;
  }
  
  .time-card.primary {
    grid-column: 1;
  }
  
  .time-card.primary .card-value {
    font-size: 2rem;
  }
  
  .card-icon {
    width: 40px;
    height: 40px;
  }
  
  .card-value {
    font-size: 1.5rem;
  }
  
  .card-label {
    font-size: 0.75rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .stat-card {
    padding: 12px;
  }
  
  .stat-value {
    font-size: 1rem;
  }
  
  .stat-title {
    font-size: 0.625rem;
  }
}

@media (max-width: 480px) {
  .time-card {
    flex-direction: column;
    text-align: center;
    gap: 8px;
  }
  
  .card-content {
    align-items: center;
  }
  
  .card-icon {
    width: 36px;
    height: 36px;
  }
  
  .card-value {
    font-size: 1.25rem;
  }
}
</style>