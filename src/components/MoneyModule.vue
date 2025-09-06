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
      <div class="money-display">
        <!-- 左侧：钱袋子和金币动画容器 -->
        <div class="left-section">
          <div class="money-bag-container">
            <div class="money-bag" ref="moneyBagRef">
              <img 
              src="https://img.twoice.fun:666/i/2025/09/05/钱袋子-2.png" 
              alt="钱袋子" 
              class="bag-image"
              @error="handleImageError"
              @load="handleImageLoad"
              @mouseenter="startCoinDrop"
            />
            </div>
            
            <!-- 金币掉落动画 -->
            <div class="coins-container">
              <img 
                v-for="coin in visibleCoins" 
                :key="coin.id" 
                src="https://img.twoice.fun:666/i/2025/09/05/金币-2.png" 
                alt="金币" 
                class="coin"
                :style="coin.style"
                @error="handleCoinImageError"
              />
            </div>
          </div>
        </div>
        
        <!-- 右侧：累计已节省金额容器 -->
        <div class="right-section">
          <div class="savings-text">
            <span class="savings-label">累计已节省</span>
            <span class="savings-amount">¥{{ moneyStats.totalSaved.toFixed(3) }}</span>
          </div>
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
import { useMoneyStats } from '@/composables/useMoneyStats'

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

// 使用金钱统计composable
const { getMoneyStats, loadSpentAmount } = useMoneyStats()

// 金钱统计
const moneyStats = computed(() => {
  return getMoneyStats(savedAmount.value)
})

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
  
  // 每10ms更新一次金额，实现0.001维度的实时变化
  amountUpdateTimer.value = setInterval(() => {
    currentTime.value = Date.now()
  }, 10)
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
  loadSpentAmount()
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

.money-display {
  @apply flex items-center justify-between;
  @apply p-6 rounded-lg;
  background: var(--bg-secondary);
  @apply border border-white/20;
  @apply gap-8;
}

.left-section {
  @apply flex-shrink-0;
  @apply flex items-center justify-center;
  @apply w-1/2;
}

.right-section {
  @apply flex-shrink-0;
  @apply flex items-center justify-center;
  @apply w-1/2;
}

.savings-display {
  @apply flex items-center gap-4;
  background: var(--bg-secondary);
  @apply rounded-lg p-6;
  border: 1px solid var(--border-primary);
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
  @apply text-white;
}

.savings-detail {
  @apply text-sm mt-1;
  @apply text-white;
}



/* 钱袋子和金币系统样式 */
.money-bag-container {
  @apply relative;
  @apply flex items-center justify-center;
  padding-top: 40px; /* 为金币掉落留出空间 */
  width: 150px; /* 固定宽度确保居中 */
  height: 150px; /* 固定高度 */
  overflow: hidden; /* 确保整个容器不溢出 */
  position: relative;
}



.money-bag {
  @apply relative w-24 h-24;
  @apply flex items-center justify-center;
}

.bag-image {
  @apply w-full h-full object-contain;
}

/* 金币容器 - 限制在钱袋子区域内 */
.coins-container {
  @apply absolute pointer-events-none;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  width: 150px;
  height: 150px;
  overflow: hidden;
  transform-origin: center;
  contain: layout style paint;
  border-radius: 12px; /* 与黄色容器保持一致的圆角 */
}

.coin {
  @apply absolute;
  @apply pointer-events-none;
  width: 32px;
  height: 32px;
  z-index: 10;
  animation: coinDrop 0.8s ease-in forwards;
}

/* 金币掉落动画 - 从位置1（钱袋子上方）掉落到位置2（钱袋子中部/底部）消失 */
@keyframes coinDrop {
  0% {
    transform: translateX(-50%) translateY(0px);
    opacity: 1;
  }
  100% {
    transform: translateX(-50%) translateY(60px);
    opacity: 0;
  }
}

.precise-amount {
  background: var(--bg-secondary);
  @apply rounded-lg p-4;
  border: 1px solid var(--border-primary);
  @apply text-center;
}

.amount-label {
  @apply block text-xs mb-1;
  color: var(--text-secondary);
}

.amount-value {
  @apply text-lg font-mono font-bold;
  @apply text-white;
}

/* 纯文字样式的累计已节省 - 优化容器内布局 */
.savings-text {
  @apply flex flex-col items-center justify-center;
  @apply relative text-center;
  @apply px-4 py-2;
  @apply max-w-full;
  @apply space-y-1;
  @apply overflow-hidden;
}

.savings-label {
  @apply text-sm whitespace-nowrap;
  color: var(--text-secondary);
}

.savings-amount {
  @apply font-bold;
  @apply text-white;
  @apply leading-tight;
  /* 响应式字体大小，确保完整显示 */
  font-size: clamp(1.2rem, 3vw, 2.5rem);
  /* 确保文字在容器内完整显示 */
  max-width: 100%;
  word-break: break-all;
  overflow-wrap: break-word;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .money-display {
    @apply flex-col gap-6;
  }
  
  .left-section,
  .right-section {
    @apply w-full;
  }
  
  .money-bag-container {
    width: 120px;
    height: 120px;
    padding-top: 30px;
  }
  
  .money-bag {
    @apply w-20 h-20;
  }
  
  .coins-container {
    width: 120px;
    height: 120px;
    top: -30px;
  }
  
  .coin {
    width: 28px;
    height: 28px;
  }
  
  .savings-amount {
    /* 移动端进一步缩小字体确保完整显示 */
    font-size: clamp(1rem, 2.5vw, 1.5rem);
  }
}

/* 低性能设备优化 */
@media (prefers-reduced-motion: reduce) {
    .coin {
      animation-duration: 0.5s !important;
    }
    
    @keyframes coinDrop {
       0% {
         transform: translateX(-50%) translateY(0px);
         opacity: 1;
       }
       100% {
         transform: translateX(-50%) translateY(45px);
         opacity: 0;
       }
     }
  }
</style>