<template>
  <div class="wishlist-module">
    <!-- 模块标题 -->
    <div class="module-header">
      <h3 class="module-title">
        <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        心愿清单
      </h3>
      <button @click="openAddModal" class="add-wish-btn">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        添加心愿
      </button>
    </div>

    <!-- 心愿统计 -->
    <div class="wish-stats">
      <div class="stats-grid">
        <div class="stat-card" @click="setStatusFilter('all')" :class="{ active: filters.status === 'all' }">
          <div class="stat-number">{{ wishlist.length }}</div>
          <div class="stat-label">总心愿</div>
        </div>
        <div class="stat-card" @click="setStatusFilter('completed')" :class="{ active: filters.status === 'completed' }">
          <div class="stat-number">{{ completedCount }}</div>
          <div class="stat-label">已实现</div>
        </div>
        <div class="stat-card" @click="setStatusFilter('in_progress')" :class="{ active: filters.status === 'in_progress' }">
          <div class="stat-number">{{ inProgressCount }}</div>
          <div class="stat-label">进行中</div>
        </div>
        <div class="stat-card" @click="setStatusFilter('affordable')" :class="{ active: filters.status === 'affordable' }">
          <div class="stat-number">{{ affordableCount }}</div>
          <div class="stat-label">可实现</div>
        </div>
      </div>
    </div>

    <!-- 快速筛选 -->
    <div class="quick-filters" v-if="wishlist.length > 0">
      <div class="filter-tabs">
        <button 
          class="filter-tab" 
          :class="{ active: !hasActiveFilters }"
          @click="clearFilters"
        >
          全部
        </button>
        <button 
          class="filter-tab" 
          :class="{ active: filters.status === 'affordable' }"
          @click="setStatusFilter('affordable')"
        >
          可实现
        </button>
        <button 
          class="filter-tab" 
          :class="{ active: filters.status === 'in_progress' }"
          @click="setStatusFilter('in_progress')"
        >
          进行中
        </button>
      </div>
      <div class="search-box">
        <Search class="w-4 h-4" />
        <input 
          v-model="filters.search" 
          type="text" 
          placeholder="搜索心愿..."
          class="search-input"
        />
      </div>
    </div>

    <!-- 心愿展示区域 -->
    <div class="wishes-display" v-if="filteredWishlist.length > 0">
      <!-- 当前主要心愿 -->
      <div class="featured-wish" v-if="featuredWish">
        <div class="wish-card featured">
          <div class="wish-image" v-if="featuredWish.image">
            <img :src="featuredWish.image" :alt="featuredWish.name" />
          </div>
          <div class="wish-content">
            <div class="wish-header">
              <h3 class="wish-name">{{ featuredWish.name }}</h3>
              <div class="wish-price">¥{{ featuredWish.price.toFixed(2) }}</div>
            </div>
            
            <div class="progress-section">
              <div class="progress-info">
                <span class="saved">已储蓄 ¥{{ getSavedAmount(featuredWish).toFixed(2) }}</span>
                <span class="percentage">{{ getProgressPercentage(featuredWish) }}%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: getProgressPercentage(featuredWish) + '%' }"></div>
              </div>
            </div>
            
            <div class="wish-actions">
              <button 
                v-if="canAfford(featuredWish)" 
                @click="purchaseWish(featuredWish)"
                class="purchase-btn"
              >
                <ShoppingCart class="w-4 h-4" />
                立即实现
              </button>
              <button 
                v-else
                class="continue-btn"
                disabled
              >
                <Clock class="w-4 h-4" />
                继续储蓄
              </button>
              <button @click="editWish(featuredWish)" class="edit-btn">
                <Edit class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 其他心愿列表 -->
      <div class="wishes-grid" v-if="otherWishes.length > 0">
        <div 
          v-for="wish in otherWishes" 
          :key="wish.id" 
          class="wish-card small"
          @click="setFeaturedWish(wish)"
        >
          <div class="wish-image" v-if="wish.image">
            <img :src="wish.image" :alt="wish.name" />
          </div>
          <div class="wish-info">
            <h4 class="wish-name">{{ wish.name }}</h4>
            <div class="wish-price">¥{{ wish.price.toFixed(2) }}</div>
            <div class="progress-mini">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: getProgressPercentage(wish) + '%' }"></div>
              </div>
              <span class="progress-text">{{ getProgressPercentage(wish) }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="empty-state" v-else-if="wishlist.length === 0">
      <div class="empty-icon">
        <Heart class="w-16 h-16 text-gray-400" />
      </div>
      <h3 class="empty-title">还没有愿望</h3>
      <p class="empty-description">添加您想要实现的愿望，让戒烟更有动力！</p>
      <button @click="openAddModal" class="add-first-btn">
        <Plus class="w-5 h-5 mr-2" />
        添加第一个愿望
      </button>
    </div>

    <!-- 无匹配结果 -->
    <div class="no-results" v-else>
      <div class="no-results-icon">
        <Search class="w-12 h-12 text-gray-400" />
      </div>
      <h3 class="no-results-title">没有找到匹配的愿望</h3>
      <p class="no-results-description">尝试调整筛选条件或搜索关键词</p>
    </div>


    
    <!-- 购买确认对话框 -->
    <div class="modal-overlay" v-if="showPurchaseModal" @click="closePurchaseModal">
      <div class="modal-content purchase-modal" @click.stop>
        <div class="modal-header">
          <h3 class="modal-title">确认购买愿望</h3>
          <button @click="closePurchaseModal" class="modal-close">
            <X class="w-6 h-6" />
          </button>
        </div>
        
        <div class="modal-form" v-if="purchasingItem">
          <div class="purchase-info">
            <div class="purchase-item">
              <div class="item-image" v-if="purchasingItem.image">
                <img :src="purchasingItem.image" :alt="purchasingItem.name" />
              </div>
              <div class="item-icon" v-else>
                <Gift class="w-8 h-8 text-gray-400" />
              </div>
              <div class="item-details">
                <h4 class="item-name">{{ purchasingItem.name }}</h4>
                <p class="item-price">¥{{ purchasingItem.price.toFixed(2) }}</p>
              </div>
            </div>
            
            <div class="purchase-warning">
              <p class="warning-text">
                💰 购买此愿望将消耗您的戒烟奖励金，确定要继续吗？
              </p>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="button" @click="closePurchaseModal" class="cancel-btn">
              取消
            </button>
            <button @click="confirmPurchase" class="purchase-confirm-btn">
              <DollarSign class="w-4 h-4 mr-2" />
              确认购买
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 心愿弹窗 -->
    <WishModal
      :show="showAddModal"
      :editing-wish="editingItem"
      @close="closeWishModal"
      @save="saveWish"
      @update="updateWish"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  Heart,
  Plus,
  Filter,
  CheckCircle,
  DollarSign,
  Clock,
  X,
  Edit,
  Trash2,
  Gift,
  Search,
  ShoppingCart
} from 'lucide-vue-next'
import type { WishlistItem, WishlistProgress, WishlistStats, WishlistFilter } from '@/types/wishlist'
import { useMoneyStats } from '@/composables/useMoneyStats'
import WishModal from './WishModal.vue'

