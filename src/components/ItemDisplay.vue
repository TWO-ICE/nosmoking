<template>
  <div class="item-display">
    <div class="header">
      <h3 class="title">
        <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        您可以购买的物品
      </h3>
      <button 
        class="refresh-btn"
        @click="refreshItems"
        :disabled="isRefreshing"
      >
        <svg 
          class="w-5 h-5 mr-2 transition-transform duration-300"
          :class="{ 'animate-spin': isRefreshing }"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        {{ isRefreshing ? '刷新中...' : '换一批' }}
      </button>
    </div>

    <div class="items-grid" ref="itemsGridRef">
      <div 
        v-for="(item, index) in displayItems" 
        :key="`${item.item.id}-${refreshKey}`"
        class="item-card"
        :class="{ 'affordable': item.quantity > 0 }"
        @click="selectItem(item)"
      >
        <div class="item-header">
          <div class="item-category">
            {{ getCategoryIcon(item.item.category) }}
            <span class="category-text">{{ item.item.category }}</span>
          </div>
          <div class="item-quantity" v-if="item.quantity > 0">
            <span class="quantity-badge">{{ item.quantity }}个</span>
          </div>
        </div>
        
        <div class="item-content">
          <h4 class="item-name">{{ item.item.name }}</h4>
          <div class="item-price">
            <span class="price-label">单价</span>
            <span class="price-value">¥{{ item.item.price.toFixed(2) }}</span>
          </div>
          
          <div class="item-stats" v-if="item.quantity > 0">
            <div class="stat">
              <span class="stat-label">总价值</span>
              <span class="stat-value">¥{{ (item.item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          
          <div class="item-status">
            <div v-if="item.quantity > 0" class="status-affordable">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              可购买
            </div>
            <div v-else class="status-unaffordable">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              暂不可购买
            </div>
          </div>
        </div>
        
        <div class="item-overlay" v-if="item.quantity > 0">
          <div class="overlay-content">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>点击查看详情</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 统计信息 -->
    <div class="summary" v-if="summary">
      <div class="summary-card">
        <div class="summary-item">
          <span class="summary-label">可购买物品</span>
          <span class="summary-value">{{ summary.affordableCount }}/{{ summary.totalCount }}</span>
        </div>
        <div class="summary-item">
          <span class="summary-label">总价值</span>
          <span class="summary-value">¥{{ summary.totalValue.toFixed(2) }}</span>
        </div>
      </div>
    </div>

    <!-- 物品详情弹窗 -->
    <div class="modal-overlay" v-if="selectedItem" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3 class="modal-title">{{ selectedItem.item.name }}</h3>
          <button class="modal-close" @click="closeModal">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="modal-body">
          <div class="modal-info">
            <div class="info-row">
              <span class="info-label">分类</span>
              <span class="info-value">{{ selectedItem.item.category }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">单价</span>
              <span class="info-value">¥{{ selectedItem.item.price.toFixed(2) }}</span>
            </div>
            <div class="info-row" v-if="selectedItem.quantity > 0">
              <span class="info-label">可购买数量</span>
              <span class="info-value">{{ selectedItem.quantity }}个</span>
            </div>
            <div class="info-row" v-if="selectedItem.quantity > 0">
              <span class="info-label">总价值</span>
              <span class="info-value">¥{{ (selectedItem.item.price * selectedItem.quantity).toFixed(2) }}</span>
            </div>
          </div>
          
          <div class="modal-actions" v-if="selectedItem.quantity > 0">
            <button class="action-btn primary">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              设为目标
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { gsap } from 'gsap';
import type { PurchasableItem, CommonItem } from '../types';
import { getRandomItems, getCategoryIcon } from '../data/commonItems';

interface Props {
  purchasableItems: PurchasableItem[];
  animationEnabled?: boolean;
  maxItems?: number;
}

const props = withDefaults(defineProps<Props>(), {
  animationEnabled: true,
  maxItems: 4
});

const emit = defineEmits<{
  setGoal: [item: CommonItem];
  refresh: [];
}>();

// 响应式数据
const displayItems = ref<PurchasableItem[]>([]);
const isRefreshing = ref(false);
const refreshKey = ref(0);
const selectedItem = ref<PurchasableItem | null>(null);
const itemsGridRef = ref<HTMLElement>();

// 计算属性
const summary = computed(() => {
  if (displayItems.value.length === 0) return null;
  
  const affordableCount = displayItems.value.filter(item => item.quantity > 0).length;
  const totalValue = displayItems.value
    .filter(item => item.quantity > 0)
    .reduce((sum, item) => sum + (item.item.price * item.quantity), 0);
  
  return {
    affordableCount,
    totalCount: displayItems.value.length,
    totalValue
  };
});

// 刷新物品列表
const refreshItems = async () => {
  if (isRefreshing.value) return;
  
  isRefreshing.value = true;
  
  // 动画退出当前物品
  if (props.animationEnabled && itemsGridRef.value) {
    await gsap.to('.item-card', {
      opacity: 0,
      y: -20,
      scale: 0.9,
      duration: 0.3,
      stagger: 0.05,
      ease: "power2.in"
    });
  }
  
  // 模拟加载延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // 更新物品列表
  updateDisplayItems();
  refreshKey.value++;
  
  // 动画进入新物品
  if (props.animationEnabled) {
    gsap.fromTo('.item-card',
      {
        opacity: 0,
        y: 30,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)"
      }
    );
  }
  
  isRefreshing.value = false;
  emit('refresh');
};

// 更新显示的物品列表
const updateDisplayItems = () => {
  // 确保显示指定数量的物品
  const itemsToShow = Math.min(props.maxItems, props.purchasableItems.length);
  
  if (props.purchasableItems.length >= itemsToShow) {
    // 如果有足够的物品，随机选择
    const shuffled = [...props.purchasableItems].sort(() => Math.random() - 0.5);
    displayItems.value = shuffled.slice(0, itemsToShow);
  } else {
    // 如果物品不够，获取更多随机物品
    const randomItems = getRandomItems(props.maxItems);
    const purchasableMap = new Map(props.purchasableItems.map(item => [item.item.id, item]));
    
    displayItems.value = randomItems.map(item => {
      const purchasable = purchasableMap.get(item.id);
      return purchasable || { item, quantity: 0, totalValue: 0 };
    });
  }
};

// 选择物品
const selectItem = (item: PurchasableItem) => {
  selectedItem.value = item;
  
  if (props.animationEnabled) {
    gsap.fromTo('.modal-content',
      {
        opacity: 0,
        scale: 0.8,
        y: 50
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        ease: "back.out(1.7)"
      }
    );
  }
};

// 关闭弹窗
const closeModal = () => {
  if (props.animationEnabled) {
    gsap.to('.modal-content', {
      opacity: 0,
      scale: 0.8,
      y: 50,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        selectedItem.value = null;
      }
    });
  } else {
    selectedItem.value = null;
  }
};



// 监听购买物品变化
watch(() => props.purchasableItems, () => {
  updateDisplayItems();
}, { deep: true, immediate: true });

// 组件挂载时的动画
onMounted(() => {
  updateDisplayItems();
  
  if (props.animationEnabled) {
    gsap.fromTo('.item-card',
      {
        opacity: 0,
        y: 30,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        delay: 0.2
      }
    );
  }
});


</script>

<style scoped>
.item-display {
  @apply w-full;
}

.header {
  @apply flex justify-between items-center mb-6;
}

.title {
  @apply flex items-center text-xl font-bold text-white;
}

.refresh-btn {
  @apply flex items-center;
  @apply bg-gradient-to-r from-blue-500 to-cyan-500;
  @apply text-white font-medium;
  @apply px-4 py-2 rounded-xl;
  @apply border border-blue-400/30;
  @apply shadow-lg;
  @apply disabled:opacity-50 disabled:cursor-not-allowed;
  transition: all 0.3s ease;
}

.refresh-btn:hover:not(:disabled) {
  @apply shadow-xl;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.4);
}

.items-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6;
}

