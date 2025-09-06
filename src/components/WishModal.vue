<template>
  <div class="modal-overlay" v-if="show" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3 class="modal-title">
          {{ editingWish ? '编辑愿望' : '添加愿望' }}
        </h3>
        <button class="modal-close" @click="closeModal">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div class="modal-body">
        <form @submit.prevent="saveWish" class="space-y-4">
          <div class="form-group">
            <label class="form-label">愿望名称 *</label>
            <input 
              v-model="wishForm.name" 
              type="text" 
              class="form-input" 
              placeholder="输入您的愿望..."
              required
            >
          </div>
          
          <div class="form-group">
            <label class="form-label">价格 *</label>
            <input 
              v-model.number="wishForm.price" 
              type="number" 
              class="form-input" 
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            >
          </div>
          
          <div class="form-group">
            <label class="form-label">描述</label>
            <textarea 
              v-model="wishForm.description" 
              class="form-textarea" 
              placeholder="描述一下这个愿望..."
              rows="3"
            ></textarea>
          </div>
          
          <div class="form-group">
            <label class="form-label">分类</label>
            <input 
              v-model="wishForm.category" 
              type="text" 
              class="form-input" 
              placeholder="如：电子产品、服装、旅行等"
            >
          </div>
          
          <div class="form-group">
            <label class="form-label">优先级</label>
            <select v-model="wishForm.priority" class="form-select">
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">标签</label>
            <input 
              v-model="wishTagsInput" 
              type="text" 
              class="form-input" 
              placeholder="用逗号分隔多个标签"
            >
          </div>
          
          <div class="form-actions">
            <button type="button" @click="closeModal" class="btn-secondary">
              取消
            </button>
            <button type="submit" class="btn-primary">
              {{ editingWish ? '更新' : '添加' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { WishlistItem } from '@/types/wishlist'

interface Props {
  show: boolean
  editingWish?: WishlistItem | null
}

interface Emits {
  close: []
  save: [wish: Omit<WishlistItem, 'id' | 'createdAt' | 'updatedAt'>]
  update: [id: string, wish: Omit<WishlistItem, 'id' | 'createdAt' | 'updatedAt'>]
}

const props = withDefaults(defineProps<Props>(), {
  editingWish: null
})

const emit = defineEmits<Emits>()

// 表单数据
const wishForm = ref({
  name: '',
  description: '',
  price: 0,
  category: '',
  priority: 'medium' as 'low' | 'medium' | 'high',
  tags: [] as string[]
})

const wishTagsInput = ref('')

// 重置表单
const resetForm = () => {
  wishForm.value = {
    name: '',
    description: '',
    price: 0,
    category: '',
    priority: 'medium',
    tags: []
  }
  wishTagsInput.value = ''
}

// 关闭弹窗
const closeModal = () => {
  emit('close')
  resetForm()
}

// 保存愿望
const saveWish = () => {
  if (!wishForm.value.name.trim()) {
    alert('请输入愿望名称')
    return
  }
  
  if (wishForm.value.price <= 0) {
    alert('请输入有效的价格')
    return
  }
  
  // 处理标签
  const tags = wishTagsInput.value
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
  
  const wishData = {
    name: wishForm.value.name,
    description: wishForm.value.description,
    price: wishForm.value.price,
    category: wishForm.value.category,
    priority: wishForm.value.priority,
    tags
  }
  
  if (props.editingWish) {
    emit('update', props.editingWish.id, wishData)
  } else {
    emit('save', wishData)
  }
  
  closeModal()
}

// 监听编辑项变化，填充表单
watch(() => props.editingWish, (wish) => {
  if (wish) {
    wishForm.value = {
      name: wish.name,
      description: wish.description || '',
      price: wish.price,
      category: wish.category || '',
      priority: wish.priority,
      tags: [...(wish.tags || [])]
    }
    wishTagsInput.value = (wish.tags || []).join(', ')
  } else {
    resetForm()
  }
}, { immediate: true })
</script>

<style scoped>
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

.form-group {
  @apply space-y-2;
}

.form-label {
  @apply block text-sm font-medium text-gray-300;
}

.form-input {
  @apply w-full px-4 py-3 rounded-xl;
  @apply bg-white/10 border border-white/20;
  @apply text-white placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent;
  @apply transition-all duration-200;
}

.form-textarea {
  @apply w-full px-4 py-3 rounded-xl;
  @apply bg-white/10 border border-white/20;
  @apply text-white placeholder-gray-400;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent;
  @apply transition-all duration-200;
  @apply resize-none;
}

.form-select {
  @apply w-full px-4 py-3 rounded-xl;
  @apply bg-white/10 border border-white/20;
  @apply text-white;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent;
  @apply transition-all duration-200;
}

.form-select option {
  @apply bg-gray-800 text-white;
}

.form-actions {
  @apply flex justify-end space-x-3 pt-4;
}

.btn-secondary {
  @apply px-6 py-3 rounded-xl;
  @apply bg-white/10 hover:bg-white/20;
  @apply text-white font-medium;
  @apply border border-white/20;
  @apply transition-all duration-200;
}

.btn-primary {
  @apply px-6 py-3 rounded-xl;
  @apply bg-gradient-to-r from-purple-500 to-pink-500;
  @apply text-white font-medium;
  @apply border border-purple-400/30;
  @apply shadow-lg hover:shadow-xl;
  @apply transition-all duration-200;
  @apply hover:scale-105;
}

.btn-primary:hover {
  box-shadow: 0 10px 30px rgba(168, 85, 247, 0.4);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .modal-content {
    @apply mx-4;
  }
  
  .form-actions {
    @apply flex-col space-x-0 space-y-3;
  }
}
</style>