interface Props {
  currentSavings: number
}

const props = defineProps<Props>()

// 使用金钱统计composable
const { addSpent } = useMoneyStats()

// 响应式数据
const wishlist = ref<WishlistItem[]>([])
const showFilters = ref(false)
const filters = ref<WishlistFilter>({})
const showPurchaseModal = ref(false)
const purchasingItem = ref<WishlistItem | null>(null)
const showAddModal = ref(false)
const editingItem = ref<WishlistItem | null>(null)

// 计算属性
const wishlistProgress = computed((): WishlistProgress[] => {
  return wishlist.value.map(item => {
    const progressPercentage = (props.currentSavings / item.price) * 100
    const remainingAmount = Math.max(0, item.price - props.currentSavings)
    const canAfford = props.currentSavings >= item.price
    
    return {
      item,
      currentSavings: props.currentSavings,
      progressPercentage,
      remainingAmount,
      canAfford
    }
  })
})

const wishlistStats = computed((): WishlistStats | null => {
  if (wishlist.value.length === 0) return null
  
  const totalItems = wishlist.value.length
  const completedItems = wishlist.value.filter(item => item.completed).length
  const inProgressItems = wishlist.value.filter(item => !item.completed).length
  const affordableItems = wishlistProgress.value.filter(item => item.canAfford && !item.item.completed).length
  const totalValue = wishlist.value.reduce((sum, item) => sum + item.price, 0)
  const totalSavingsNeeded = wishlist.value.reduce((sum, item) => {
    return sum + Math.max(0, item.price - props.currentSavings)
  }, 0)
  const averageProgress = wishlistProgress.value.reduce((sum, item) => {
    return sum + Math.min(item.progressPercentage, 100)
  }, 0) / totalItems
  
  return {
    totalItems,
    completedItems,
    inProgressItems,
    affordableItems,
    totalValue,
    totalSavingsNeeded,
    averageProgress
  }
})

const categories = computed(() => {
  const cats = wishlist.value
    .map(item => item.category)
    .filter(Boolean)
    .filter((cat, index, arr) => arr.indexOf(cat) === index)
  return cats.sort()
})

// 统计数据
const completedCount = computed(() => wishlist.value.filter(w => w.completed).length)
const inProgressCount = computed(() => wishlist.value.filter(w => !w.completed && getSavedAmount(w) > 0).length)
const affordableCount = computed(() => wishlist.value.filter(w => !w.completed && canAfford(w)).length)

