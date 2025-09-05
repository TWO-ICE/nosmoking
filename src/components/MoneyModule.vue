<template>
  <div class="money-module">
    <!-- 模块标题 -->
    <div class="module-header">
      <h2 class="module-title">
        <DollarSign class="w-5 h-5" />
        金额统计
      </h2>
    </div>

    <!-- 钱袋子金币系统 -->
    <div class="main-savings">
      <div class="money-bag-container">
        <!-- 钱袋子 -->
        <div class="money-bag" ref="moneyBagRef">
          <!-- 钱袋子图片 -->
          <img 
            src="https://img.twoice.fun:666/i/2025/09/05/钱袋子-2.png" 
            alt="钱袋子" 
            class="money-bag-image"
            @error="handleImageError"
            @load="handleImageLoad"
          />
          
          <!-- 金币容器 -->
          <div class="coins-container" ref="coinsContainer">
            <img 
              v-for="coin in visibleCoins" 
              :key="coin.id"
              src="https://img.twoice.fun:666/i/2025/09/05/金币-2.png"
              alt="金币"
              class="coin"
              :style="{
                '--animation-delay': coin.style.animationDelay,
                '--animation-duration': coin.style.animationDuration
              }"
              @error="handleCoinImageError"
            />
          </div>
        </div>
        
        <!-- 精确金额显示 -->
        <div class="precise-amount">
          <span class="amount-label">节省总金额</span>
          <span class="amount-value" ref="preciseAmountRef">¥{{ preciseAmount }}</span>
        </div>
      </div>
    </div>

    <!-- 愿望清单 -->
    <div class="wishlist-section">
      <WishlistModule :current-savings="savedAmount" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch, onBeforeUnmount } from 'vue'
import { 
  DollarSign
} from 'lucide-vue-next'
import type { UserSettings, Goal } from '@/types/user'
import WishlistModule from './WishlistModule.vue'

// 金币接口定义
interface Coin {
  id: number
  style: {
    left: string
    top: string
    animationDelay: string
    animationDuration: string
  }
}

interface Props {
  quitTime: string
  settings: UserSettings
  goal?: Goal
}

const props = defineProps<Props>()



// 金币系统状态
const visibleCoins = ref<Coin[]>([])
const coinIdCounter = ref(0)
const coinsContainer = ref<HTMLElement>()
const preciseAmountRef = ref<HTMLElement>()
const moneyBagRef = ref<HTMLElement>()



// 添加响应式时间状态
const currentTime = ref(Date.now())

// 计算节省金额（精确到小数点后三位）
const savedAmount = computed(() => {
  const quitDate = new Date(props.quitTime)
  const timeDiff = currentTime.value - quitDate.getTime()
  const days = timeDiff / (1000 * 60 * 60 * 24)
  const dailyCost = (props.settings.pricePerPack / props.settings.cigarettesPerPack) * props.settings.cigarettesPerDay
  const saved = days * dailyCost
  return saved
})

// 精确金额显示（小数点后三位）
const preciseAmount = computed(() => {
  return savedAmount.value.toFixed(3)
})

// 计算每秒节省的金额
const savingsPerSecond = computed(() => {
  const dailyCost = (props.settings.pricePerPack / props.settings.cigarettesPerPack) * props.settings.cigarettesPerDay
  return dailyCost / (24 * 60 * 60) // 每秒节省的金额
})



// 金币掉落控制状态
const coinDropTimer = ref<number | null>(null) // 金币掉落定时器
const amountUpdateTimer = ref<number | null>(null) // 金额更新定时器







// 创建金币掉落动画
const createCoinAnimation = () => {
  // 限制同时显示的金币数量
  const maxVisibleCoins = 3
  
  if (visibleCoins.value.length >= maxVisibleCoins) {
    return
  }
  
  const coin: Coin = {
    id: coinIdCounter.value++,
    style: {
      left: '50%',
      top: '0%',
      animationDelay: '0s',
      animationDuration: '0.8s'
    }
  }
  
  visibleCoins.value.push(coin)
  
  // 0.8秒后移除金币
  setTimeout(() => {
    const index = visibleCoins.value.findIndex(c => c.id === coin.id)
    if (index > -1) {
      visibleCoins.value.splice(index, 1)
    }
  }, 800)
}

// 启动金额更新定时器
const startAmountUpdate = () => {
  if (amountUpdateTimer.value) {
    clearInterval(amountUpdateTimer.value)
  }
  
  // 每100ms更新一次金额
  amountUpdateTimer.value = setInterval(() => {
    currentTime.value = Date.now()
  }, 100)
}

// 启动金币掉落定时器
const startCoinDrop = () => {
  if (coinDropTimer.value) {
    clearInterval(coinDropTimer.value)
  }
  
  // 每3秒掉落一个金币
  coinDropTimer.value = setInterval(() => {
    createCoinAnimation()
  }, 3000)
}

// 停止所有定时器
const stopAllTimers = () => {
  if (amountUpdateTimer.value) {
    clearInterval(amountUpdateTimer.value)
    amountUpdateTimer.value = null
  }
  if (coinDropTimer.value) {
    clearInterval(coinDropTimer.value)
    coinDropTimer.value = null
  }
}

