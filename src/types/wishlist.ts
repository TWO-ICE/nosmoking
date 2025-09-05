export interface WishlistItem {
  id: string
  name: string
  price: number
  description?: string
  category?: string
  image?: string
  createdAt: string
  updatedAt: string
  priority: 'low' | 'medium' | 'high'
  tags?: string[]
}

export interface WishlistProgress {
  item: WishlistItem
  currentSavings: number
  progressPercentage: number
  remainingAmount: number
  canAfford: boolean
}

export interface WishlistStats {
  totalItems: number
  affordableItems: number
  totalValue: number
  totalSavingsNeeded: number
  averageProgress: number
}

export interface WishlistFilter {
  category?: string
  priority?: 'low' | 'medium' | 'high'
  priceRange?: {
    min: number
    max: number
  }
  canAfford?: boolean
  searchText?: string
}

export interface WishlistSort {
  field: 'name' | 'price' | 'createdAt' | 'priority' | 'progress'
  direction: 'asc' | 'desc'
}