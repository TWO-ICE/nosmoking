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
  completed?: boolean
  completedAt?: string
}

export interface WishlistProgress {
  item: WishlistItem
  currentSavings: number
  progressPercentage: number
  remainingAmount: number
  canAfford: boolean
}

export interface MoneyStats {
  totalSaved: number
  totalSpent: number
  balance: number
}

export interface WishlistStats {
  totalItems: number
  completedItems: number
  inProgressItems: number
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
  completed?: boolean
  searchText?: string
}

export interface WishlistSort {
  field: 'name' | 'price' | 'createdAt' | 'priority' | 'progress'
  direction: 'asc' | 'desc'
}