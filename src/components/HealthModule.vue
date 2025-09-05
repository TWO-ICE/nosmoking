<template>
  <div class="health-module-content">
    <!-- 模块标题 -->
    <div class="module-header">
      <h2 class="module-title">
        <Heart class="w-5 h-5" />
        健康监测
      </h2>
    </div>

    <!-- 主要健康改善展示 -->
    <div class="main-health">
      <div class="health-display">
        <div class="heart-animation" :class="heartClass">
          <Heart class="w-16 h-16" :style="{ color: heartColor }" />
        </div>
        <div class="health-content">
          <div class="health-value">{{ overallHealthImprovement }}%</div>
          <div class="health-unit">整体健康改善</div>
        </div>
      </div>
    </div>

    <!-- 详细健康指标 -->
    <div class="health-sections">
      <div class="section">
        <div class="section-header">
          <Activity class="w-4 h-4" />
          <span class="section-title">心肺功能</span>
        </div>
        <div class="section-stats">
          <div class="stat-item">
            <span class="stat-value">{{ heartRiskReduction }}%</span>
            <span class="stat-label">心脏病风险降低</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ lungFunctionImprovement }}%</span>
            <span class="stat-label">肺功能提升</span>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <TrendingDown class="w-4 h-4" />
          <span class="section-title">疾病风险</span>
        </div>
        <div class="section-stats">
          <div class="stat-item">
            <span class="stat-value">-{{ coronaryRiskReduction }}%</span>
            <span class="stat-label">冠心病</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">-{{ strokeRiskReduction }}%</span>
            <span class="stat-label">中风</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">-{{ lungCancerRiskReduction }}%</span>
            <span class="stat-label">肺癌</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Heart, Activity, TrendingDown } from 'lucide-vue-next'

interface Props {
  quitTime: string
}

const props = defineProps<Props>()

// 计算戒烟天数
const quitDays = computed(() => {
  const quitDate = new Date(props.quitTime)
  const timeDiff = Date.now() - quitDate.getTime()
  return Math.max(0, timeDiff / (1000 * 60 * 60 * 24))
})

// 心脏相关计算
const heartRiskReduction = computed(() => {
  const days = quitDays.value
  let reduction = 0
  
  if (days >= 1) reduction = Math.min(20, days * 0.5) // 前20天快速改善
  if (days >= 30) reduction = Math.min(50, 20 + (days - 30) * 0.1) // 30天后缓慢改善
  if (days >= 365) reduction = Math.min(80, 50 + (days - 365) * 0.02) // 1年后更缓慢
  
  return reduction.toFixed(2)
})

const heartColor = computed(() => {
  const reduction = parseFloat(heartRiskReduction.value)
  if (reduction < 20) return '#ef4444' // 红色
  if (reduction < 50) return '#f97316' // 橙色
  return '#22c55e' // 绿色
})

const heartClass = computed(() => {
  const reduction = parseFloat(heartRiskReduction.value)
  if (reduction < 20) return 'heart-fast'
  if (reduction < 50) return 'heart-normal'
  return 'heart-slow'
})

// 肺部相关计算
const lungFunctionImprovement = computed(() => {
  const days = quitDays.value
  let improvement = 0
  
  if (days >= 3) improvement = Math.min(10, days * 0.3) // 前10天快速改善
  if (days >= 30) improvement = Math.min(30, 10 + (days - 30) * 0.2) // 30天后
  if (days >= 90) improvement = Math.min(60, 30 + (days - 90) * 0.1) // 3个月后
  if (days >= 365) improvement = Math.min(85, 60 + (days - 365) * 0.02) // 1年后
  
  return improvement.toFixed(2)
})

// 整体健康改善计算
const overallHealthImprovement = computed(() => {
  const heart = parseFloat(heartRiskReduction.value)
  const lung = parseFloat(lungFunctionImprovement.value)
  const coronary = parseFloat(coronaryRiskReduction.value)
  const stroke = parseFloat(strokeRiskReduction.value)
  const lungCancer = parseFloat(lungCancerRiskReduction.value)
  
  // 加权平均计算整体健康改善
  const overall = (heart * 0.3 + lung * 0.3 + coronary * 0.2 + stroke * 0.1 + lungCancer * 0.1)
  return overall.toFixed(1)
})

