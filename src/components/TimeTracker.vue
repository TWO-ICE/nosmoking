<template>
  <div class="time-tracker">
    <!-- 主要时间显示 -->
    <div class="main-time-display">
      <div class="time-card">
        <div class="time-value" ref="daysRef">{{ timeStats.days }}</div>
        <div class="time-label">天</div>
      </div>
      <div class="time-separator">:</div>
      <div class="time-card">
        <div class="time-value" ref="hoursRef">{{ timeStats.hours }}</div>
        <div class="time-label">小时</div>
      </div>
      <div class="time-separator">:</div>
      <div class="time-card">
        <div class="time-value" ref="minutesRef">{{ timeStats.minutes }}</div>
        <div class="time-label">分钟</div>
      </div>
      <div class="time-separator">:</div>
      <div class="time-card">
        <div class="time-value" ref="secondsRef">{{ timeStats.seconds }}</div>
        <div class="time-label">秒</div>
      </div>
    </div>

    <!-- 总计时间显示 -->
    <div class="total-time-display">
      <div class="total-item">
        <span class="total-value" ref="totalHoursRef">{{ timeStats.totalHours }}</span>
        <span class="total-label">总小时</span>
      </div>
      <div class="total-item">
        <span class="total-value" ref="totalMinutesRef">{{ timeStats.totalMinutes }}</span>
        <span class="total-label">总分钟</span>
      </div>
      <div class="total-item">
        <span class="total-value" ref="totalSecondsRef">{{ timeStats.totalSeconds }}</span>
        <span class="total-label">总秒数</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { gsap } from 'gsap';
import type { TimeStats } from '../types';
import { calculatePreciseTimeStats } from '../utils/calculations';

interface Props {
  quitDate: string;
  animationEnabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  animationEnabled: true
});

// 响应式数据
const timeStats = ref<TimeStats>({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  totalHours: 0,
  totalMinutes: 0,
  totalSeconds: 0
});

// DOM 引用
const daysRef = ref<HTMLElement>();
const hoursRef = ref<HTMLElement>();
const minutesRef = ref<HTMLElement>();
const secondsRef = ref<HTMLElement>();
const totalHoursRef = ref<HTMLElement>();
const totalMinutesRef = ref<HTMLElement>();
const totalSecondsRef = ref<HTMLElement>();

// 定时器
let updateTimer: number | null = null;
let previousStats: TimeStats | null = null;

// 更新时间统计
const updateTimeStats = () => {
  if (!props.quitDate) return;
  
  const newStats = calculatePreciseTimeStats(props.quitDate);
  
  // 如果启用动画且有前一次的数据，则使用动画过渡
  if (props.animationEnabled && previousStats) {
    animateTimeChange(previousStats, newStats);
  } else {
    timeStats.value = newStats;
  }
  
  previousStats = { ...newStats };
};

