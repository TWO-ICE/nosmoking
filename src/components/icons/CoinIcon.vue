<template>
  <svg 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
    class="coin-svg"
    :style="{
      '--animation-duration': animationDuration,
      '--animation-delay': animationDelay
    }"
  >
    <!-- 金币外圈 -->
    <circle 
      cx="12" 
      cy="12" 
      r="11" 
      :fill="`url(#coinGradient-${gradientId})`"
      stroke="#b8860b"
      stroke-width="1"
    />
    
    <!-- 金币内圈装饰 -->
    <circle 
      cx="12" 
      cy="12" 
      r="8" 
      fill="none"
      stroke="#b8860b"
      stroke-width="0.5"
      opacity="0.6"
    />
    
    <!-- 人民币符号 -->
    <text 
      x="12" 
      y="16" 
      text-anchor="middle" 
      font-family="Arial, sans-serif" 
      font-size="10" 
      font-weight="bold" 
      fill="#8b4513"
    >
      ¥
    </text>
    
    <!-- 高光效果 -->
    <ellipse 
      cx="9" 
      cy="9" 
      rx="3" 
      ry="2" 
      fill="rgba(255, 255, 255, 0.4)"
      transform="rotate(-30 9 9)"
    />
    
    <!-- 渐变定义 -->
    <defs>
      <radialGradient :id="`coinGradient-${gradientId}`" cx="30%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fff700"/>
        <stop offset="50%" stop-color="#ffd700"/>
        <stop offset="100%" stop-color="#daa520"/>
      </radialGradient>
    </defs>
  </svg>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  animationDuration?: string
  animationDelay?: string
}

withDefaults(defineProps<Props>(), {
  animationDuration: '1.5s',
  animationDelay: '0s'
})

// 生成唯一的渐变ID
const gradientId = ref(Math.random().toString(36).substr(2, 9))
</script>

<style scoped>
.coin-svg {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}
</style>