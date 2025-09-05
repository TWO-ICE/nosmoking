<template>
  <div class="settings-bar dashboard-module">
    <!-- 设置内容横向布局 -->
    <div class="settings-horizontal">
      <!-- 标题子模块 -->
      <div class="settings-item title-section">
        <div class="item-header">
          <Settings class="w-4 h-4 text-violet-400" />
          <span class="item-title">设置中心</span>
        </div>
        <div class="item-content">
          <h1 class="app-title">戒烟追踪器</h1>
        </div>
      </div>

      <!-- 一言子模块 -->
      <div class="settings-item quote-section">
        <div class="item-header">
          <Quote class="w-4 h-4 text-violet-400" />
          <span class="item-title">每日一言</span>
        </div>
        <div class="item-content">
          <p class="daily-quote">{{ currentQuote }}</p>
          <button 
            @click="refreshQuote" 
            class="refresh-btn"
            :disabled="isRefreshing"
          >
            <RotateCcw class="w-3 h-3" :class="{ 'animate-spin': isRefreshing }" />
          </button>
        </div>
      </div>

      <!-- 设置子模块 -->
      <div class="settings-item config-section">
        <div class="item-header">
          <Cog class="w-4 h-4 text-violet-400" />
          <span class="item-title">应用设置</span>
        </div>
        <div class="item-content">
          <div class="setting-compact">
            <div class="setting-item">
              <label class="setting-label">每包价格</label>
              <input 
                v-model.number="localSettings.pricePerPack" 
                @change="updateSettings"
                type="number" 
                step="0.01" 
                class="setting-input"
              />
            </div>
            <div class="setting-item">
              <label class="setting-label">每日支数</label>
              <input 
                v-model.number="localSettings.cigarettesPerDay" 
                @change="updateSettings"
                type="number" 
                class="setting-input"
              />
            </div>
            <div class="setting-item">
              <label class="setting-label">每包支数</label>
              <input 
                v-model.number="localSettings.cigarettesPerPack" 
                @change="updateSettings"
                type="number" 
                class="setting-input"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- 分享子模块 -->
      <div class="settings-item share-section">
        <div class="item-header">
          <Share2 class="w-4 h-4 text-violet-400" />
          <span class="item-title">分享成就</span>
        </div>
        <div class="item-content">
          <div class="share-buttons-horizontal">
            <button @click="shareProgress" class="share-btn primary">
              <Share class="w-3 h-3" />
              分享
            </button>
            <button @click="exportData" class="share-btn secondary">
              <Download class="w-3 h-3" />
              导出
            </button>
            <button @click="resetProgress" class="share-btn danger">
              <RotateCcw class="w-3 h-3" />
              重置
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Settings, Type, Quote, Cog, Share2, Share, Download, RotateCcw } from 'lucide-vue-next'
import type { UserSettings } from '@/types/user'

interface Props {
  settings: UserSettings
}

interface Emits {
  updateSettings: [settings: UserSettings]
  shareProgress: []
  exportData: []
  resetProgress: []
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 本地设置状态
const localSettings = reactive<UserSettings>({ ...props.settings })

// 一言相关
const currentQuote = ref('坚持就是胜利，每一天的努力都在为更健康的自己铺路。')
const isRefreshing = ref(false)

// 励志名言库
const quotes = [
  '坚持就是胜利，每一天的努力都在为更健康的自己铺路。',
  '戒烟不是失去什么，而是重新获得健康和自由。',
  '每一次拒绝香烟，都是对未来更好生活的投资。',
  '健康是最大的财富，戒烟是最好的投资。',
  '今天的坚持，成就明天的健康。',
  '戒烟路上虽有挑战，但收获的是无价的健康。',
  '每一天不吸烟，都是向更好的自己迈进一步。',
  '戒烟是给自己和家人最好的礼物。'
]

// 刷新一言
const refreshQuote = async () => {
  isRefreshing.value = true
  
  // 模拟加载延迟
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const randomIndex = Math.floor(Math.random() * quotes.length)
  currentQuote.value = quotes[randomIndex]
  
  isRefreshing.value = false
}

// 更新设置
const updateSettings = () => {
  emit('updateSettings', { ...localSettings })
}

// 分享进度
const shareProgress = () => {
  emit('shareProgress')
}

// 导出数据
const exportData = () => {
  emit('exportData')
}

// 重置进度
const resetProgress = () => {
  if (confirm('确定要重置所有数据吗？此操作不可恢复。')) {
    emit('resetProgress')
  }
}

// 初始化随机一言
onMounted(() => {
  refreshQuote()
})
</script>

<style scoped>
/* 横向布局 */
.settings-horizontal {
  @apply flex items-center gap-4 p-4;
  @apply h-full;
}

.settings-item {
  @apply bg-white/5 backdrop-blur-sm rounded-xl;
  @apply border border-white/10;
  @apply p-3;
  @apply transition-all duration-300;
  @apply hover:bg-white/10;
  @apply flex-1;
  @apply min-w-0; /* 防止内容溢出 */
}

.item-header {
  @apply flex items-center gap-2 mb-2;
}

.item-title {
  @apply text-xs font-medium text-violet-200;
}

.item-content {
  @apply space-y-2;
}

/* 标题部分 */
.app-title {
  @apply text-lg font-bold text-white;
  @apply bg-gradient-to-r from-violet-400 to-purple-400;
  @apply bg-clip-text text-transparent;
}

/* 一言部分 */
.daily-quote {
  @apply text-xs text-white/90 leading-relaxed;
  @apply min-h-[2rem];
  @apply line-clamp-2; /* 限制为两行 */
}

.refresh-btn {
  @apply p-1 rounded-md;
  @apply bg-violet-500/20 hover:bg-violet-500/30;
  @apply border border-violet-500/30;
  @apply text-violet-300 hover:text-violet-200;
  @apply transition-all duration-200;
  @apply disabled:opacity-50 disabled:cursor-not-allowed;
}

/* 设置部分 */
.setting-compact {
  @apply space-y-2;
}

.setting-item {
  @apply flex items-center justify-between;
}

.setting-label {
  @apply text-xs text-white/80;
}

.setting-input {
  @apply w-16 px-1 py-1 rounded-md;
  @apply bg-white/10 border border-white/20;
  @apply text-white text-xs;
  @apply focus:outline-none focus:border-violet-400;
  @apply transition-colors duration-200;
}

/* 分享部分 */
.share-buttons-horizontal {
  @apply flex gap-1;
}

.share-btn {
  @apply flex-1 flex items-center justify-center gap-1;
  @apply px-2 py-1 rounded-md;
  @apply text-xs font-medium;
  @apply transition-all duration-200;
}

.share-btn.primary {
  @apply bg-violet-500/20 hover:bg-violet-500/30;
  @apply border border-violet-500/30;
  @apply text-violet-300 hover:text-violet-200;
}

.share-btn.secondary {
  @apply bg-blue-500/20 hover:bg-blue-500/30;
  @apply border border-blue-500/30;
  @apply text-blue-300 hover:text-blue-200;
}

.share-btn.danger {
  @apply bg-red-500/20 hover:bg-red-500/30;
  @apply border border-red-500/30;
  @apply text-red-300 hover:text-red-200;
}
</style>