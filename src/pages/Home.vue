<template>
  <div class="dashboard-container">
    <!-- 深蓝渐变背景 -->
    <div class="background-gradient"></div>
    
    <!-- 优化后的布局：右上角设置按钮 + 三个主要模块 -->
    <div class="dashboard-layout">
      <!-- 右上角设置按钮 -->
      <div class="settings-button-container">
        <button 
          @click="openSettings" 
          class="settings-button"
          title="设置"
        >
          <Settings class="w-5 h-5" />
        </button>
      </div>
      
      <!-- 三个主要模块网格 -->
      <div class="main-modules-grid">
        <!-- 计时模块 (青色主题) -->
        <div class="dashboard-module timer-module">
          <TimerModule 
            :quit-time="userData.quitTime"
            :animation-enabled="animationEnabled"
          />
        </div>
        
        <!-- 金额模块 (金色主题) -->
        <div class="dashboard-module money-module">
          <MoneyModule 
            :quit-time="userData.quitTime"
            :settings="userData.settings"
            :goal="userData.goal"
            :animation-enabled="animationEnabled"
            @set-goal="handleSetGoal"
            @refresh-items="handleItemRefresh"
          />
        </div>
        
        <!-- 健康模块 (绿色主题) -->
        <div class="dashboard-module health-module">
          <HealthModule 
            :quit-time="userData.quitTime"
            :animation-enabled="animationEnabled"
          />
        </div>
      </div>
    </div>
    
    <!-- 加载状态 -->
    <div class="loading-overlay" v-if="isLoading">
      <div class="loading-content">
        <div class="loading-spinner"></div>
        <p class="loading-text">正在加载数据...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { Settings } from 'lucide-vue-next';
import TimerModule from '../components/TimerModule.vue';
import MoneyModule from '../components/MoneyModule.vue';
import HealthModule from '../components/HealthModule.vue';
import type { UserData, UserSettings, Goal } from '../types/user';
import { getUserData, saveUserData } from '../utils/storage';

const router = useRouter();

// 响应式数据
const userData = ref<UserData>({
  quitTime: new Date().toISOString(),
  settings: {
    pricePerPack: 20,
    cigarettesPerDay: 20,
    cigarettesPerPack: 20
  },
  goal: undefined
});

const isLoading = ref(true);
const animationEnabled = ref(true);
const updateInterval = ref<number | null>(null);

// 处理用户数据更新
const handleUpdateData = (newData: Partial<UserData>) => {
  userData.value = { ...userData.value, ...newData };
  saveUserData(userData.value);
};

// 打开设置页面
const openSettings = () => {
  router.push('/settings');
};

// 处理设置目标
const handleSetGoal = () => {
  router.push('/settings?tab=goal');
};

// 处理物品刷新
const handleItemRefresh = () => {
  // 可以在这里添加刷新逻辑，比如记录用户行为
  console.log('用户刷新了物品列表');
};

// 加载用户数据
const loadUserData = async () => {
  try {
    isLoading.value = true;
    const data = await getUserData();
    if (data) {
      userData.value = {
        ...data,
        quitTime: data.quitTime // quitTime已经是string类型
      };
    }
  } catch (error) {
    console.error('加载用户数据失败:', error);
  } finally {
    isLoading.value = false;
  }
};

// 启动定时更新
const startUpdateTimer = () => {
  updateInterval.value = window.setInterval(() => {
    // 强制更新时间统计（触发响应式更新）
    userData.value = { ...userData.value };
  }, 100); // 每100ms更新一次，确保小数点精度
};

// 停止定时更新
const stopUpdateTimer = () => {
  if (updateInterval.value) {
    clearInterval(updateInterval.value);
    updateInterval.value = null;
  }
};

// 组件挂载
onMounted(async () => {
  await loadUserData();
  startUpdateTimer();
});

// 组件卸载
onUnmounted(() => {
  stopUpdateTimer();
});
</script>

<style scoped>
/* 仪表盘容器 */
.dashboard-container {
  @apply min-h-screen relative;
  @apply overflow-auto;
}

/* 深蓝渐变背景 */
.background-gradient {
  @apply absolute inset-0;
  background: linear-gradient(135deg, 
    #0f172a 0%,     /* slate-900 */
    #1e293b 25%,    /* slate-800 */
    #334155 50%,    /* slate-700 */
    #1e293b 75%,    /* slate-800 */
    #0f172a 100%    /* slate-900 */
  );
}

/* 优化后的布局：右上角设置按钮 + 三个主要模块 */
.dashboard-layout {
  @apply relative z-10;
  @apply min-h-screen flex flex-col;
  @apply p-6;
}

/* 设置按钮容器 */
.settings-button-container {
  @apply absolute top-8 right-8 z-10;
}

/* 设置按钮 */
.settings-button {
  @apply bg-white/10;
  @apply border border-white/20;
  @apply rounded-lg;
  @apply p-4;
  @apply text-white;
}

