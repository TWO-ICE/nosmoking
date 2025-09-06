<template>
  <div class="settings-page">
    <!-- 背景装饰 -->
    <div class="background-decoration">
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
    </div>

    <!-- 主要内容 -->
    <div class="main-content">
      <!-- 头部 -->
      <header class="page-header">
        <div class="header-content">
          <button 
            class="back-btn"
            @click="$router.push('/')"
            title="返回首页"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <h1 class="page-title">
            <svg class="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            设置
          </h1>
        </div>
      </header>

      <!-- 标签页导航 -->
      <nav class="tab-navigation">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          class="tab-btn"
          :class="{ 'active': activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <component :is="tab.icon" class="w-5 h-5" />
          <span>{{ tab.label }}</span>
        </button>
      </nav>

      <!-- 标签页内容 -->
      <div class="tab-content">
        <!-- 基础设置 -->
        <div v-if="activeTab === 'basic'" class="tab-panel">
          <div class="settings-section">
            <h2 class="section-title">基础信息</h2>
            
            <div class="form-group">
              <label class="form-label">戒烟开始时间</label>
              <input 
                type="datetime-local" 
                v-model="startTimeInput"
                class="form-input"
                @change="updateStartTime"
              />
              <p class="form-help">设置您开始戒烟的准确时间</p>
            </div>
            
            <div class="form-group">
              <label class="form-label">香烟价格 (¥/包)</label>
              <input 
                type="number" 
                v-model.number="localUserData.settings.pricePerPack"
                class="form-input"
                min="1"
                max="1000"
                step="0.1"
                @input="saveSettings"
              />
              <p class="form-help">您通常购买的香烟价格</p>
            </div>
            
            <div class="form-group">
              <label class="form-label">每包香烟数量</label>
              <input 
                type="number" 
                v-model.number="localUserData.settings.cigarettesPerPack"
                class="form-input"
                min="1"
                max="50"
                @input="saveSettings"
              />
              <p class="form-help">一包香烟的数量（通常为20支）</p>
            </div>
            
            <div class="form-group">
              <label class="form-label">每日吸烟量 (支)</label>
              <input 
                type="number" 
                v-model.number="localUserData.settings.cigarettesPerDay"
                class="form-input"
                min="1"
                max="100"
                @input="saveSettings"
              />
              <p class="form-help">戒烟前每天大约吸烟的数量</p>
            </div>
          </div>
        </div>



        <!-- 愿望清单管理 -->
        <div v-if="activeTab === 'wishlist'" class="tab-panel">
          <div class="settings-section">
            <div class="section-header">
              <h2 class="section-title">愿望清单管理</h2>
              <button @click="showAddWishModal = true" class="add-wish-btn">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                添加愿望
              </button>
            </div>
            
            <!-- 愿望清单统计 -->
            <div v-if="wishlistStats" class="wishlist-stats">
              <div class="stat-card">
                <div class="stat-icon">
                  <svg class="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ wishlistStats.totalItems }}</div>
                  <div class="stat-label">总愿望</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ wishlistStats.affordableItems }}</div>
                  <div class="stat-label">可实现</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <svg class="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <div class="stat-info">
                  <div class="stat-value">¥{{ wishlistStats.totalValue.toFixed(2) }}</div>
                  <div class="stat-label">总价值</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ wishlistStats.averageProgress.toFixed(1) }}%</div>
                  <div class="stat-label">平均进度</div>
                </div>
              </div>
            </div>

            <!-- 愿望清单列表 -->
            <div class="wishlist-items">
              <div v-if="localWishlist.length === 0" class="empty-wishlist">
                <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
                <h4 class="empty-title">还没有愿望</h4>
                <p class="empty-description">添加你想要实现的愿望，让戒烟更有动力！</p>
              </div>
              
              <div v-else class="wish-list">
                <div
                  v-for="wish in localWishlist"
                  :key="wish.id"
                  class="wish-item"
                >
                  <div class="wish-content">
                    <div class="wish-header">
                      <h4 class="wish-name">{{ wish.name }}</h4>
                      <div class="wish-actions">
                        <button @click="editWish(wish)" class="edit-btn">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button @click="deleteWish(wish.id)" class="delete-btn">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    <p v-if="wish.description" class="wish-description">{{ wish.description }}</p>
                    
                    <div class="wish-details">
                      <div class="wish-price">¥{{ wish.price.toFixed(2) }}</div>
                      <div class="wish-category" v-if="wish.category">{{ wish.category }}</div>
                      <div class="wish-priority" :class="`priority-${wish.priority}`">
                        {{ getPriorityText(wish.priority) }}
                      </div>
                    </div>
                    
                    <div class="wish-progress">
                      <div class="progress-bar">
                        <div 
                          class="progress-fill" 
                          :style="{ width: Math.min((moneyStats?.savedMoney || 0) / wish.price * 100, 100) + '%' }"
                        ></div>
                      </div>
                      <div class="progress-text">
                        {{ Math.min(((moneyStats?.savedMoney || 0) / wish.price) * 100, 100).toFixed(1) }}%
                        <span v-if="(moneyStats?.savedMoney || 0) >= wish.price" class="achievable">可实现！</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 数据管理 -->
        <div v-if="activeTab === 'data'" class="tab-panel">
          <div class="settings-section">
            <h2 class="section-title">数据管理</h2>
            
            <!-- 数据概览 -->
            <div class="data-overview">
              <h3 class="subsection-title">数据概览</h3>
              <div class="overview-grid">
                <div class="overview-card">
                  <div class="overview-icon">
                    <Calendar class="w-8 h-8 text-blue-400" />
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">{{ timeStats.days.toFixed(0) }}</div>
                    <div class="overview-label">戒烟天数</div>
                    <div class="overview-detail">{{ timeStats.hours.toFixed(0) }} 小时 {{ timeStats.minutes.toFixed(0) }} 分钟</div>
                  </div>
                </div>
                
                <div class="overview-card">
                  <div class="overview-icon">
                    <DollarSign class="w-8 h-8 text-green-400" />
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">¥{{ moneyStats.savedMoney.toFixed(2) }}</div>
                    <div class="overview-label">节省金额</div>
                    <div class="overview-detail">约 {{ (moneyStats.savedMoney / localUserData.settings.pricePerPack).toFixed(1) }} 包香烟</div>
                  </div>
                </div>
                
                <div class="overview-card">
                  <div class="overview-icon">
                    <TrendingUp class="w-8 h-8 text-purple-400" />
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">{{ moneyStats.cigarettesNotSmoked.toFixed(0) }}</div>
                    <div class="overview-label">未吸香烟</div>
                    <div class="overview-detail">每日节省 {{ localUserData.settings.cigarettesPerDay }} 支</div>
                  </div>
                </div>
                
                <div class="overview-card">
                  <div class="overview-icon">
                    <Target class="w-8 h-8 text-pink-400" />
                  </div>
                  <div class="overview-content">
                    <div class="overview-value">{{ localWishlist.length }}</div>
                    <div class="overview-label">心愿数量</div>
                    <div class="overview-detail">{{ wishlistStats?.affordableItems || 0 }} 个可实现</div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 健康改善统计 -->
            <div class="health-stats">
              <h3 class="subsection-title">健康改善</h3>
              <div class="health-grid">
                <div class="health-item">
                  <div class="health-icon">
                    <svg class="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div class="health-content">
                    <div class="health-title">心率恢复</div>
                    <div class="health-desc">{{ timeStats.hours >= 20 ? '已恢复正常' : '正在恢复中' }}</div>
                    <div class="health-time">20分钟后开始改善</div>
                  </div>
                </div>
                
                <div class="health-item">
                  <div class="health-icon">
                    <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div class="health-content">
                    <div class="health-title">血氧水平</div>
                    <div class="health-desc">{{ timeStats.hours >= 12 ? '已恢复正常' : '正在改善' }}</div>
                    <div class="health-time">12小时后显著改善</div>
                  </div>
                </div>
                
                <div class="health-item">
                  <div class="health-icon">
                    <svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div class="health-content">
                    <div class="health-title">味觉嗅觉</div>
                    <div class="health-desc">{{ timeStats.days >= 2 ? '明显改善' : '开始恢复' }}</div>
                    <div class="health-time">48小时后开始恢复</div>
                  </div>
                </div>
                
                <div class="health-item">
                  <div class="health-icon">
                    <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <div class="health-content">
                    <div class="health-title">肺功能</div>
                    <div class="health-desc">{{ timeStats.days >= 30 ? '显著改善' : '逐步恢复' }}</div>
                    <div class="health-time">1个月后显著改善</div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 数据操作 -->
            <div class="data-actions">
              <h3 class="subsection-title">数据操作</h3>
              <div class="actions-grid">
                <div class="action-card">
                  <div class="action-info">
                    <h4 class="action-title">导出数据</h4>
                    <p class="action-description">将您的戒烟数据和心愿清单导出为JSON文件，便于备份和迁移</p>
                  </div>
                  <button class="action-btn primary" @click="exportData">
                    <Save class="w-5 h-5" />
                    导出
                  </button>
                </div>
                
                <div class="action-card">
                  <div class="action-info">
                    <h4 class="action-title">导入数据</h4>
                    <p class="action-description">从之前导出的JSON文件恢复您的戒烟数据</p>
                  </div>
                  <label class="action-btn secondary">
                    <TrendingDown class="w-5 h-5" />
                    导入
                    <input type="file" accept=".json" @change="importData" class="hidden" />
                  </label>
                </div>
                
                <div class="action-card">
                  <div class="action-info">
                    <h4 class="action-title">云端备份</h4>
                    <p class="action-description">将数据备份到云端存储（模拟功能）</p>
                  </div>
                  <button class="action-btn secondary" @click="backupToCloud">
                    <Save class="w-5 h-5" />
                    备份
                  </button>
                </div>
                
                <div class="action-card">
                  <div class="action-info">
                    <h4 class="action-title">云端恢复</h4>
                    <p class="action-description">从云端恢复之前备份的数据（模拟功能）</p>
                  </div>
                  <button class="action-btn secondary" @click="restoreFromCloud">
                    <TrendingDown class="w-5 h-5" />
                    恢复
                  </button>
                </div>
                
                <div class="action-card danger">
                  <div class="action-info">
                    <h4 class="action-title">重置数据</h4>
                    <p class="action-description">清除所有戒烟数据和心愿清单，重新开始戒烟之旅</p>
                  </div>
                  <button class="action-btn danger" @click="clearData">
                    <Trash2 class="w-5 h-5" />
                    重置
                  </button>
                </div>
              </div>
            </div>
            
            <!-- 详细统计 -->
            <div class="detailed-stats">
              <h3 class="subsection-title">详细统计</h3>
              <div class="stats-table">
                <div class="stat-row">
                  <span class="stat-label">戒烟开始时间</span>
                  <span class="stat-value">{{ new Date(localUserData.quitTime).toLocaleString('zh-CN') }}</span>
                </div>
                <div class="stat-row">
                  <span class="stat-label">戒烟总时长</span>
                  <span class="stat-value">{{ totalQuitDays }}天 {{ timeStats.hours.toFixed(0) }}小时 {{ timeStats.minutes.toFixed(0) }}分钟</span>
                </div>
                <div class="stat-row">
                  <span class="stat-label">节省金额</span>
                  <span class="stat-value">¥{{ totalSavedMoney.toFixed(2) }}</span>
                </div>
                <div class="stat-row">
                  <span class="stat-label">未吸香烟数量</span>
                  <span class="stat-value">{{ totalCigarettesAvoided }} 支</span>
                </div>
                <div class="stat-row">
                  <span class="stat-label">心愿清单</span>
                  <span class="stat-value">{{ localWishlist.length }} 个心愿，总价值 ¥{{ wishlistStats?.totalValue.toFixed(2) || '0.00' }}</span>
                </div>
                <div class="stat-row">
                  <span class="stat-label">可实现心愿</span>
                  <span class="stat-value">{{ wishlistStats?.affordableItems || 0 }} 个</span>
                </div>
                <div class="stat-row">
                  <span class="stat-label">数据存储大小</span>
                  <span class="stat-value">{{ dataSize }}</span>
                </div>
                <div class="stat-row">
                  <span class="stat-label">最后更新时间</span>
                  <span class="stat-value">{{ new Date().toLocaleString('zh-CN') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 心愿弹窗 -->
    <WishModal
      :show="showAddWishModal"
      :editing-wish="editingWish"
      @close="closeWishModal"
      @save="saveWish"
      @update="updateWish"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { UserData, UserSettings, Goal, CommonItem } from '../types/user';
import { getUserData, saveUserData, exportUserData, importUserData, clearUserData } from '../utils/storage';
import { calculateTimeStats, calculateMoneyStats } from '../utils/calculations';
import { commonItems, getAllCategories } from '../data/commonItems';
import type { WishlistItem } from '@/types/wishlist';
import { Settings, Target, BarChart3, Save, Calendar, DollarSign, TrendingUp, TrendingDown, Plus, Trash2, Edit3, Cloud, CloudDownload } from 'lucide-vue-next';
import WishModal from '@/components/WishModal.vue';

const route = useRoute();
const router = useRouter();

// 标签页定义
const tabs = [
  { id: 'basic', label: '基础设置', icon: Settings },
  { id: 'wishlist', label: '心愿管理', icon: Target },
  { id: 'data', label: '数据管理', icon: BarChart3 }
];

// 响应式数据
const activeTab = ref('basic');
const localUserData = ref<UserData>({
  quitTime: new Date().toISOString(),
  settings: {
    pricePerPack: 20,
    cigarettesPerPack: 20,
    cigarettesPerDay: 20,
    timerStyle: 'classic'
  },
  goal: undefined
});

const startTimeInput = ref('');

// 愿望清单相关数据
const localWishlist = ref<WishlistItem[]>([])
const showAddWishModal = ref(false)
const editingWish = ref<WishlistItem | null>(null)
const wishTagsInput = ref('')
const wishForm = ref({
  name: '',
  description: '',
  price: 0,
  category: '',
  priority: 'medium' as 'low' | 'medium' | 'high',
  tags: [] as string[]
})

const searchQuery = ref('');
const selectedCategory = ref('');



// 计算属性
const timeStats = computed(() => {
  return calculateTimeStats(localUserData.value.quitTime);
});

const moneyStats = computed(() => {
  if (!localUserData.value.quitTime) return null;
  const timeStats = calculateTimeStats(localUserData.value.quitTime);
  return calculateMoneyStats(localUserData.value.settings, timeStats);
});

const categories = computed(() => getAllCategories());

const filteredItems = computed(() => {
  let items = commonItems;
  
  if (selectedCategory.value) {
    items = items.filter(item => item.category === selectedCategory.value);
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    items = items.filter(item => 
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  }
  
  return items.slice(0, 20); // 限制显示数量
});

const dataSize = computed(() => {
  const data = JSON.stringify({
    userData: localUserData.value,
    wishlist: localWishlist.value
  });
  const bytes = new Blob([data]).size;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
});

// 数据统计计算
const totalQuitDays = computed(() => {
  const quitTime = new Date(localUserData.value.quitTime);
  const now = new Date();
  return Math.floor((now.getTime() - quitTime.getTime()) / (1000 * 60 * 60 * 24));
});

const totalSavedMoney = computed(() => {
  const days = totalQuitDays.value;
  const dailyCost = (localUserData.value.settings.pricePerPack / localUserData.value.settings.cigarettesPerPack) * localUserData.value.settings.cigarettesPerDay;
  return Math.floor(days * dailyCost);
});

const totalCigarettesAvoided = computed(() => {
  return totalQuitDays.value * localUserData.value.settings.cigarettesPerDay;
});

// 愿望清单统计
const wishlistStats = computed(() => {
  if (localWishlist.value.length === 0) return null
  
  const totalItems = localWishlist.value.length
  const totalValue = localWishlist.value.reduce((sum, item) => sum + item.price, 0)
  const savedMoney = moneyStats.value?.savedMoney || 0
  const affordableItems = localWishlist.value.filter(item => savedMoney >= item.price).length
  
  const totalProgress = localWishlist.value.reduce((sum, item) => {
    return sum + Math.min((savedMoney / item.price) * 100, 100)
  }, 0)
  const averageProgress = totalProgress / totalItems
  
  return {
    totalItems,
    totalValue,
    affordableItems,
    averageProgress
  }
})

// 方法
const loadUserData = async () => {
  try {
    const data = await getUserData();
    if (data) {
      localUserData.value = data;
      updateStartTimeInput();
    }
  } catch (error) {
    console.error('加载用户数据失败:', error);
  }
};

const saveSettings = async () => {
  try {
    await saveUserData(localUserData.value);
  } catch (error) {
    console.error('保存设置失败:', error);
    alert('保存设置失败，请稍后重试。');
  }
};



const updateStartTimeInput = () => {
  const date = new Date(localUserData.value.quitTime);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  startTimeInput.value = `${year}-${month}-${day}T${hours}:${minutes}`;
};

const updateStartTime = () => {
  if (startTimeInput.value) {
    localUserData.value.quitTime = new Date(startTimeInput.value).toISOString();
    saveSettings();
  }
};

const setGoal = (item: CommonItem) => {
  localUserData.value.goal = {
    name: item.name,
    price: item.price,
    image: '',
    createdAt: new Date()
  };
  saveSettings();
};

const removeGoal = () => {
  if (confirm('确定要移除当前目标吗？')) {
    localUserData.value.goal = undefined;
    saveSettings();
  }
};

const exportData = () => {
  const data = {
    userData: localUserData.value,
    wishlist: localWishlist.value,
    exportDate: new Date().toISOString(),
    version: '1.0'
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `quit-smoking-data-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  alert('数据导出成功！');
};

const importData = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target?.result as string);
      if (data.userData) {
        localUserData.value = {
          ...data.userData,
          quitTime: data.userData.quitTime || new Date().toISOString(),
        };
        saveSettings();
        updateStartTimeInput();
      }
      if (data.wishlist) {
        localWishlist.value = data.wishlist;
        saveWishlist();
      }
      alert('数据导入成功！');
    } catch (error) {
      console.error('导入数据失败:', error);
      alert('导入数据失败，请检查文件格式！');
    }
  };
  reader.readAsText(file);
};

const clearData = () => {
  if (confirm('确定要重置所有数据吗？此操作不可恢复！')) {
    if (confirm('请再次确认：这将删除您的所有戒烟记录和愿望清单！')) {
      clearUserData();
      localUserData.value = {
        quitTime: new Date().toISOString(),
        settings: {
          pricePerPack: 20,
          cigarettesPerDay: 20,
          cigarettesPerPack: 20,
          timerStyle: 'classic'
        },
        goal: undefined
      };
      localWishlist.value = [];
      localStorage.removeItem('wishlist');
      updateStartTimeInput();
      alert('所有数据已重置完成！');
    }
  }
};

// 备份数据到云端（模拟功能）
const backupToCloud = () => {
  // 这里可以集成真实的云存储服务
  const data = {
    userData: localUserData.value,
    wishlist: localWishlist.value,
    backupDate: new Date().toISOString()
  };
  
  // 模拟上传过程
  setTimeout(() => {
    alert('数据备份成功！（模拟功能）');
  }, 1000);
};

// 从云端恢复数据（模拟功能）
const restoreFromCloud = () => {
  if (confirm('确定要从云端恢复数据吗？这将覆盖当前数据！')) {
    // 模拟恢复过程
    setTimeout(() => {
      alert('数据恢复成功！（模拟功能）');
    }, 1000);
  }
};

// 愿望清单方法
const loadWishlist = () => {
  try {
    const saved = localStorage.getItem('wishlist')
    if (saved) {
      localWishlist.value = JSON.parse(saved)
    }
  } catch (error) {
    console.error('加载愿望清单失败:', error)
  }
}

const saveWishlist = () => {
  try {
    localStorage.setItem('wishlist', JSON.stringify(localWishlist.value))
  } catch (error) {
    console.error('保存愿望清单失败:', error)
  }
}

const getPriorityText = (priority: string) => {
  const map = {
    low: '低',
    medium: '中',
    high: '高'
  }
  return map[priority as keyof typeof map] || '中'
}

const resetWishForm = () => {
  wishForm.value = {
    name: '',
    description: '',
    price: 0,
    category: '',
    priority: 'medium',
    tags: []
  }
  wishTagsInput.value = ''
  editingWish.value = null
}

const closeWishModal = () => {
  showAddWishModal.value = false
  resetWishForm()
}

const editWish = (wish: WishlistItem) => {
  editingWish.value = wish
  wishForm.value = {
    name: wish.name,
    description: wish.description || '',
    price: wish.price,
    category: wish.category || '',
    priority: wish.priority,
    tags: [...wish.tags]
  }
  wishTagsInput.value = wish.tags.join(', ')
  showAddWishModal.value = true
}

const deleteWish = (id: string) => {
  if (confirm('确定要删除这个愿望吗？')) {
    const index = localWishlist.value.findIndex(item => item.id === id)
    if (index > -1) {
      localWishlist.value.splice(index, 1)
      saveWishlist()
      alert('愿望已删除')
    }
  }
}

const saveWish = (wishData: any) => {
  if (!wishData.name?.trim()) {
    alert('请输入愿望名称')
    return
  }
  
  if (wishData.price <= 0) {
    alert('请输入有效的价格')
    return
  }
  
  // 添加新愿望
  const newWish: WishlistItem = {
    id: Date.now().toString(),
    ...wishData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  localWishlist.value.push(newWish)
  alert('愿望已添加')
  
  saveWishlist()
  closeWishModal()
}

const updateWish = (id: string, wishData: any) => {
  if (!wishData.name?.trim()) {
    alert('请输入愿望名称')
    return
  }
  
  if (wishData.price <= 0) {
    alert('请输入有效的价格')
    return
  }
  
  // 编辑现有愿望
  const index = localWishlist.value.findIndex(item => item.id === id)
  if (index > -1) {
    localWishlist.value[index] = {
      ...localWishlist.value[index],
      ...wishData,
      updatedAt: new Date().toISOString()
    }
    alert('愿望已更新')
    saveWishlist()
    closeWishModal()
  } else {
    alert('未找到要更新的愿望')
  }
}

// 监听路由参数
watch(() => route.query.tab, (newTab) => {
  if (newTab && typeof newTab === 'string' && tabs.some(tab => tab.id === newTab)) {
    activeTab.value = newTab;
  }
}, { immediate: true });

// 组件挂载
onMounted(async () => {
  await loadUserData();
  await loadWishlist();
});
</script>

<style scoped>
.settings-page {
  @apply min-h-screen relative;
  @apply bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900;
  @apply overflow-hidden;
}

.background-decoration {
  @apply absolute inset-0 pointer-events-none;
}

.gradient-orb {
  @apply absolute rounded-full;
  @apply opacity-20;
  filter: blur(100px);
  animation: float 20s ease-in-out infinite;
}

.orb-1 {
  @apply w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-500;
  @apply -top-48 -left-48;
}

.orb-2 {
  @apply w-80 h-80 bg-gradient-to-r from-blue-500 to-cyan-500;
  @apply top-1/2 -right-40;
  animation-delay: -10s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

.main-content {
  @apply relative z-10;
  @apply container mx-auto px-4 py-8;
  @apply max-w-6xl;
}

.page-header {
  @apply flex items-center mb-8;
  @apply bg-white/5 backdrop-blur-md rounded-3xl;
  @apply border border-white/10;
  @apply p-6;
}

.header-content {
  @apply flex items-center;
}

.back-btn {
  @apply p-2 rounded-lg mr-4;
  @apply bg-white/10;
  @apply border border-white/20;
  @apply text-white;
}

.page-title {
  @apply flex items-center text-3xl font-bold;
  @apply text-transparent bg-clip-text;
  @apply bg-gradient-to-r from-white via-purple-200 to-pink-200;
}

.tab-navigation {
  @apply flex space-x-2 mb-8;
  @apply bg-white/5 rounded-lg;
  @apply border border-white/10;
  @apply p-2;
}

.tab-btn {
  @apply flex items-center space-x-2 px-6 py-3;
  @apply rounded-lg font-medium;
  @apply text-gray-400;
}

.tab-btn.active {
  @apply bg-white/20 text-white;
}

.tab-content {
  @apply bg-white/5 rounded-lg;
  @apply border border-white/10;
  @apply p-8;
}

.tab-panel {
  @apply space-y-8;
}

.settings-section {
  @apply space-y-6;
}

.section-title {
  @apply text-2xl font-bold text-white mb-6;
}

.form-group {
  @apply space-y-2;
}

.form-label {
  @apply block text-sm font-semibold text-white/90;
}

.form-input {
  @apply w-full px-4 py-3 rounded-lg;
  @apply bg-white/10;
  @apply border border-white/20;
  @apply text-white placeholder-gray-400;
  @apply focus:outline-none focus:border-white/40;
}

.form-help {
  @apply text-sm text-gray-400;
}

/* 愿望清单管理样式 */
.section-header {
  @apply flex items-center justify-between mb-6;
}

.add-wish-btn {
  @apply flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg;
}

.wishlist-stats {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8;
}

.stat-card {
  @apply bg-gray-800 rounded-lg p-4 flex items-center gap-3;
}

.stat-icon {
  @apply flex-shrink-0;
}

.stat-info {
  @apply flex-1;
}

.stat-value {
  @apply text-xl font-bold text-white;
}

.stat-label {
  @apply text-sm text-gray-400;
}

.wishlist-items {
  @apply space-y-4;
}

.empty-wishlist {
  @apply text-center py-12;
}

.empty-title {
  @apply text-xl font-semibold text-gray-300 mb-2;
}

.empty-description {
  @apply text-gray-400;
}

.wish-list {
  @apply space-y-4;
}

.wish-item {
  @apply bg-gray-800 rounded-lg p-4 border border-gray-700;
}

.wish-content {
  @apply space-y-3;
}

.wish-header {
  @apply flex items-start justify-between;
}

.wish-name {
  @apply text-lg font-semibold text-white;
}

.wish-actions {
  @apply flex gap-2;
}

.edit-btn, .delete-btn {
  @apply p-2 rounded-lg transition-colors;
}

.edit-btn {
  @apply text-blue-400;
}

.delete-btn {
  @apply text-red-400;
}

.wish-description {
  @apply text-gray-300 text-sm;
}

.wish-details {
  @apply flex items-center gap-4 flex-wrap;
}

.wish-price {
  @apply text-amber-400 font-semibold;
}

.wish-category {
  @apply text-gray-400 text-sm bg-gray-700 px-2 py-1 rounded;
}

.wish-priority {
  @apply text-xs px-2 py-1 rounded font-medium;
}

.priority-low {
  @apply bg-green-900/30 text-green-400;
}

.priority-medium {
  @apply bg-yellow-900/30 text-yellow-400;
}

.priority-high {
  @apply bg-red-900/30 text-red-400;
}

.wish-progress {
  @apply space-y-2;
}

.progress-bar {
  @apply w-full bg-gray-700 rounded-full h-2;
}

.progress-fill {
  @apply bg-blue-500 h-2 rounded-full transition-all duration-300;
}

.progress-text {
  @apply text-sm text-gray-400 flex items-center justify-between;
}

.achievable {
  @apply text-green-400 font-medium;
}

/* 弹窗样式 - 深蓝色主题 */
.modal-overlay {
  @apply fixed inset-0 bg-black/60 backdrop-blur-sm;
  @apply flex items-center justify-center p-4;
  @apply z-50;
}

.modal-content {
  background: #222c3e;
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
  @apply p-6 space-y-4;
}

.form-group {
  @apply space-y-2;
}

.form-row {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4;
}

.form-actions {
  @apply flex gap-3 pt-4;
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

.modal-actions {
  @apply flex gap-3 pt-4;
}

.btn-secondary {
  @apply flex-1 px-6 py-3 rounded-xl;
  @apply bg-white/10 text-white/80 font-medium;
  @apply hover:bg-white/20 hover:text-white;
  @apply transition-all duration-200;
}

.btn-primary {
  @apply flex-1 px-6 py-3 rounded-xl;
  @apply bg-gradient-to-r from-blue-500 to-blue-600;
  @apply text-white font-semibold;
  @apply hover:from-blue-600 hover:to-blue-700;
  @apply transition-all duration-200;
  @apply shadow-lg shadow-blue-500/25;
}

.data-actions {
  @apply space-y-4 mb-8;
}

.action-card {
  @apply flex items-center justify-between;
  @apply bg-white/10 rounded-lg;
  @apply border border-white/20;
  @apply p-6;
}

.action-card.danger {
  @apply border-red-500/30 bg-red-500/10;
}

.action-info {
  @apply flex-1;
}

.action-title {
  @apply text-lg font-semibold text-white mb-1;
}

.action-description {
  @apply text-gray-400;
}

.action-btn {
  @apply flex items-center space-x-2 px-6 py-3;
  @apply rounded-lg font-medium;
  @apply cursor-pointer;
}

.action-btn.primary {
  @apply bg-purple-500/20;
  @apply border border-purple-500/30;
  @apply text-purple-300;
}

.action-btn.secondary {
  @apply bg-blue-500/20;
  @apply border border-blue-500/30;
  @apply text-blue-300;
}

.action-btn.danger {
  @apply bg-red-500/20;
  @apply border border-red-500/30;
  @apply text-red-300;
}

.data-stats {
  @apply space-y-4;
}

.stats-title {
  @apply text-lg font-semibold text-white;
}

.stats-grid {
  @apply grid grid-cols-2 md:grid-cols-4 gap-4;
}

.stat-item {
  @apply bg-white/10 rounded-lg;
  @apply border border-white/20;
  @apply p-4 text-center;
}

.stat-label {
  @apply block text-sm text-gray-400 mb-1;
}

.stat-value {
  @apply block text-lg font-bold text-white;
}

.hidden {
  @apply sr-only;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .tab-navigation {
    @apply flex-col space-x-0 space-y-2;
  }
  
  .search-controls {
    @apply flex-col space-x-0 space-y-4;
  }
  
  .items-grid {
    @apply grid-cols-1;
  }
  
  .stats-grid {
  @apply grid-cols-2;
}


}

/* 滚动条样式 */
.items-grid::-webkit-scrollbar {
  @apply w-2;
}

.items-grid::-webkit-scrollbar-track {
  @apply bg-gray-900/50 rounded;
}

.items-grid::-webkit-scrollbar-thumb {
  @apply bg-purple-500/50 rounded;
}

.items-grid::-webkit-scrollbar-thumb:hover {
  @apply bg-purple-500/70;
}
</style>