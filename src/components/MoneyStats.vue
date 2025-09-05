<template>
  <div class="money-stats">
    <!-- 主要金钱显示 -->
    <div class="main-money-display">
      <div class="money-card primary">
        <div class="money-icon">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
        </div>
        <div class="money-value" ref="savedMoneyRef">¥{{ moneyStats.savedMoney }}</div>
        <div class="money-label">已节省金额</div>
      </div>
    </div>

    <!-- 详细统计 -->
    <div class="detailed-stats">
      <div class="stat-card">
        <div class="stat-icon">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value" ref="cigarettesNotSmokedRef">{{ moneyStats.cigarettesNotSmoked }}</div>
          <div class="stat-label">未吸香烟数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value" ref="packsNotBoughtRef">{{ moneyStats.packsNotBought }}</div>
          <div class="stat-label">未购买包数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value" ref="dailySavingsRef">¥{{ dailySavings }}</div>
          <div class="stat-label">每日节省</div>
        </div>
      </div>
    </div>

    <!-- 节省趋势图表 -->
    <div class="savings-trend" v-if="showTrend">
      <div class="trend-header">
        <h3 class="trend-title">节省趋势</h3>
      </div>
      <div class="trend-chart" ref="trendChartRef">
        <div class="trend-line">
          <div 
            class="trend-point" 
            v-for="(point, index) in trendData" 
            :key="index"
            :style="{ left: `${(index / (trendData.length - 1)) * 100}%`, bottom: `${(point / maxTrendValue) * 100}%` }"
            :title="`第${index + 1}天: ¥${point.toFixed(2)}`"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { gsap } from 'gsap';
import type { MoneyStats } from '../types';
import type { UserSettings } from '../types/user';
import { calculateMoneyStats, calculateDailySavings } from '../utils/calculations';

interface Props {
  moneyStats: MoneyStats;
  settings: UserSettings;
  animationEnabled?: boolean;
  showTrend?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  animationEnabled: true,
  showTrend: true
});

// DOM 引用
const savedMoneyRef = ref<HTMLElement>();
const cigarettesNotSmokedRef = ref<HTMLElement>();
const packsNotBoughtRef = ref<HTMLElement>();
const dailySavingsRef = ref<HTMLElement>();
const trendChartRef = ref<HTMLElement>();

// 计算属性
const dailySavings = computed(() => {
  return calculateDailySavings(props.settings);
});

// 趋势数据（模拟7天的数据）
const trendData = ref<number[]>([]);
const maxTrendValue = computed(() => {
  return Math.max(...trendData.value, props.moneyStats.savedMoney);
});

// 生成趋势数据
const generateTrendData = () => {
  const days = 7;
  const currentSavings = props.moneyStats.savedMoney;
  const dailyAmount = dailySavings.value;
  
  trendData.value = [];
  for (let i = 0; i < days; i++) {
    const daysSinceStart = Math.max(0, currentSavings / dailyAmount - (days - 1 - i));
    const savings = Math.max(0, daysSinceStart * dailyAmount);
    trendData.value.push(savings);
  }
};

// 前一次的统计数据
let previousStats: MoneyStats | null = null;