.item-card {
  @apply relative;
  @apply bg-white/10 backdrop-blur-md rounded-2xl;
  @apply border border-white/20;
  @apply p-4;
  @apply shadow-lg;
  @apply cursor-pointer;
  @apply overflow-hidden;
  transition: all 0.3s ease;
}

.item-card:hover {
  @apply bg-white/15 border-white/30;
  @apply shadow-xl;
  transform: translateY(-4px) scale(1.02);
}

.item-card.affordable {
  @apply border-green-400/30;
}

.item-card.affordable:hover {
  @apply border-green-400/50;
  box-shadow: 0 10px 30px rgba(34, 197, 94, 0.2);
}

.item-header {
  @apply flex justify-between items-start mb-3;
}

.item-category {
  @apply flex items-center text-sm text-gray-400;
}

.category-text {
  @apply ml-1;
}

.item-quantity {
  @apply flex items-center;
}

.quantity-badge {
  @apply bg-green-500/20 text-green-400;
  @apply px-2 py-1 rounded-lg;
  @apply text-xs font-medium;
  @apply border border-green-400/30;
}

.item-content {
  @apply space-y-3;
}

.item-name {
  @apply text-lg font-semibold text-white;
  @apply line-clamp-2;
}

.item-price {
  @apply flex justify-between items-center;
}