// 风险降低计算
const coronaryRiskReduction = computed(() => {
  const days = quitDays.value
  let reduction = 0
  
  if (days >= 1) reduction = Math.min(15, days * 0.4)
  if (days >= 30) reduction = Math.min(50, 15 + (days - 30) * 0.1)
  if (days >= 365) reduction = Math.min(75, 50 + (days - 365) * 0.02)
  
  return reduction.toFixed(2)
})

const strokeRiskReduction = computed(() => {
  const days = quitDays.value
  let reduction = 0
  
  if (days >= 7) reduction = Math.min(10, (days - 7) * 0.2)
  if (days >= 30) reduction = Math.min(30, 10 + (days - 30) * 0.08)
  if (days >= 365) reduction = Math.min(60, 30 + (days - 365) * 0.03)
  
  return reduction.toFixed(2)
})

const lungCancerRiskReduction = computed(() => {
  const days = quitDays.value
  let reduction = 0
  
  if (days >= 30) reduction = Math.min(5, (days - 30) * 0.05)
  if (days >= 365) reduction = Math.min(20, 5 + (days - 365) * 0.01)
  if (days >= 1825) reduction = Math.min(50, 20 + (days - 1825) * 0.005) // 5年后
  
  return reduction.toFixed(2)
})


</script>

<style scoped>
.module-header {
  @apply p-4 border-b border-white/10;
}

.module-title {
  @apply flex items-center gap-2;
  @apply text-lg font-bold text-white;
}

/* 主要健康展示 */
.main-health {
  @apply p-6;
}

.health-display {
  @apply flex items-center justify-center gap-6;
  @apply bg-white/5 backdrop-blur-sm rounded-3xl;
  @apply border border-white/10;
  @apply p-8;
  @apply transition-all duration-300;
  @apply hover:bg-white/10;
}

.heart-animation {
  @apply flex-shrink-0;
}

.heart-fast {
  animation: heartbeat-fast 0.8s infinite;
}

.heart-normal {
  animation: heartbeat-normal 1.2s infinite;
}

.heart-slow {
  animation: heartbeat-slow 1.8s infinite;
}

@keyframes heartbeat-fast {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

@keyframes heartbeat-normal {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

@keyframes heartbeat-slow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.health-content {
  @apply text-center;
}

.health-value {
  @apply text-4xl font-bold text-green-400;
  @apply font-mono;
  @apply bg-gradient-to-r from-green-400 to-emerald-400;
  @apply bg-clip-text text-transparent;
}

.health-unit {
  @apply text-sm text-green-300 mt-1;
}

/* 健康指标区域 */
.health-sections {
  @apply p-4 space-y-4;
}

.section {
  @apply bg-white/5 backdrop-blur-sm rounded-2xl;
  @apply border border-white/10;
  @apply p-4;
  @apply transition-all duration-300;
  @apply hover:bg-white/10;
}

.section-header {
  @apply flex items-center gap-2 mb-3;
}

.section-title {
  @apply text-sm font-medium text-green-200;
}

.section-stats {
  @apply grid grid-cols-2 gap-3;
}

.section:last-child .section-stats {
  @apply grid-cols-3;
}

.stat-item {
  @apply text-center;
}

.stat-value {
  @apply block text-lg font-bold text-green-400;
  @apply font-mono;
}

.stat-label {
  @apply block text-xs text-green-300 mt-1;
}

/* 响应式设计 */
@media (max-height: 600px) {
  .health-display {
    @apply p-4 gap-4;
  }
  
  .health-value {
    @apply text-3xl;
  }
  
  .section {
    @apply p-3;
  }
  
  .stat-value {
    @apply text-base;
  }
}
</style>