const hasActiveFilters = computed(() => {
  return !!(filters.value.status || filters.value.search)
})

const filteredWishlist = computed(() => {
  let filtered = wishlist.value
  
  // 状态筛选
  if (filters.value.status) {
    switch (filters.value.status) {
      case 'completed':
        filtered = filtered.filter(w => w.completed)
        break
      case 'in_progress':
        filtered = filtered.filter(w => !w.completed && getSavedAmount(w) > 0)
        break
      case 'affordable':
        filtered = filtered.filter(w => !w.completed && canAfford(w))
        break
    }
  }
  
  // 搜索筛选
  if (filters.value.search) {
    const searchText = filters.value.search.toLowerCase()
    filtered = filtered.filter(w => 
      w.name.toLowerCase().includes(searchText) ||
      w.description?.toLowerCase().includes(searchText)
    )
  }
  
  return filtered
})

// 主要展示的心愿
const featuredWish = computed(() => {
  const incomplete = filteredWishlist.value.filter(w => !w.completed)
  if (incomplete.length === 0) return null
  
  // 优先显示可实现的心愿
  const affordable = incomplete.filter(w => canAfford(w))
  if (affordable.length > 0) {
    return affordable.sort((a, b) => getProgressPercentage(b) - getProgressPercentage(a))[0]
  }
  
  // 否则显示进度最高的
  return incomplete.sort((a, b) => getProgressPercentage(b) - getProgressPercentage(a))[0]
})

// 其他心愿
const otherWishes = computed(() => {
  if (!featuredWish.value) return filteredWishlist.value
  return filteredWishlist.value.filter(w => w.id !== featuredWish.value?.id)
})

// 辅助方法
const getSavedAmount = (wish: WishlistItem) => {
  return Math.min(props.currentSavings, wish.price)
}

const getProgressPercentage = (wish: WishlistItem) => {
  return Math.round((getSavedAmount(wish) / wish.price) * 100)
}

const canAfford = (wish: WishlistItem) => {
  return props.currentSavings >= wish.price
}

const setStatusFilter = (status: string) => {
  if (filters.value.status === status) {
    clearFilters()
  } else {
    filters.value.status = status
  }
}

const clearFilters = () => {
  filters.value = {}
}

const setFeaturedWish = (wish: WishlistItem) => {
  // 可以在这里添加逻辑来设置主要展示的心愿
  // 目前通过计算属性自动选择
}



const deleteWishlistItem = (id: string) => {
  if (confirm('确定要删除这个愿望吗？')) {
    wishlist.value = wishlist.value.filter(item => item.id !== id)
    saveToLocalStorage()
  }
}

// 心愿弹窗相关方法
const openAddModal = () => {
  editingItem.value = null
  showAddModal.value = true
}

const editWish = (wish: WishlistItem) => {
  editingItem.value = wish
  showAddModal.value = true
}

const closeWishModal = () => {
  showAddModal.value = false
  editingItem.value = null
}