// 动画更新金钱统计
const animateMoneyStats = (from: MoneyStats, to: MoneyStats) => {
  const duration = 1;
  const ease = "power2.out";
  
  // 动画节省金额
  if (savedMoneyRef.value && from.savedMoney !== to.savedMoney) {
    gsap.fromTo(savedMoneyRef.value,
      { textContent: `¥${from.savedMoney.toFixed(2)}` },
      {
        textContent: `¥${to.savedMoney.toFixed(2)}`,
        duration,
        ease,
        onUpdate: function() {
          if (savedMoneyRef.value) {
            const currentValue = gsap.getProperty(this.targets()[0], "textContent") as string;
            const numValue = parseFloat(currentValue.replace('¥', ''));
            savedMoneyRef.value.textContent = `¥${numValue.toFixed(2)}`;
          }
        }
      }
    );
  }
  
  // 动画香烟数量
  if (cigarettesNotSmokedRef.value && from.cigarettesNotSmoked !== to.cigarettesNotSmoked) {
    gsap.fromTo(cigarettesNotSmokedRef.value,
      { textContent: from.cigarettesNotSmoked.toFixed(2) },
      {
        textContent: to.cigarettesNotSmoked.toFixed(2),
        duration,
        ease,
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (cigarettesNotSmokedRef.value) {
            cigarettesNotSmokedRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  // 动画包数
  if (packsNotBoughtRef.value && from.packsNotBought !== to.packsNotBought) {
    gsap.fromTo(packsNotBoughtRef.value,
      { textContent: from.packsNotBought.toFixed(2) },
      {
        textContent: to.packsNotBought.toFixed(2),
        duration,
        ease,
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (packsNotBoughtRef.value) {
            packsNotBoughtRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
};

// 监听统计数据变化
watch(() => props.moneyStats, (newStats) => {
  if (props.animationEnabled && previousStats) {
    animateMoneyStats(previousStats, newStats);
  }
  
  previousStats = { ...newStats };
  generateTrendData();
}, { deep: true, immediate: true });

// 组件挂载时的动画
onMounted(() => {
  if (props.animationEnabled) {
    // 卡片入场动画
    gsap.fromTo('.money-card, .stat-card', 
      { 
        opacity: 0, 
        y: 30,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger: 0.1
      }
    );
    
    // 趋势图动画
    if (props.showTrend) {
      gsap.fromTo('.trend-point',
        {
          scale: 0,
          opacity: 0
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
          stagger: 0.1,
          delay: 0.5
        }
      );
    }
  }
  
  generateTrendData();
});
</script>

<style scoped>
.money-stats {
  @apply w-full space-y-6;
}

.main-money-display {
  @apply flex justify-center;
}

.money-card {
  @apply flex flex-col items-center;
  @apply bg-gradient-to-br from-green-500/20 to-emerald-600/20;
  @apply backdrop-blur-md rounded-3xl;
  @apply border border-green-400/30;
  @apply p-8 min-w-[200px];
  @apply shadow-2xl;
  transition: all 0.3s ease;
}

.money-card:hover {
  @apply border-green-400/50;
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 20px 40px rgba(34, 197, 94, 0.2);
}

.money-icon {
  @apply text-green-400 mb-4;
}

.money-value {
  @apply text-5xl md:text-6xl font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-green-400 via-emerald-500 to-teal-400;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
  text-shadow: 0 0 30px rgba(34, 197, 94, 0.6);
}

.money-label {
  @apply text-lg text-green-300 mt-2 font-medium;
}

.detailed-stats {
  @apply grid grid-cols-1 md:grid-cols-3 gap-4;
}

.stat-card {
  @apply flex items-center;
  @apply bg-white/10 backdrop-blur-md rounded-2xl;
  @apply border border-white/20;
  @apply p-6;
  @apply shadow-lg;
  transition: all 0.3s ease;
}

.stat-card:hover {
  @apply bg-white/15 border-white/30;
  @apply shadow-xl;
  transform: translateY(-2px);
}

.stat-icon {
  @apply text-cyan-400 mr-4;
}

.stat-content {
  @apply flex-1;
}

.stat-value {
  @apply text-2xl md:text-3xl font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-cyan-400 to-blue-500;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.stat-label {
  @apply text-sm text-gray-300 mt-1;
}

.savings-trend {
  @apply bg-white/5 backdrop-blur-sm rounded-2xl;
  @apply border border-white/10;
  @apply p-6;
}

.trend-header {
  @apply mb-4;
}

.trend-title {
  @apply text-lg font-semibold text-white;
}

.trend-chart {
  @apply relative h-32 bg-gray-900/50 rounded-lg p-4;
}

.trend-line {
  @apply relative w-full h-full;
}

.trend-point {
  @apply absolute w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500;
  @apply rounded-full shadow-lg;
  @apply cursor-pointer;
  transition: all 0.3s ease;
}

.trend-point:hover {
  @apply scale-150;
  box-shadow: 0 0 20px rgba(34, 197, 94, 0.8);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .money-card {
    @apply p-6 min-w-[180px];
  }
  
  .money-value {
    @apply text-3xl;
  }
  
  .stat-card {
    @apply p-4;
  }
  
  .stat-value {
    @apply text-xl;
  }
}

/* 发光动画 */
@keyframes money-glow {
  0%, 100% {
    text-shadow: 0 0 30px rgba(34, 197, 94, 0.6);
  }
  50% {
    text-shadow: 0 0 40px rgba(34, 197, 94, 0.9), 0 0 60px rgba(34, 197, 94, 0.7);
  }
}

.money-value {
  animation: money-glow 4s ease-in-out infinite;
}
</style>