// 动画过渡时间变化
const animateTimeChange = (from: TimeStats, to: TimeStats) => {
  const duration = 0.5;
  const ease = "power2.out";
  
  // 动画主要时间显示
  if (from.days !== to.days && daysRef.value) {
    gsap.fromTo(daysRef.value, 
      { textContent: from.days.toFixed(2) },
      { 
        textContent: to.days.toFixed(2),
        duration,
        ease,
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (daysRef.value) {
            daysRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  if (from.hours !== to.hours && hoursRef.value) {
    gsap.fromTo(hoursRef.value,
      { textContent: from.hours.toFixed(2) },
      {
        textContent: to.hours.toFixed(2),
        duration,
        ease,
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (hoursRef.value) {
            hoursRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  if (from.minutes !== to.minutes && minutesRef.value) {
    gsap.fromTo(minutesRef.value,
      { textContent: from.minutes.toFixed(2) },
      {
        textContent: to.minutes.toFixed(2),
        duration,
        ease,
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (minutesRef.value) {
            minutesRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  // 秒数始终更新
  if (secondsRef.value) {
    gsap.fromTo(secondsRef.value,
      { textContent: from.seconds.toFixed(2) },
      {
        textContent: to.seconds.toFixed(2),
        duration: 0.1,
        ease: "none",
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (secondsRef.value) {
            secondsRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  // 动画总计时间显示
  if (totalHoursRef.value) {
    gsap.fromTo(totalHoursRef.value,
      { textContent: from.totalHours.toFixed(2) },
      {
        textContent: to.totalHours.toFixed(2),
        duration,
        ease,
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (totalHoursRef.value) {
            totalHoursRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  if (totalMinutesRef.value) {
    gsap.fromTo(totalMinutesRef.value,
      { textContent: from.totalMinutes.toFixed(2) },
      {
        textContent: to.totalMinutes.toFixed(2),
        duration,
        ease,
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (totalMinutesRef.value) {
            totalMinutesRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  if (totalSecondsRef.value) {
    gsap.fromTo(totalSecondsRef.value,
      { textContent: from.totalSeconds.toFixed(2) },
      {
        textContent: to.totalSeconds.toFixed(2),
        duration: 0.1,
        ease: "none",
        snap: { textContent: 0.01 },
        onUpdate: function() {
          if (totalSecondsRef.value) {
            totalSecondsRef.value.textContent = parseFloat(this.targets()[0].textContent).toFixed(2);
          }
        }
      }
    );
  }
  
  // 更新响应式数据
  timeStats.value = to;
};

// 启动定时器
const startTimer = () => {
  if (updateTimer) {
    clearInterval(updateTimer);
  }
  
  // 立即更新一次
  updateTimeStats();
  
  // 每100毫秒更新一次，确保平滑的动画效果
  updateTimer = setInterval(updateTimeStats, 100);
};

// 停止定时器
const stopTimer = () => {
  if (updateTimer) {
    clearInterval(updateTimer);
    updateTimer = null;
  }
};

// 监听 quitDate 变化
watch(() => props.quitDate, (newQuitDate) => {
  if (newQuitDate) {
    startTimer();
  } else {
    stopTimer();
  }
}, { immediate: true });

// 组件挂载
onMounted(() => {
  if (props.quitDate) {
    startTimer();
  }
});

// 组件卸载
onUnmounted(() => {
  stopTimer();
});

// 暴露给父组件的方法
defineExpose({
  updateTimeStats,
  startTimer,
  stopTimer
});
</script>

<style scoped>
.time-tracker {
  @apply w-full;
}

.main-time-display {
  @apply flex items-center justify-center gap-4 mb-8;
  @apply flex-wrap;
}

.time-card {
  @apply flex flex-col items-center;
  @apply bg-white/10 backdrop-blur-md rounded-2xl;
  @apply border border-white/20;
  @apply p-6 min-w-[120px];
  @apply shadow-lg;
  transition: all 0.3s ease;
}

.time-card:hover {
  @apply bg-white/15 border-white/30;
  @apply shadow-xl;
  transform: translateY(-2px);
}

.time-value {
  @apply text-4xl md:text-5xl font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
  text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
}

.time-label {
  @apply text-sm md:text-base text-gray-300 mt-2;
  @apply font-medium;
}

.time-separator {
  @apply text-3xl md:text-4xl font-bold text-cyan-400;
  @apply hidden md:block;
  text-shadow: 0 0 10px rgba(34, 211, 238, 0.6);
}

.total-time-display {
  @apply flex items-center justify-center gap-6;
  @apply flex-wrap;
}

.total-item {
  @apply flex flex-col items-center;
  @apply bg-white/5 backdrop-blur-sm rounded-xl;
  @apply border border-white/10;
  @apply p-4 min-w-[100px];
  transition: all 0.3s ease;
}

.total-item:hover {
  @apply bg-white/10 border-white/20;
}

.total-value {
  @apply text-xl md:text-2xl font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-emerald-400 to-cyan-400;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.total-label {
  @apply text-xs md:text-sm text-gray-400 mt-1;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-time-display {
    @apply gap-2;
  }
  
  .time-card {
    @apply p-4 min-w-[90px];
  }
  
  .time-value {
    @apply text-2xl;
  }
  
  .total-time-display {
    @apply gap-3;
  }
  
  .total-item {
    @apply p-3 min-w-[80px];
  }
  
  .total-value {
    @apply text-lg;
  }
}

/* 动画效果 */
@keyframes glow {
  0%, 100% {
    text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
  }
  50% {
    text-shadow: 0 0 30px rgba(59, 130, 246, 0.8), 0 0 40px rgba(59, 130, 246, 0.6);
  }
}

.time-value {
  animation: glow 3s ease-in-out infinite;
}
</style>