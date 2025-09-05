<template>
  <div class="wishlist-module">
    <!-- 头部标题和操作按钮 -->
    <div class="header">
      <h3 class="title">
        <Heart class="w-6 h-6 mr-2 text-pink-400" />
        我的愿望清单
      </h3>
      <div class="header-actions">
        <button 
          class="add-btn"
          @click="showAddModal = true"
        >
          <Plus class="w-5 h-5 mr-2" />
          添加愿望
        </button>
        <button 
          class="filter-btn"
          @click="showFilters = !showFilters"
          :class="{ active: hasActiveFilters }"
        >
          <Filter class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- 统计信息 -->
    <div class="stats-section" v-if="wishlistStats">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">
            <Target class="w-5 h-5 text-blue-400" />
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ wishlistStats.totalItems }}</div>
            <div class="stat-label">总愿望</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <CheckCircle class="w-5 h-5 text-green-400" />
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ wishlistStats.affordableItems }}</div>
            <div class="stat-label">可实现</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <DollarSign class="w-5 h-5 text-yellow-400" />
          </div>
          <div class="stat-content">
            <div class="stat-value">¥{{ wishlistStats.totalValue.toFixed(2) }}</div>
            <div class="stat-label">总价值</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <TrendingUp class="w-5 h-5 text-purple-400" />
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ wishlistStats.averageProgress.toFixed(1) }}%</div>
            <div class="stat-label">平均进度</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 筛选器 -->
    <div class="filters-section" v-if="showFilters">
      <div class="filters-grid">
        <div class="filter-group">
          <label class="filter-label">分类</label>
          <select v-model="filters.category" class="filter-select">
            <option value="">全部分类</option>
            <option v-for="category in categories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </div>
        <div class="filter-group">
          <label class="filter-label">优先级</label>
          <select v-model="filters.priority" class="filter-select">
            <option value="">全部优先级</option>
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
        </div>
        <div class="filter-group">
          <label class="filter-label">状态</label>
          <select v-model="filters.canAfford" class="filter-select">
            <option :value="undefined">全部状态</option>
            <option :value="true">可实现</option>
            <option :value="false">未达成</option>
          </select>
        </div>
        <div class="filter-group">
          <label class="filter-label">搜索</label>
          <input 
            v-model="filters.searchText" 
            type="text" 
            placeholder="搜索愿望..."
            class="filter-input"
          />
        </div>
      </div>
      <div class="filter-actions">
        <button @click="clearFilters" class="clear-filters-btn">
          <X class="w-4 h-4 mr-1" />
          清除筛选
        </button>
      </div>
    </div>

    <!-- 愿望清单 -->
    <div class="wishlist-grid" v-if="filteredWishlist.length > 0">
      <div 
        v-for="item in filteredWishlist" 
        :key="item.item.id"
        class="wishlist-card"
        :class="{
          'affordable': item.canAfford,
          'high-priority': item.item.priority === 'high',
          'medium-priority': item.item.priority === 'medium',
          'low-priority': item.item.priority === 'low'
        }"
      >
        <div class="card-header">
          <div class="priority-badge" :class="`priority-${item.item.priority}`">
            {{ getPriorityText(item.item.priority) }}
          </div>
          <div class="card-actions">
            <button @click="editWishlistItem(item.item)" class="action-btn edit">
              <Edit class="w-4 h-4" />
            </button>
            <button @click="deleteWishlistItem(item.item.id)" class="action-btn delete">
              <Trash2 class="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div class="card-content">
          <div class="item-image" v-if="item.item.image">
            <img :src="item.item.image" :alt="item.item.name" />
          </div>
          <div class="item-icon" v-else>
            <Gift class="w-8 h-8 text-gray-400" />
          </div>
          
          <h4 class="item-name">{{ item.item.name }}</h4>
          <p class="item-description" v-if="item.item.description">
            {{ item.item.description }}
          </p>
          
          <div class="item-price">
            <span class="price-label">目标价格</span>
            <span class="price-value">¥{{ item.item.price.toFixed(2) }}</span>
          </div>
          
          <div class="progress-section">
            <div class="progress-info">
              <span class="progress-text">进度: {{ item.progressPercentage.toFixed(1) }}%</span>
              <span class="remaining-text" v-if="!item.canAfford">
                还需: ¥{{ item.remainingAmount.toFixed(2) }}
              </span>
              <span class="achieved-text" v-else>
                <CheckCircle class="w-4 h-4 mr-1" />
                已达成！
              </span>
            </div>
            <div class="progress-bar">
              <div 
                class="progress-fill" 
                :style="{ width: `${Math.min(item.progressPercentage, 100)}%` }"
                :class="{ 'completed': item.canAfford }"
              ></div>
            </div>
          </div>
          
          <div class="item-tags" v-if="item.item.tags && item.item.tags.length > 0">
            <span v-for="tag in item.item.tags" :key="tag" class="tag">
              {{ tag }}
            </span>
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
      <button @click="showAddModal = true" class="add-first-btn">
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

    <!-- 添加/编辑愿望弹窗 -->
    <div class="modal-overlay" v-if="showAddModal || editingItem" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3 class="modal-title">
            {{ editingItem ? '编辑愿望' : '添加新愿望' }}
          </h3>
          <button @click="closeModal" class="modal-close">
            <X class="w-6 h-6" />
          </button>
        </div>
        
        <form @submit.prevent="saveWishlistItem" class="modal-form">
          <div class="form-group">
            <label class="form-label">愿望名称 *</label>
            <input 
              v-model="formData.name" 
              type="text" 
              required 
              placeholder="输入愿望名称..."
              class="form-input"
            />
          </div>
          
          <div class="form-group">
            <label class="form-label">目标价格 *</label>
            <input 
              v-model.number="formData.price" 
              type="number" 
              step="0.01" 
              min="0" 
              required 
              placeholder="0.00"
              class="form-input"
            />
          </div>
          
          <div class="form-group">
            <label class="form-label">描述</label>
            <textarea 
              v-model="formData.description" 
              placeholder="描述这个愿望..."
              rows="3"
              class="form-textarea"
            ></textarea>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">分类</label>
              <input 
                v-model="formData.category" 
                type="text" 
                placeholder="如：数码、服装、旅行..."
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">优先级</label>
              <select v-model="formData.priority" class="form-select">
                <option value="low">低</option>
                <option value="medium">中</option>
                <option value="high">高</option>
              </select>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">标签</label>
            <input 
              v-model="tagsInput" 
              type="text" 
              placeholder="用逗号分隔多个标签..."
              class="form-input"
            />
          </div>
          
          <div class="form-actions">
            <button type="button" @click="closeModal" class="cancel-btn">
              取消
            </button>
            <button type="submit" class="save-btn">
              {{ editingItem ? '保存' : '添加' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  Heart,
  Plus,
  Filter,
  Target,
  CheckCircle,
  DollarSign,
  TrendingUp,
  X,
  Edit,
  Trash2,
  Gift,
  Search
} from 'lucide-vue-next'
import type { WishlistItem, WishlistProgress, WishlistStats, WishlistFilter } from '@/types/wishlist'

interface Props {
  currentSavings: number
}

const props = defineProps<Props>()

// 响应式数据
const wishlist = ref<WishlistItem[]>([])
const showAddModal = ref(false)
const showFilters = ref(false)
const editingItem = ref<WishlistItem | null>(null)
const filters = ref<WishlistFilter>({})
const tagsInput = ref('')

// 表单数据
const formData = ref({
  name: '',
  price: 0,
  description: '',
  category: '',
  priority: 'medium' as 'low' | 'medium' | 'high'
})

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
  const affordableItems = wishlistProgress.value.filter(item => item.canAfford).length
  const totalValue = wishlist.value.reduce((sum, item) => sum + item.price, 0)
  const totalSavingsNeeded = wishlist.value.reduce((sum, item) => {
    return sum + Math.max(0, item.price - props.currentSavings)
  }, 0)
  const averageProgress = wishlistProgress.value.reduce((sum, item) => {
    return sum + Math.min(item.progressPercentage, 100)
  }, 0) / totalItems
  
  return {
    totalItems,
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

const hasActiveFilters = computed(() => {
  return !!(filters.value.category || 
           filters.value.priority || 
           filters.value.canAfford !== undefined || 
           filters.value.searchText)
})

const filteredWishlist = computed(() => {
  let filtered = wishlistProgress.value
  
  // 分类筛选
  if (filters.value.category) {
    filtered = filtered.filter(item => item.item.category === filters.value.category)
  }
  
  // 优先级筛选
  if (filters.value.priority) {
    filtered = filtered.filter(item => item.item.priority === filters.value.priority)
  }
  
  // 状态筛选
  if (filters.value.canAfford !== undefined) {
    filtered = filtered.filter(item => item.canAfford === filters.value.canAfford)
  }
  
  // 搜索筛选
  if (filters.value.searchText) {
    const searchText = filters.value.searchText.toLowerCase()
    filtered = filtered.filter(item => 
      item.item.name.toLowerCase().includes(searchText) ||
      item.item.description?.toLowerCase().includes(searchText) ||
      item.item.category?.toLowerCase().includes(searchText) ||
      item.item.tags?.some(tag => tag.toLowerCase().includes(searchText))
    )
  }
  
  // 按优先级和进度排序
  return filtered.sort((a, b) => {
    // 首先按优先级排序
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    const priorityDiff = priorityOrder[b.item.priority] - priorityOrder[a.item.priority]
    if (priorityDiff !== 0) return priorityDiff
    
    // 然后按进度排序（可实现的在前）
    if (a.canAfford !== b.canAfford) {
      return b.canAfford ? 1 : -1
    }
    
    // 最后按进度百分比排序
    return b.progressPercentage - a.progressPercentage
  })
})

// 方法
const getPriorityText = (priority: string) => {
  const map = { high: '高', medium: '中', low: '低' }
  return map[priority as keyof typeof map] || '中'
}

const clearFilters = () => {
  filters.value = {}
}

const editWishlistItem = (item: WishlistItem) => {
  editingItem.value = item
  formData.value = {
    name: item.name,
    price: item.price,
    description: item.description || '',
    category: item.category || '',
    priority: item.priority
  }
  tagsInput.value = item.tags?.join(', ') || ''
}

const deleteWishlistItem = (id: string) => {
  if (confirm('确定要删除这个愿望吗？')) {
    wishlist.value = wishlist.value.filter(item => item.id !== id)
    saveToLocalStorage()
  }
}

const closeModal = () => {
  showAddModal.value = false
  editingItem.value = null
  resetForm()
}

const resetForm = () => {
  formData.value = {
    name: '',
    price: 0,
    description: '',
    category: '',
    priority: 'medium'
  }
  tagsInput.value = ''
}

const saveWishlistItem = () => {
  const tags = tagsInput.value
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
  
  const now = new Date().toISOString()
  
  if (editingItem.value) {
    // 编辑现有项目
    const index = wishlist.value.findIndex(item => item.id === editingItem.value!.id)
    if (index !== -1) {
      wishlist.value[index] = {
        ...editingItem.value,
        name: formData.value.name,
        price: formData.value.price,
        description: formData.value.description,
        category: formData.value.category,
        priority: formData.value.priority,
        tags: tags.length > 0 ? tags : undefined,
        updatedAt: now
      }
    }
  } else {
    // 添加新项目
    const newItem: WishlistItem = {
      id: Date.now().toString(),
      name: formData.value.name,
      price: formData.value.price,
      description: formData.value.description,
      category: formData.value.category,
      priority: formData.value.priority,
      tags: tags.length > 0 ? tags : undefined,
      createdAt: now,
      updatedAt: now
    }
    wishlist.value.push(newItem)
  }
  
  saveToLocalStorage()
  closeModal()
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

.header {
  @apply flex justify-between items-center;
}

.title {
  @apply flex items-center text-xl font-bold text-white;
}

.header-actions {
  @apply flex items-center space-x-3;
}

.add-btn {
  @apply flex items-center;
  @apply bg-gradient-to-r from-pink-500 to-rose-500;
  @apply text-white font-medium;
  @apply px-4 py-2 rounded-xl;
  @apply border border-pink-400/30;
  @apply shadow-lg;
  transition: all 0.3s ease;
}

.add-btn:hover {
  @apply shadow-xl;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 10px 30px rgba(236, 72, 153, 0.4);
}

.filter-btn {
  @apply p-2 rounded-lg;
  @apply bg-white/10 border border-white/20;
  @apply text-white;
  transition: all 0.3s ease;
}

.filter-btn:hover,
.filter-btn.active {
  @apply bg-white/20 border-white/30;
}

.stats-section {
  @apply bg-white/5 backdrop-blur-md rounded-2xl p-6;
  @apply border border-white/10;
}

.stats-grid {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-4;
}

.stat-card {
  @apply flex items-center space-x-3;
  @apply bg-white/10 rounded-xl p-4;
  @apply border border-white/10;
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
  @apply text-sm text-gray-300;
}

.filters-section {
  @apply bg-white/5 backdrop-blur-md rounded-2xl p-6;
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
  @apply block text-sm font-medium text-gray-300;
}

.filter-select,
.filter-input {
  @apply w-full px-3 py-2 rounded-lg;
  @apply bg-white/10 border border-white/20;
  @apply text-white placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-pink-500/50;
}

.filter-actions {
  @apply flex justify-end;
}

.clear-filters-btn {
  @apply flex items-center;
  @apply text-gray-400 hover:text-white;
  @apply text-sm;
  transition: all 0.3s ease;
}

.wishlist-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.wishlist-card {
  @apply bg-white/10 backdrop-blur-md rounded-2xl;
  @apply border border-white/20;
  @apply overflow-hidden;
  @apply shadow-lg;
  transition: all 0.3s ease;
}

.wishlist-card:hover {
  @apply bg-white/15 border-white/30;
  @apply shadow-xl;
  transform: translateY(-4px) scale(1.02);
}

.wishlist-card.affordable {
  @apply border-green-400/30;
}

.wishlist-card.affordable:hover {
  @apply border-green-400/50;
  box-shadow: 0 10px 30px rgba(34, 197, 94, 0.2);
}

.wishlist-card.high-priority {
  @apply border-red-400/30;
}

.wishlist-card.medium-priority {
  @apply border-yellow-400/30;
}

.wishlist-card.low-priority {
  @apply border-blue-400/30;
}

.card-header {
  @apply flex justify-between items-center p-4 pb-2;
}

.priority-badge {
  @apply px-2 py-1 rounded-full text-xs font-medium;
}

.priority-high {
  @apply bg-red-500/20 text-red-300 border border-red-500/30;
}

.priority-medium {
  @apply bg-yellow-500/20 text-yellow-300 border border-yellow-500/30;
}

.priority-low {
  @apply bg-blue-500/20 text-blue-300 border border-blue-500/30;
}

.card-actions {
  @apply flex items-center space-x-2;
}

.action-btn {
  @apply p-1.5 rounded-lg;
  @apply text-gray-400 hover:text-white;
  @apply bg-white/10 hover:bg-white/20;
  @apply border border-white/10 hover:border-white/20;
  transition: all 0.3s ease;
}

.action-btn.edit:hover {
  @apply text-blue-300 border-blue-400/30;
}

.action-btn.delete:hover {
  @apply text-red-300 border-red-400/30;
}

.card-content {
  @apply p-4 pt-2 space-y-4;
}

.item-image {
  @apply w-full h-32 rounded-lg overflow-hidden;
}

.item-image img {
  @apply w-full h-full object-cover;
}

.item-icon {
  @apply flex justify-center items-center h-32;
  @apply bg-white/5 rounded-lg;
}

.item-name {
  @apply text-lg font-bold text-white;
}

.item-description {
  @apply text-sm text-gray-300 line-clamp-2;
}

.item-price {
  @apply flex justify-between items-center;
}

.price-label {
  @apply text-sm text-gray-400;
}

.price-value {
  @apply text-lg font-bold text-yellow-400;
}

.progress-section {
  @apply space-y-2;
}

.progress-info {
  @apply flex justify-between items-center text-sm;
}

.progress-text {
  @apply text-gray-300;
}

.remaining-text {
  @apply text-orange-400;
}

.achieved-text {
  @apply flex items-center text-green-400;
}

.progress-bar {
  @apply w-full h-2 bg-white/10 rounded-full overflow-hidden;
}

.progress-fill {
  @apply h-full bg-gradient-to-r from-blue-500 to-cyan-500;
  @apply transition-all duration-500 ease-out;
}

.progress-fill.completed {
  @apply bg-gradient-to-r from-green-500 to-emerald-500;
}

.item-tags {
  @apply flex flex-wrap gap-2;
}

.tag {
  @apply px-2 py-1 rounded-full;
  @apply bg-white/10 text-gray-300;
  @apply text-xs;
}

.empty-state,
.no-results {
  @apply flex flex-col items-center justify-center;
  @apply text-center space-y-4 py-12;
}

.empty-icon,
.no-results-icon {
  @apply opacity-50;
}

.empty-title,
.no-results-title {
  @apply text-xl font-bold text-white;
}

.empty-description,
.no-results-description {
  @apply text-gray-400 max-w-md;
}

.add-first-btn {
  @apply flex items-center;
  @apply bg-gradient-to-r from-pink-500 to-rose-500;
  @apply text-white font-medium;
  @apply px-6 py-3 rounded-xl;
  @apply shadow-lg;
  transition: all 0.3s ease;
}

.add-first-btn:hover {
  @apply shadow-xl;
  transform: translateY(-2px) scale(1.05);
}

.modal-overlay {
  @apply fixed inset-0 bg-black/50 backdrop-blur-sm;
  @apply flex items-center justify-center p-4;
  @apply z-50;
}

.modal-content {
  @apply bg-gray-900 rounded-2xl;
  @apply border border-white/20;
  @apply shadow-2xl;
  @apply w-full max-w-md;
  @apply max-h-[90vh] overflow-y-auto;
}

.modal-header {
  @apply flex justify-between items-center;
  @apply p-6 pb-4;
  @apply border-b border-white/10;
}

.modal-title {
  @apply text-xl font-bold text-white;
}

.modal-close {
  @apply p-1 rounded-lg;
  @apply text-gray-400 hover:text-white;
  @apply bg-white/10 hover:bg-white/20;
  transition: all 0.3s ease;
}

.modal-form {
  @apply p-6 space-y-4;
}

.form-group {
  @apply space-y-2;
}

.form-row {
  @apply grid grid-cols-2 gap-4;
}

.form-label {
  @apply block text-sm font-medium text-gray-300;
}

.form-input,
.form-textarea,
.form-select {
  @apply w-full px-3 py-2 rounded-lg;
  @apply bg-white/10 border border-white/20;
  @apply text-white placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-pink-500/50;
}

.form-textarea {
  @apply resize-none;
}

.form-actions {
  @apply flex justify-end space-x-3 pt-4;
}

.cancel-btn {
  @apply px-4 py-2 rounded-lg;
  @apply text-gray-400 hover:text-white;
  @apply bg-white/10 hover:bg-white/20;
  @apply border border-white/20;
  transition: all 0.3s ease;
}

.save-btn {
  @apply px-4 py-2 rounded-lg;
  @apply bg-gradient-to-r from-pink-500 to-rose-500;
  @apply text-white font-medium;
  @apply shadow-lg;
  transition: all 0.3s ease;
}

.save-btn:hover {
  @apply shadow-xl;
  transform: translateY(-1px);
}
</style>