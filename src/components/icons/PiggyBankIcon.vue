<template>
  <svg 
    viewBox="0 0 200 150" 
    xmlns="http://www.w3.org/2000/svg"
    class="piggy-bank-svg"
  >
    <!-- 储钱罐主体 -->
    <ellipse 
      cx="100" 
      cy="90" 
      rx="70" 
      ry="45" 
      :fill="`url(#piggyGradient-${gradientId})`"
      stroke="#8b4513"
      stroke-width="2"
    />
    
    <!-- 储钱罐腿 -->
    <ellipse cx="60" cy="125" rx="8" ry="12" fill="#d2691e" stroke="#8b4513" stroke-width="1"/>
    <ellipse cx="85" cy="130" rx="8" ry="12" fill="#d2691e" stroke="#8b4513" stroke-width="1"/>
    <ellipse cx="115" cy="130" rx="8" ry="12" fill="#d2691e" stroke="#8b4513" stroke-width="1"/>
    <ellipse cx="140" cy="125" rx="8" ry="12" fill="#d2691e" stroke="#8b4513" stroke-width="1"/>
    
    <!-- 储钱罐鼻子 -->
    <ellipse 
      cx="40" 
      cy="85" 
      rx="15" 
      ry="10" 
      :fill="`url(#noseGradient-${gradientId})`"
      stroke="#8b4513"
      stroke-width="1.5"
    />
    
    <!-- 鼻孔 -->
    <ellipse cx="37" cy="83" rx="2" ry="3" fill="#8b4513"/>
    <ellipse cx="43" cy="83" rx="2" ry="3" fill="#8b4513"/>
    
    <!-- 眼睛 -->
    <circle cx="70" cy="75" r="6" fill="white" stroke="#8b4513" stroke-width="1"/>
    <circle cx="70" cy="75" r="3" fill="#000"/>
    <circle cx="71" cy="74" r="1" fill="white"/>
    
    <!-- 耳朵 -->
    <ellipse 
      cx="85" 
      cy="55" 
      rx="8" 
      ry="12" 
      :fill="`url(#earGradient-${gradientId})`"
      stroke="#8b4513"
      stroke-width="1"
      transform="rotate(-20 85 55)"
    />
    <ellipse 
      cx="115" 
      cy="55" 
      rx="8" 
      ry="12" 
      fill="url(#earGradient)"
      stroke="#8b4513"
      stroke-width="1"
      transform="rotate(20 115 55)"
    />
    
    <!-- 投币口 -->
    <rect 
      x="95" 
      y="45" 
      width="20" 
      height="4" 
      rx="2" 
      fill="#654321"
      stroke="#8b4513"
      stroke-width="1"
    />
    
    <!-- 尾巴 -->
    <path 
      d="M 165 85 Q 180 75 175 90 Q 185 95 170 95" 
      fill="none" 
      stroke="#d2691e" 
      stroke-width="3" 
      stroke-linecap="round"
    />
    
    <!-- 渐变定义 -->
    <defs>
      <linearGradient :id="`piggyGradient-${gradientId}`" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffd700"/>
        <stop offset="50%" stop-color="#ffed4e"/>
        <stop offset="100%" stop-color="#daa520"/>
      </linearGradient>
      
      <linearGradient :id="`noseGradient-${gradientId}`" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffb347"/>
        <stop offset="100%" stop-color="#d2691e"/>
      </linearGradient>
      
      <linearGradient :id="`earGradient-${gradientId}`" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffed4e"/>
        <stop offset="100%" stop-color="#daa520"/>
      </linearGradient>
    </defs>
  </svg>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 生成唯一的渐变ID
const gradientId = ref(Math.random().toString(36).substr(2, 9))
</script>

<style scoped>
.piggy-bank-svg {
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  transition: transform 0.3s ease;
}

.piggy-bank-svg:hover {
  transform: scale(1.05);
}
</style>