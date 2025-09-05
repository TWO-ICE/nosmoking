<template>
  <div class="goal-progress">
    <!-- 目标卡片 -->
    <div class="goal-card" v-if="goalProgress">
      <div class="goal-header">
        <div class="goal-icon">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        </div>
        <div class="goal-info">
          <h3 class="goal-title">{{ goalProgress.goalItem.name }}</h3>
          <p class="goal-price">¥{{ goalProgress.goalItem.price.toFixed(2) }}</p>
        </div>
      </div>

      <!-- 进度条 -->
      <div class="progress-section">
        <div class="progress-info">
          <span class="progress-label">目标进度</span>
          <span class="progress-percentage" ref="progressPercentageRef">
            {{ goalProgress.progressPercentage.toFixed(1) }}%
          </span>
        </div>
        
        <div class="progress-bar-container">
          <div class="progress-bar">
            <div 
              class="progress-fill"
              ref="progressFillRef"
              :style="{ width: `${Math.min(goalProgress.progressPercentage, 100)}%` }"
            >
              <div class="progress-glow"></div>
            </div>
          </div>
        </div>
        
        <div class="progress-details">
          <div class="progress-current">
            <span class="label">已节省</span>
            <span class="value" ref="currentSavedRef">¥{{ goalProgress.savedMoney.toFixed(2) }}</span>
          </div>
          <div class="progress-remaining">
            <span class="label">还需</span>
            <span class="value" ref="remainingAmountRef">¥{{ goalProgress.remainingAmount.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- 时间预估 -->
      <div class="time-estimation">
        <div class="time-card">
          <div class="time-icon">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="time-content">
            <div class="time-value" ref="estimatedTimeRef">
              {{ formatEstimatedTime(goalProgress.estimatedDaysToGoal) }}
            </div>
            <div class="time-label">预计达成时间</div>
          </div>
        </div>
        
        <div class="time-card" v-if="goalProgress.estimatedDaysToGoal > 0">
          <div class="time-icon">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div class="time-content">
            <div class="time-value" ref="targetDateRef">
              {{ formatTargetDate(goalProgress.estimatedDaysToGoal) }}
            </div>
            <div class="time-label">目标日期</div>
          </div>
        </div>
      </div>

      <!-- 成就状态 -->
      <div class="achievement-status" v-if="goalProgress.progressPercentage >= 100">
        <div class="achievement-icon">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div class="achievement-text">
          <h4 class="achievement-title">🎉 目标达成！</h4>
          <p class="achievement-message">恭喜您已经节省足够的钱购买 {{ goalProgress.goalItem.name }}！</p>
        </div>
      </div>
    </div>

    <!-- 无目标状态 -->
    <div class="no-goal" v-else>
      <div class="no-goal-icon">
        <svg class="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      </div>
      <h3 class="no-goal-title">设置您的目标</h3>
      <p class="no-goal-message">选择一个目标物品，让戒烟变得更有动力！</p>
      <button class="set-goal-btn" @click="$emit('setGoal')">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        设置目标
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { gsap } from 'gsap';
import type { GoalProgress } from '../types';

interface Props {
  goalProgress: GoalProgress | null;
  animationEnabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  animationEnabled: true
});

const emit = defineEmits<{
  setGoal: [];
}>();

// DOM 引用
const progressPercentageRef = ref<HTMLElement>();
const progressFillRef = ref<HTMLElement>();
const currentSavedRef = ref<HTMLElement>();
const remainingAmountRef = ref<HTMLElement>();
const estimatedTimeRef = ref<HTMLElement>();
const targetDateRef = ref<HTMLElement>();

// 前一次的进度数据
let previousProgress: GoalProgress | null = null;

// 格式化预计时间
const formatEstimatedTime = (days: number): string => {
  if (days <= 0) return '已达成';
  if (days < 1) return '不到1天';
  if (days < 30) return `${Math.ceil(days)}天`;
  if (days < 365) return `${Math.ceil(days / 30)}个月`;
  return `${Math.ceil(days / 365)}年`;
};

// 格式化目标日期
const formatTargetDate = (days: number): string => {
  if (days <= 0) return '今天';
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + Math.ceil(days));
  return targetDate.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// 动画更新进度
const animateProgress = (from: GoalProgress, to: GoalProgress) => {
  const duration = 1.2;
  const ease = "power2.out";
  
  // 动画进度百分比
  if (progressPercentageRef.value && from.progressPercentage !== to.progressPercentage) {
    gsap.fromTo(progressPercentageRef.value,
      { textContent: `${from.progressPercentage.toFixed(1)}%` },
      {
        textContent: `${to.progressPercentage.toFixed(1)}%`,
        duration,
        ease,
        onUpdate: function() {
          if (progressPercentageRef.value) {
            const currentValue = parseFloat(this.targets()[0].textContent.replace('%', ''));
            progressPercentageRef.value.textContent = `${currentValue.toFixed(1)}%`;
          }
        }
      }
    );
  }
  
  // 动画进度条
  if (progressFillRef.value) {
    gsap.fromTo(progressFillRef.value,
      { width: `${Math.min(from.progressPercentage, 100)}%` },
      {
        width: `${Math.min(to.progressPercentage, 100)}%`,
        duration,
        ease
      }
    );
  }
  
  // 动画当前节省金额
  if (currentSavedRef.value && from.savedMoney !== to.savedMoney) {
      gsap.fromTo(currentSavedRef.value,
        { textContent: `¥${from.savedMoney.toFixed(2)}` },
        {
          textContent: `¥${to.savedMoney.toFixed(2)}`,
        duration,
        ease,
        onUpdate: function() {
          if (currentSavedRef.value) {
            const currentValue = parseFloat(this.targets()[0].textContent.replace('¥', ''));
            currentSavedRef.value.textContent = `¥${currentValue.toFixed(2)}`;
          }
        }
      }
    );
  }
  
  // 动画剩余金额
  if (remainingAmountRef.value && from.remainingAmount !== to.remainingAmount) {
    gsap.fromTo(remainingAmountRef.value,
      { textContent: `¥${from.remainingAmount.toFixed(2)}` },
      {
        textContent: `¥${to.remainingAmount.toFixed(2)}`,
        duration,
        ease,
        onUpdate: function() {
          if (remainingAmountRef.value) {
            const currentValue = parseFloat(this.targets()[0].textContent.replace('¥', ''));
            remainingAmountRef.value.textContent = `¥${currentValue.toFixed(2)}`;
          }
        }
      }
    );
  }
};

// 监听进度变化
watch(() => props.goalProgress, (newProgress) => {
  if (props.animationEnabled && previousProgress && newProgress) {
    animateProgress(previousProgress, newProgress);
  }
  
  if (newProgress) {
    previousProgress = { ...newProgress };
  }
}, { deep: true, immediate: true });

// 组件挂载时的动画
onMounted(() => {
  if (props.animationEnabled) {
    // 卡片入场动画
    gsap.fromTo('.goal-card, .no-goal', 
      { 
        opacity: 0, 
        y: 40,
        scale: 0.95
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "back.out(1.7)"
      }
    );
    
    // 进度条动画
    if (props.goalProgress) {
      gsap.fromTo('.progress-fill',
        {
          width: '0%'
        },
        {
          width: `${Math.min(props.goalProgress.progressPercentage, 100)}%`,
          duration: 1.5,
          ease: "power2.out",
          delay: 0.5
        }
      );
    }
  }
});
</script>

<style scoped>
.goal-progress {
  @apply w-full;
}

.goal-card {
  @apply bg-gradient-to-br from-purple-500/20 to-pink-600/20;
  @apply backdrop-blur-md rounded-3xl;
  @apply border border-purple-400/30;
  @apply p-8;
  @apply shadow-2xl;
  transition: all 0.3s ease;
}

.goal-card:hover {
  @apply border-purple-400/50;
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(168, 85, 247, 0.2);
}

.goal-header {
  @apply flex items-center mb-6;
}

.goal-icon {
  @apply text-purple-400 mr-4;
}

.goal-info {
  @apply flex-1;
}

.goal-title {
  @apply text-2xl font-bold text-white mb-1;
}

.goal-price {
  @apply text-lg text-purple-300;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.progress-section {
  @apply mb-6;
}

.progress-info {
  @apply flex justify-between items-center mb-3;
}

.progress-label {
  @apply text-gray-300 font-medium;
}

.progress-percentage {
  @apply text-2xl font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-purple-400 to-pink-500;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.progress-bar-container {
  @apply mb-4;
}

.progress-bar {
  @apply w-full h-4 bg-gray-700/50 rounded-full overflow-hidden;
  @apply border border-gray-600/50;
}

.progress-fill {
  @apply h-full bg-gradient-to-r from-purple-500 to-pink-500;
  @apply relative;
  transition: width 0.3s ease;
}

.progress-glow {
  @apply absolute inset-0;
  @apply bg-gradient-to-r from-purple-400/50 to-pink-400/50;
  @apply blur-sm;
}

.progress-details {
  @apply flex justify-between;
}

.progress-current,
.progress-remaining {
  @apply flex flex-col items-center;
}

.progress-details .label {
  @apply text-sm text-gray-400 mb-1;
}

.progress-details .value {
  @apply text-lg font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-cyan-400 to-blue-500;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.time-estimation {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4 mb-6;
}

.time-card {
  @apply flex items-center;
  @apply bg-white/10 backdrop-blur-sm rounded-2xl;
  @apply border border-white/20;
  @apply p-4;
  transition: all 0.3s ease;
}

.time-card:hover {
  @apply bg-white/15 border-white/30;
}

.time-icon {
  @apply text-cyan-400 mr-3;
}

.time-content {
  @apply flex-1;
}

.time-value {
  @apply text-xl font-bold text-white;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.time-label {
  @apply text-sm text-gray-300 mt-1;
}

.achievement-status {
  @apply flex items-center;
  @apply bg-gradient-to-r from-green-500/20 to-emerald-600/20;
  @apply border border-green-400/30;
  @apply rounded-2xl p-6;
  @apply text-center;
}

.achievement-icon {
  @apply text-green-400 mr-4;
}

.achievement-text {
  @apply flex-1;
}

.achievement-title {
  @apply text-2xl font-bold text-green-400 mb-2;
}

.achievement-message {
  @apply text-green-300;
}

.no-goal {
  @apply text-center;
  @apply bg-white/5 backdrop-blur-sm rounded-3xl;
  @apply border border-white/10;
  @apply p-12;
}

.no-goal-icon {
  @apply text-gray-400 mb-6 flex justify-center;
}

.no-goal-title {
  @apply text-2xl font-bold text-white mb-4;
}

.no-goal-message {
  @apply text-gray-300 mb-8;
}

.set-goal-btn {
  @apply flex items-center justify-center;
  @apply bg-gradient-to-r from-purple-500 to-pink-500;
  @apply text-white font-semibold;
  @apply px-8 py-3 rounded-2xl;
  @apply border border-purple-400/30;
  @apply shadow-lg;
  @apply mx-auto;
  transition: all 0.3s ease;
}

.set-goal-btn:hover {
  @apply shadow-xl;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 10px 30px rgba(168, 85, 247, 0.4);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .goal-card {
    @apply p-6;
  }
  
  .goal-title {
    @apply text-xl;
  }
  
  .progress-percentage {
    @apply text-xl;
  }
  
  .time-estimation {
    @apply grid-cols-1;
  }
  
  .no-goal {
    @apply p-8;
  }
}

/* 发光动画 */
@keyframes progress-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(168, 85, 247, 0.4);
  }
  50% {
    box-shadow: 0 0 30px rgba(168, 85, 247, 0.6), 0 0 40px rgba(168, 85, 247, 0.4);
  }
}

.progress-fill {
  animation: progress-glow 3s ease-in-out infinite;
}
</style>