const saveWish = (wishData: Omit<WishlistItem, 'id' | 'createdAt' | 'updatedAt'>) => {
  const newWish: WishlistItem = {
    id: Date.now().toString(),
    ...wishData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  wishlist.value.push(newWish)
  saveToLocalStorage()
}

const updateWish = (id: string, wishData: Omit<WishlistItem, 'id' | 'createdAt' | 'updatedAt'>) => {
  const index = wishlist.value.findIndex(item => item.id === id)
  if (index > -1) {
    wishlist.value[index] = {
      ...wishlist.value[index],
      ...wishData,
      updatedAt: new Date().toISOString()
    }
    saveToLocalStorage()
  }
}



// 购买愿望相关方法
const purchaseWish = (item: WishlistItem) => {
  purchasingItem.value = item
  showPurchaseModal.value = true
}

const confirmPurchase = () => {
  if (!purchasingItem.value) return
  
  const item = purchasingItem.value
  const index = wishlist.value.findIndex(w => w.id === item.id)
  
  if (index !== -1) {
    // 标记为已完成
    wishlist.value[index] = {
      ...item,
      completed: true,
      completedAt: new Date().toISOString()
    }
    
    // 添加到已花费金额
    addSpent(item.price)
    
    // 保存到本地存储
    saveToLocalStorage()
  }
  
  closePurchaseModal()
}

const closePurchaseModal = () => {
  showPurchaseModal.value = false
  purchasingItem.value = null
}



const saveToLocalStorage = () => {
  localStorage.setItem('wishlist', JSON.stringify(wishlist.value))
}

const loadFromLocalStorage = () => {
  try {
    const saved = localStorage.getItem('wishlist')
    if (saved) {
      wishlist.value = JSON.parse(saved)
    }
  } catch (error) {
    console.error('Failed to load wishlist from localStorage:', error)
  }
}

// 生命周期
onMounted(() => {
  loadFromLocalStorage()
})

// 监听愿望清单变化，自动保存
watch(wishlist, () => {
  saveToLocalStorage()
}, { deep: true })
</script>

<style scoped>
.wishlist-module {
  @apply w-full space-y-6;
}

/* 模块标题 */
.module-header {
  @apply flex items-center justify-between;
  @apply mb-6;
}

.module-title {
  @apply flex items-center gap-2;
  @apply text-lg font-semibold text-white;
}

.add-wish-btn {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-wish-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

/* 心愿统计 */
.wish-stats {
  @apply mb-6;
}

.stats-grid {
  @apply grid grid-cols-4 gap-3;
}

.stat-card {
  @apply text-center p-4 rounded-xl;
  @apply bg-gradient-to-br from-white/10 to-white/5;
  @apply border border-white/15 backdrop-blur-sm;
  @apply cursor-pointer transition-all duration-300;
  @apply hover:bg-gradient-to-br hover:from-white/20 hover:to-white/10;
  @apply hover:border-white/30 hover:shadow-lg hover:shadow-white/10;
  @apply hover:scale-105 hover:-translate-y-1;
}

.stat-card.active {
  @apply bg-gradient-to-br from-blue-500/20 to-purple-500/15;
  @apply border-blue-400/40 shadow-lg shadow-blue-500/20;
}

.stat-number {
  @apply text-xl font-bold text-white;
}

.stat-label {
  @apply text-xs text-white/70 mt-1;
}

/* 快速筛选 */
.quick-filters {
  @apply flex items-center justify-between gap-4;
  @apply mb-6;
}

.filter-tabs {
  @apply flex gap-2;
}

.filter-tab {
  @apply px-4 py-2 rounded-xl;
  @apply text-sm text-white/70 font-medium;
  @apply bg-gradient-to-r from-white/10 to-white/5;
  @apply border border-white/15 backdrop-blur-sm;
  @apply transition-all duration-300;
  @apply hover:bg-gradient-to-r hover:from-white/20 hover:to-white/10;
  @apply hover:text-white hover:border-white/30;
  @apply hover:scale-105;
}

.filter-tab.active {
  @apply bg-gradient-to-r from-blue-500/25 to-purple-500/20;
  @apply text-white border-blue-400/40;
  @apply shadow-lg shadow-blue-500/20;
}

.search-box {
  @apply flex items-center gap-2;
  @apply px-4 py-2 rounded-xl;
  @apply bg-gradient-to-r from-white/10 to-white/5;
  @apply border border-white/20 backdrop-blur-sm;
  @apply focus-within:border-blue-400/40 focus-within:shadow-lg focus-within:shadow-blue-500/20;
  @apply transition-all duration-300;
}

.search-input {
  @apply bg-transparent border-none outline-none;
  @apply text-white placeholder-white/50;
  @apply text-sm;
}

/* 心愿展示区域 - 重新设计 */
.wishes-display {
  @apply space-y-8;
}

.featured-wish {
  @apply mb-8;
}

.wish-card.featured {
  @apply flex gap-6 p-8 rounded-2xl;
  @apply bg-gradient-to-br from-blue-600/20 via-purple-600/15 to-pink-600/10;
  @apply border border-blue-400/30;
  @apply backdrop-blur-md shadow-2xl;
  @apply hover:shadow-blue-500/20 hover:border-blue-400/50;
  @apply transition-all duration-300 ease-out;
  @apply relative overflow-hidden;
}

.wish-card.featured::before {
  content: '';
  @apply absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent;
  @apply opacity-0 hover:opacity-100 transition-opacity duration-500;
  transform: translateX(-100%);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.wish-card.featured .wish-image {
  @apply w-32 h-32 rounded-xl overflow-hidden;
  @apply bg-gradient-to-br from-white/20 to-white/10;
  @apply border border-white/30 shadow-lg;
  @apply flex-shrink-0;
}

.wish-card.featured .wish-image img {
  @apply w-full h-full object-cover;
  @apply hover:scale-105 transition-transform duration-300;
}

.wish-content {
  @apply flex-1 space-y-5;
  @apply relative z-10;
}

.wish-info {
  @apply space-y-3;
}

.wish-name {
  @apply text-2xl font-bold text-white;
  @apply bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent;
  @apply leading-tight;
}

.wish-price {
  @apply text-3xl font-extrabold;
  @apply bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent;
  @apply drop-shadow-sm;
}

.progress-section {
  @apply space-y-3 p-4 rounded-xl;
  @apply bg-gradient-to-r from-white/10 to-white/5;
  @apply border border-white/20 backdrop-blur-sm;
  @apply shadow-inner;
}

.progress-info {
  @apply flex justify-between items-center;
}

.saved {
  @apply text-sm font-semibold text-green-300;
  @apply flex items-center gap-1;
}

.percentage {
  @apply text-lg font-bold text-white;
  @apply bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent;
}

.progress-bar {
  @apply w-full h-4 rounded-full overflow-hidden;
  @apply bg-gradient-to-r from-gray-700 to-gray-600;
  @apply shadow-inner border border-white/10;
}

.progress-fill {
  @apply h-full transition-all duration-700 ease-out;
  @apply bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400;
  @apply shadow-lg shadow-blue-500/30;
  @apply relative overflow-hidden;
}

.progress-fill::after {
  content: '';
  @apply absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent;
  @apply opacity-60;
  animation: progress-shine 2s ease-in-out infinite;
}

@keyframes progress-shine {
  0% { transform: translateX(-100%); }
  50% { transform: translateX(100%); }
  100% { transform: translateX(100%); }
}

.wish-header {
  @apply flex items-start justify-between;
}

.wish-name {
  @apply text-lg font-semibold text-white;
}

.wish-price {
  @apply text-xl font-bold text-white;
}

.progress-section {
  @apply space-y-2;
}

.progress-info {
  @apply flex justify-between text-sm;
}

.saved {
  @apply text-white/80;
}

.percentage {
  @apply text-white font-medium;
}

.progress-bar {
  @apply w-full h-2 bg-white/20 rounded-full overflow-hidden;
}

.progress-fill {
  @apply h-full bg-gradient-to-r from-blue-400 to-purple-400;
  @apply transition-all duration-300;
}

.wish-actions {
  @apply flex gap-2;
}

.purchase-btn {
  @apply flex items-center gap-2;
  @apply px-4 py-2 rounded-lg;
  @apply bg-green-500 hover:bg-green-600;
  @apply text-white font-medium;
  @apply transition-all duration-200;
}

.continue-btn {
  @apply flex items-center gap-2;
  @apply px-4 py-2 rounded-lg;
  @apply bg-white/10 text-white/50;
  @apply cursor-not-allowed;
}

.edit-btn {
  @apply p-2 rounded-lg;
  @apply bg-white/10 hover:bg-white/20;
  @apply text-white;
  @apply transition-all duration-200;
}

/* 其他心愿网格 - 重新设计 */
.wishes-grid {
  @apply grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6;
}

.wish-card.small {
  @apply p-5 rounded-xl;
  @apply bg-gradient-to-br from-white/10 to-white/5;
  @apply border border-white/15 backdrop-blur-sm;
  @apply cursor-pointer transition-all duration-300;
  @apply hover:bg-gradient-to-br hover:from-white/20 hover:to-white/10;
  @apply hover:border-white/30 hover:shadow-lg hover:shadow-white/10;
  @apply hover:scale-105 hover:-translate-y-1;
  @apply relative overflow-hidden;
}

.wish-card.small::before {
  content: '';
  @apply absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/5;
  @apply opacity-0 hover:opacity-100 transition-opacity duration-300;
}

.wish-card.small .wish-image {
  @apply w-full h-20 rounded-lg overflow-hidden mb-3;
  @apply bg-gradient-to-br from-white/15 to-white/5;
  @apply border border-white/20;
  @apply relative z-10;
}

.wish-card.small .wish-image img {
  @apply w-full h-full object-cover;
  @apply hover:scale-110 transition-transform duration-300;
}

.wish-card.small .wish-info {
  @apply space-y-2 relative z-10;
}

.wish-card.small .wish-name {
  @apply text-sm font-semibold text-white;
  @apply truncate;
}

.wish-card.small .wish-price {
  @apply text-lg font-bold;
  @apply bg-gradient-to-r from-yellow-300 to-amber-300 bg-clip-text text-transparent;
}

.wish-card.small .progress-mini {
  @apply mt-3;
}

.wish-card.small .progress-bar {
  @apply w-full h-2 rounded-full overflow-hidden;
  @apply bg-gradient-to-r from-gray-600 to-gray-500;
}

.wish-card.small .progress-fill {
  @apply h-full transition-all duration-500;
  @apply bg-gradient-to-r from-blue-400 to-purple-400;
  @apply shadow-sm shadow-blue-400/30;
}

.wish-card.small .wish-image {
  @apply w-full h-20 rounded-lg overflow-hidden mb-3;
  @apply bg-white/10;
}

.wish-card.small .wish-image img {
  @apply w-full h-full object-cover;
}

.wish-info {
  @apply space-y-2;
}

.wish-card.small .wish-name {
  @apply text-sm font-medium text-white;
  @apply truncate;
}

.wish-card.small .wish-price {
  @apply text-sm font-semibold text-white/80;
}

.progress-mini {
  @apply flex items-center gap-2;
}

.progress-mini .progress-bar {
  @apply flex-1 h-1 bg-white/20 rounded-full;
}

.progress-text {
  @apply text-xs text-white/70;
}

.wish-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wish-icon {
  flex-shrink: 0;
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fdf2f8;
  border: 2px dashed #f9a8d4;
  border-radius: 0.75rem;
}

.wish-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.wish-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.wish-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.wish-description {
  color: #6b7280;
  line-height: 1.5;
  margin: 0;
}

.wish-price {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.progress-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.wish-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.purchase-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);
}

.purchase-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(16, 185, 129, 0.3);
}

/* 空状态样式 */
.empty-current-wish {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  text-align: center;
  background: #f9fafb;
  border: 2px dashed #d1d5db;
  border-radius: 1rem;
}

.add-wish-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-wish-btn:hover {
  background: #2563eb;
  transform: translateY(-1px);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .current-wish-card {
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
  }

  .wish-image,
  .wish-icon {
    width: 100px;
    height: 100px;
    align-self: center;
  }

  .wish-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .wish-name {
    font-size: 1.25rem;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
}

.stat-icon {
  @apply flex-shrink-0;
}

.stat-content {
  @apply flex-1 min-w-0;
}

.stat-value {
  @apply text-lg font-bold text-white;
}

.stat-label {
  @apply text-sm text-white/70;
}

.filters-section {
  @apply bg-white/5 rounded-lg p-5;
  @apply border border-white/10;
  @apply space-y-4;
}

.filters-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4;
}

.filter-group {
  @apply space-y-2;
}

.filter-label {
  @apply block text-sm font-medium text-white/70;
}

.filter-select,
.filter-input {
  @apply w-full px-3 py-2 rounded-lg;
  background: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  color: var(--text-primary);
  @apply placeholder-gray-400;
  @apply focus:outline-none focus:ring-2;
  focus-ring-color: var(--accent-primary);
}

.filter-actions {
  @apply flex justify-end;
}

.clear-filters-btn {
  @apply flex items-center;
  color: var(--text-secondary);
  @apply text-sm;
}

.wishlist-grid {
  @apply grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4;
}

.wishlist-card {
  background: var(--bg-secondary);
  @apply rounded-lg;
  border: 1px solid var(--border-primary);
  @apply overflow-hidden;
}

.wishlist-card.completed {
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%);
  border: 1px solid var(--accent-green);
  @apply opacity-75;
}