.settings-button::before {
  @apply content-[''] absolute inset-0;
  @apply bg-gradient-to-br from-violet-400/20 via-transparent to-transparent;
  @apply rounded-2xl;
  @apply pointer-events-none;
}

/* 三个主要模块网格 */
.main-modules-grid {
  @apply flex-1 grid grid-cols-1 lg:grid-cols-3;
  @apply gap-8;
  @apply pt-8;
}

/* 模块基础样式 - 优化圆角和阴影 */
.dashboard-module {
  @apply relative;
  @apply rounded-lg;
  @apply border border-white/20;
  @apply overflow-hidden;
}

.dashboard-module::before {
  @apply content-[''] absolute inset-0;
  @apply bg-gradient-to-br from-white/10 via-transparent to-transparent;
  @apply rounded-3xl;
  @apply pointer-events-none;
}

/* 移除设置横条样式，已改为按钮 */

/* 计时模块 - 青色主题 */
.timer-module {
  background: var(--bg-secondary);
  @apply border-white/20;
}

/* 金额模块 - 金色主题 */
.money-module {
  background: var(--bg-secondary);
  @apply border-white/20;
}

/* 健康模块 - 绿色主题 */
.health-module {
  background: var(--bg-secondary);
  @apply border-white/20;
}

.header-content {
  @apply flex-1;
}

.page-title {
  @apply flex items-center text-3xl md:text-4xl font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-white via-purple-200 to-pink-200;
  @apply mb-2;
}

.page-subtitle {
  @apply text-lg text-gray-300;
  @apply max-w-2xl;
}

.header-actions {
  @apply flex items-center space-x-4;
}

.settings-btn {
  @apply p-3 rounded-lg;
  @apply bg-white/10;
  @apply border border-white/20;
  @apply text-white;
}

.stats-section {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8;
}

.stats-card {
  @apply bg-white/5 rounded-lg;
  @apply border border-white/10;
  @apply p-6;
}

.goal-section,
.items-section {
  @apply mb-8;
}

.quick-actions {
  @apply bg-white/5 rounded-lg;
  @apply border border-white/10;
  @apply p-6;
}

.actions-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-4;
}

.action-btn {
  @apply flex flex-col items-center justify-center;
  @apply bg-white/10 rounded-lg;
  @apply border border-white/20;
  @apply p-6;
  @apply text-white;
  @apply font-medium;
}

.loading-overlay {
  @apply fixed inset-0 z-50;
  @apply bg-black/50 backdrop-blur-sm;
  @apply flex items-center justify-center;
}

.loading-content {
  @apply flex flex-col items-center;
  @apply bg-white/10 rounded-lg;
  @apply border border-white/20;
  @apply p-8;
}

.loading-spinner {
  @apply w-12 h-12 border-4 border-purple-500/30;
  @apply border-t-purple-500 rounded-full;
  animation: spin 1s linear infinite;
}

.loading-text {
  @apply text-white mt-4 font-medium;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 响应式设计 */
@media (max-width: 1280px) {
  .main-modules-grid {
    @apply gap-6 p-6;
  }
}

@media (max-width: 1024px) {
  .main-modules-grid {
    @apply grid-cols-1 gap-5 p-5;
  }
  
  .dashboard-module {
    @apply min-h-[300px];
  }
  
  .settings-button-container {
    @apply top-6 right-6;
  }
  
  .settings-button {
    @apply p-3;
  }
}

@media (max-width: 768px) {
  .main-modules-grid {
    @apply gap-4 p-4;
  }
  
  .dashboard-module {
    @apply rounded-2xl min-h-[280px];
  }
  
  .settings-button-container {
    @apply top-4 right-4;
  }
}

@media (max-width: 640px) {
  .main-modules-grid {
    @apply gap-3 p-3;
  }
  
  .dashboard-module {
    @apply min-h-[260px] rounded-xl;
  }
  
  .settings-button {
    @apply p-2.5 rounded-xl;
  }
}

@media (max-width: 480px) {
  .main-modules-grid {
    @apply gap-2 p-2;
  }
  
  .dashboard-module {
    @apply min-h-[240px];
  }
}

/* 高度响应式 */
@media (max-height: 700px) {
  .main-modules-grid {
    @apply gap-4 p-4;
  }
  
  .dashboard-module {
    @apply min-h-[250px];
  }
}

@media (max-height: 600px) {
  .main-modules-grid {
    @apply gap-3 p-3;
  }
  
  .dashboard-module {
    @apply min-h-[220px];
  }
}

@media (max-height: 500px) {
  .main-modules-grid {
    @apply gap-2 p-2;
  }
  
  .dashboard-module {
    @apply min-h-[180px];
  }
}

/* 滚动条样式 */
::-webkit-scrollbar {
  @apply w-2;
}

::-webkit-scrollbar-track {
  @apply bg-gray-900/50;
}

::-webkit-scrollbar-thumb {
  @apply bg-purple-500/50 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-purple-500/70;
}
</style>