// 监听戒烟时间变化，重置金币掉落状态
watch(() => props.quitTime, () => {
  visibleCoins.value = []
}, { immediate: false })

// 初始化
onMounted(() => {
  nextTick(() => {
    startAmountUpdate() // 启动金额更新
    startCoinDrop() // 启动金币掉落
  })
})

// 图片加载处理
const handleImageError = (event: Event) => {
  console.warn('钱袋子图片加载失败，使用备用显示')
  const target = event.target as HTMLImageElement
  target.style.display = 'none'
  // 可以在这里添加备用的SVG或其他处理
}

const handleImageLoad = (event: Event) => {
  console.log('钱袋子图片加载成功')
}

const handleCoinImageError = (event: Event) => {
  console.warn('金币图片加载失败')
  const target = event.target as HTMLImageElement
  target.style.display = 'none'
}

// 组件卸载时清理
onBeforeUnmount(() => {
  stopAllTimers() // 清理所有定时器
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

.main-savings {
  @apply p-6;
}

.savings-display {
  @apply flex items-center gap-4;
  @apply bg-white/5 rounded-xl p-4;
  @apply border border-amber-500/20;
}

.savings-content {
  @apply flex-1;
}

.wishlist-section {
  @apply px-4 pb-4;
}

/* 节省金额部分 */
.savings-amount {
  @apply text-3xl font-bold font-mono;
  @apply bg-gradient-to-r from-amber-400 to-yellow-400;
  @apply bg-clip-text text-transparent;
}

.savings-detail {
  @apply text-sm text-amber-300 mt-1;
}



/* 钱袋子和金币系统样式 */
.money-bag-container {
  @apply relative;
  padding-top: 60px; /* 为金币掉落留出空间 */
  transform: translateZ(0); /* 启用硬件加速 */
  backface-visibility: hidden; /* 减少重绘 */
}

.money-bag {
  @apply relative mb-6 mx-auto;
  width: 120px;
  height: 144px;
  margin-top: 40px; /* 将钱袋子向下移动 */
  transition: transform 0.3s ease;
}

.money-bag:hover {
  transform: scale(1.05);
}

/* 钱袋子图片样式 */
.money-bag-image {
  @apply w-full h-full object-contain;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  transition: filter 0.3s ease;
}

.money-bag:hover .money-bag-image {
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.3));
}

/* 金币容器 */
.coins-container {
  @apply absolute pointer-events-none;
  top: -60px; /* 将金币容器向上扩展 */
  left: 0;
  width: 100%;
  height: calc(100% + 100px); /* 增加容器高度 */
  overflow: hidden;
  transform: translateZ(0); /* 启用硬件加速 */
  contain: layout style paint; /* 优化渲染性能 */
}

/* 简化的金币样式 */
.coin {
  @apply absolute pointer-events-none;
  width: 40px;
  height: 40px;
  left: 50%;
  top: 0px;
  transform: translateX(-50%);
  animation: coinDrop var(--animation-duration, 0.8s) linear forwards;
  animation-delay: var(--animation-delay, 0s);
  z-index: 10;
  object-fit: contain;
}

/* 简化的金币掉落动画 - 直线下落到数字1位置 */
@keyframes coinDrop {
  0% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateX(-50%) translateY(120px);
    opacity: 0;
  }
}

.precise-amount {
  @apply bg-white/5 rounded-lg p-3;
  @apply border border-amber-500/20;
  @apply text-center;
}

.amount-label {
  @apply block text-xs text-amber-300 mb-1;
}

.amount-value {
  @apply text-lg font-mono font-bold;
  @apply bg-gradient-to-r from-amber-400 to-yellow-400;
  @apply bg-clip-text text-transparent;
}

/* 响应式调整 - 优化移动端性能 */
@media (max-width: 768px) {
  .main-savings {
    @apply p-4;
  }
  
  .savings-display {
    @apply gap-3 p-3;
  }
  
  .savings-amount {
    @apply text-2xl;
  }
  
  .wishlist-section {
    @apply px-3;
  }
  
  .coin {
    width: 30px;
    height: 30px;
    /* 移动端减少动画复杂度 */
    animation-duration: 1.5s !important;
  }
  
  .money-bag {
    width: 100px;
    height: 120px;
  }
  
  .amount-value {
    @apply text-base;
  }
  
  .money-bag-container {
    height: 240px;
    padding-top: 40px;
  }
  
  .coins-container {
    height: 80px;
  }
  
  /* 移动端简化动画 */
  @keyframes coinDrop {
    0% {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }
    100% {
      transform: translateX(-50%) translateY(100px);
      opacity: 0;
    }
  }
}

/* 低性能设备优化 */
@media (prefers-reduced-motion: reduce) {
  .coin {
    animation-duration: 0.5s !important;
  }
  
  @keyframes coinDrop {
    0% {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }
    100% {
      transform: translateX(-50%) translateY(120px);
      opacity: 0;
    }
  }
}
</style>