.price-label {
  @apply text-sm text-gray-400;
}

.price-value {
  @apply text-lg font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-yellow-400 to-orange-500;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.item-stats {
  @apply space-y-2;
}

.stat {
  @apply flex justify-between items-center;
}

.stat-label {
  @apply text-sm text-gray-400;
}

.stat-value {
  @apply text-sm font-semibold text-cyan-400;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.item-status {
  @apply mt-3;
}

.status-affordable {
  @apply flex items-center text-green-400 text-sm font-medium;
}

.status-unaffordable {
  @apply flex items-center text-gray-500 text-sm;
}

.item-overlay {
  @apply absolute inset-0;
  @apply bg-gradient-to-br from-green-500/20 to-emerald-600/20;
  @apply backdrop-blur-sm;
  @apply flex items-center justify-center;
  @apply opacity-0;
  @apply transition-opacity duration-300;
}

.item-card:hover .item-overlay {
  @apply opacity-100;
}

.overlay-content {
  @apply flex flex-col items-center text-white;
}

.overlay-content svg {
  @apply mb-2;
}

.summary {
  @apply mb-6;
}

.summary-card {
  @apply flex justify-center space-x-8;
  @apply bg-white/5 backdrop-blur-sm rounded-2xl;
  @apply border border-white/10;
  @apply p-4;
}

.summary-item {
  @apply flex flex-col items-center;
}

.summary-label {
  @apply text-sm text-gray-400 mb-1;
}

.summary-value {
  @apply text-lg font-bold text-white;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

/* 弹窗样式 - 深蓝色主题 */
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

.modal-body {
  @apply p-6;
}

.modal-info {
  @apply space-y-3 mb-6;
}

.info-row {
  @apply flex justify-between items-center;
  @apply py-2 border-b border-white/10;
}

.info-label {
  @apply text-gray-400;
}

.info-value {
  @apply text-white font-medium;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
}

.modal-actions {
  @apply flex justify-center;
}

.action-btn {
  @apply flex items-center;
  @apply px-6 py-3 rounded-xl;
  @apply font-semibold;
  @apply shadow-lg;
  transition: all 0.3s ease;
}

.action-btn.primary {
  @apply bg-gradient-to-r from-purple-500 to-pink-500;
  @apply text-white;
  @apply border border-purple-400/30;
}

.action-btn.primary:hover {
  @apply shadow-xl;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 10px 30px rgba(168, 85, 247, 0.4);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .items-grid {
    @apply grid-cols-1;
  }
  
  .summary-card {
    @apply space-x-4;
  }
  
  .modal-content {
    @apply mx-4;
  }
}

@media (max-width: 1024px) {
  .items-grid {
    @apply grid-cols-2;
  }
}
</style>