/* 移除completed卡片悬浮效果 */

.wishlist-card.completed .item-image img {
  @apply grayscale;
}

.wishlist-card.completed .item-name {
  color: var(--accent-green);
}

.wishlist-card.completed .price-value {
  color: var(--accent-green);
}

.wishlist-card.affordable {
  border: 1px solid var(--accent-green);
}

/* 移除affordable卡片悬浮效果 */

.wishlist-card.high-priority {
  border: 1px solid var(--accent-red);
}

.wishlist-card.medium-priority {
  border: 1px solid var(--accent-yellow);
}

.wishlist-card.low-priority {
  border: 1px solid var(--accent-blue);
}

.card-header {
  @apply flex justify-between items-center p-4 pb-2;
}

.priority-badge {
  @apply px-2 py-1 rounded-full text-xs font-medium;
}

.priority-high {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(220, 38, 38, 0.2) 100%);
  color: var(--accent-red);
  border: 1px solid var(--accent-red);
}

.priority-medium {
  background: linear-gradient(135deg, rgba(254, 202, 87, 0.2) 0%, rgba(251, 191, 36, 0.2) 100%);
  color: var(--accent-yellow);
  border: 1px solid var(--accent-yellow);
}

.priority-low {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.2) 100%);
  color: var(--accent-blue);
  border: 1px solid var(--accent-blue);
}

/* 卡片操作 - 重新设计 */
.card-actions {
  @apply flex gap-3 mt-4;
}

.action-btn {
  @apply p-3 rounded-xl;
  @apply bg-gradient-to-br from-white/15 to-white/5;
  @apply border border-white/25 backdrop-blur-sm;
  @apply text-white/80 hover:text-white;
  @apply transition-all duration-300 ease-out;
  @apply hover:scale-110 hover:-translate-y-0.5;
  @apply shadow-lg hover:shadow-xl;
  @apply relative overflow-hidden;
}

.action-btn::before {
  content: '';
  @apply absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent;
  @apply opacity-0 hover:opacity-100 transition-opacity duration-300;
  transform: translateX(-100%);
}

.action-btn:hover::before {
  animation: button-shine 0.6s ease-out;
}

@keyframes button-shine {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.action-btn.edit {
  @apply hover:bg-gradient-to-br hover:from-blue-500/25 hover:to-blue-600/15;
  @apply hover:border-blue-400/40 hover:shadow-blue-500/25;
  @apply hover:text-blue-200;
}

.action-btn.delete {
  @apply hover:bg-gradient-to-br hover:from-red-500/25 hover:to-red-600/15;
  @apply hover:border-red-400/40 hover:shadow-red-500/25;
  @apply hover:text-red-200;
}

.action-btn.buy {
  @apply hover:bg-gradient-to-br hover:from-green-500/25 hover:to-green-600/15;
  @apply hover:border-green-400/40 hover:shadow-green-500/25;
  @apply hover:text-green-200;
}

.card-content {
  @apply p-4 pt-2 space-y-3;
}

.item-image {
  @apply w-full h-28 rounded-xl overflow-hidden;
  @apply border border-white/10;
}

.item-image img {
  @apply w-full h-full object-cover;
}

.item-icon {
  @apply flex justify-center items-center h-28;
  @apply bg-gradient-to-br from-white/10 to-white/20 rounded-xl;
  @apply border border-white/10;
}

.item-name {
  @apply text-lg font-bold;
  color: var(--text-primary);
  @apply overflow-hidden text-ellipsis;
  word-break: break-word;
  overflow-wrap: break-word;
}

.item-description {
  @apply text-sm line-clamp-2;
  color: var(--text-secondary);
  @apply overflow-hidden;
  word-break: break-word;
  overflow-wrap: break-word;
}

.item-price {
  @apply flex justify-between items-center;
}

.price-label {
  @apply text-sm;
  color: var(--text-secondary);
}

.price-value {
  @apply text-lg font-bold;
  color: var(--accent-yellow);
}

.progress-section {
  @apply space-y-2;
  @apply p-3 rounded-xl;
  background: var(--bg-secondary);
  border: 1px solid var(--border-primary);
}

.progress-info {
  @apply flex justify-between items-center text-sm;
}

.progress-text {
  color: var(--text-secondary);
  @apply font-medium;
  @apply overflow-hidden text-ellipsis;
  word-break: break-word;
  overflow-wrap: break-word;
}

.remaining-text {
  color: var(--accent-orange);
  @apply font-medium;
}

.achieved-text {
  @apply flex items-center font-medium;
  color: var(--accent-green);
}

.progress-bar {
  @apply w-full h-3 rounded-full overflow-hidden;
  background: var(--bg-tertiary);
  @apply shadow-inner;
}

.progress-fill {
  @apply h-full transition-all duration-700 ease-out;
  background: var(--gradient-primary);
  @apply shadow-sm;
}

.progress-fill.completed {
  background: var(--gradient-success);
  box-shadow: 0 2px 8px rgba(34, 197, 94, 0.3);
}

.item-tags {
  @apply flex flex-wrap gap-2 mt-4;
}

.tag {
  @apply px-3 py-1.5 rounded-full text-xs font-medium;
  @apply bg-gradient-to-r from-white/15 to-white/10;
  @apply text-white/90 border border-white/25;
  @apply backdrop-blur-sm shadow-sm;
  @apply hover:bg-gradient-to-r hover:from-white/25 hover:to-white/15;
  @apply hover:border-white/40 hover:text-white;
  @apply hover:shadow-md hover:scale-105;
  @apply transition-all duration-200 ease-out;
  @apply relative overflow-hidden;
}

.tag::before {
  content: '';
  @apply absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/15 to-pink-400/20;
  @apply opacity-0 hover:opacity-100 transition-opacity duration-300;
}

.tag.priority-high {
  @apply bg-gradient-to-r from-red-500/20 to-pink-500/15;
  @apply border-red-400/30 text-red-200;
  @apply hover:from-red-500/30 hover:to-pink-500/25;
}

.tag.priority-medium {
  @apply bg-gradient-to-r from-yellow-500/20 to-orange-500/15;
  @apply border-yellow-400/30 text-yellow-200;
  @apply hover:from-yellow-500/30 hover:to-orange-500/25;
}

.tag.priority-low {
  @apply bg-gradient-to-r from-green-500/20 to-emerald-500/15;
  @apply border-green-400/30 text-green-200;
  @apply hover:from-green-500/30 hover:to-emerald-500/25;
}

.tag.category {
  @apply bg-gradient-to-r from-blue-500/20 to-indigo-500/15;
  @apply border-blue-400/30 text-blue-200;
  @apply hover:from-blue-500/30 hover:to-indigo-500/25;
}

/* 空状态 */
.empty-state {
  @apply text-center py-12;
}

.empty-icon {
  @apply w-16 h-16 mx-auto mb-4;
  @apply text-white/30;
}

.empty-title {
  @apply text-lg font-medium text-white mb-2;
}

.empty-description {
  @apply text-white/70 mb-6;
}

.add-wish-btn {
  @apply inline-flex items-center gap-2;
  @apply px-4 py-2 rounded-lg;
  @apply bg-blue-500 hover:bg-blue-600;
  @apply text-white font-medium;
  @apply transition-all duration-200;
}

.no-results {
  @apply text-center py-8;
}

.no-results-icon {
  @apply w-12 h-12 mx-auto mb-3;
  @apply text-white/30;
}

.no-results-title {
  @apply text-base font-medium text-white mb-2;
}

.no-results-description {
  @apply text-white/70;
}

/* 模态框样式 - 深蓝色主题 */
.modal-overlay {
  @apply fixed inset-0 bg-black/60 backdrop-blur-sm;
  @apply flex items-center justify-center p-4;
  @apply z-50;
}

.modal-content {
  background: linear-gradient(135deg, rgba(30, 58, 138, 0.95) 0%, rgba(37, 99, 235, 0.95) 100%);
  @apply rounded-2xl shadow-2xl;
  @apply w-full max-w-lg max-h-[90vh] overflow-y-auto;
  @apply border border-blue-400/30;
  backdrop-filter: blur(20px);
}

.modal-header {
  @apply flex items-center justify-between;
  @apply p-6 pb-4;
}

.modal-title {
  @apply text-xl font-bold text-white;
}

.modal-close {
  @apply p-2 rounded-xl;
  @apply text-white/70 hover:text-white;
  @apply bg-white/10 hover:bg-white/20;
  @apply transition-all duration-200;
}

.modal-form {
  @apply p-6 pt-2 space-y-5;
}

.form-group {
  @apply space-y-2;
}

.form-label {
  @apply block text-sm font-semibold text-white/90;
}

.form-input {
  @apply w-full px-4 py-3 rounded-xl;
  @apply bg-white/10 border border-white/20;
  @apply text-white placeholder-white/50;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400;
  @apply transition-all duration-200;
}

.form-textarea {
  @apply w-full px-4 py-3 rounded-xl;
  @apply bg-white/10 border border-white/20;
  @apply text-white placeholder-white/50;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400;
  @apply transition-all duration-200;
  @apply resize-none;
}

.form-select {
  @apply w-full px-4 py-3 rounded-xl;
  @apply bg-white/10 border border-white/20;
  @apply text-white;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400;
  @apply transition-all duration-200;
}

.form-row {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4;
}

.image-preview {
  @apply mt-3 rounded-xl overflow-hidden;
  @apply border border-white/20;
}

.preview-img {
  @apply w-full h-32 object-cover;
}

.form-actions {
  @apply flex gap-3 pt-4;
}

.cancel-btn {
  @apply flex-1 px-6 py-3 rounded-xl;
  @apply bg-white/10 text-white/80 font-medium;
  @apply hover:bg-white/20 hover:text-white;
  @apply transition-all duration-200;
}

.save-btn {
  @apply flex-1 px-6 py-3 rounded-xl;
  @apply bg-gradient-to-r from-blue-500 to-blue-600;
  @apply text-white font-semibold;
  @apply hover:from-blue-600 hover:to-blue-700;
  @apply transition-all duration-200;
  @apply shadow-lg shadow-blue-500/25;
}

/* 购买确认弹窗样式 */
.purchase-modal {
  @apply max-w-md;
}

.purchase-info {
  @apply space-y-4;
}

.purchase-item {
  @apply flex items-center gap-4 p-4 rounded-xl;
  @apply bg-white/10 border border-white/20;
}

.item-image {
  @apply w-16 h-16 rounded-lg overflow-hidden;
  @apply border border-white/20;
}

.item-image img {
  @apply w-full h-full object-cover;
}

.item-icon {
  @apply w-16 h-16 rounded-lg;
  @apply bg-white/10 flex items-center justify-center;
}

.item-details {
  @apply flex-1;
}

.item-name {
  @apply font-semibold text-white;
}

.item-price {
  @apply text-lg font-bold text-blue-300;
}

.purchase-warning {
  @apply p-4 rounded-xl;
  @apply bg-amber-500/20 border border-amber-400/30;
}

.warning-text {
  @apply text-sm text-amber-200;
}

.purchase-confirm-btn {
  @apply flex-1 flex items-center justify-center px-6 py-3 rounded-xl;
  @apply bg-gradient-to-r from-green-500 to-emerald-500;
  @apply text-white font-semibold;
  @apply transition-all duration-200;
  @apply shadow-lg shadow-green-500/25;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .wishlist-module {
    @apply p-4;
  }
  
  .stats-grid {
    @apply grid-cols-2;
  }
  
  .wishes-grid {
    @apply grid-cols-1;
  }
  
  .wish-card.featured {
    @apply flex-col;
  }
  
  .wish-card.featured .wish-image {
    @apply w-full h-32;
  }
  
  .quick-filters {
    @apply flex-col gap-3;
  }
  
  .filter-tabs {
    @apply justify-center;
  }
}
</style>