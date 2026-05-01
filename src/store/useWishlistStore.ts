import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { WishlistItem } from '@/types/wishlist'

interface WishlistState {
  items: WishlistItem[]
  addItem: (schoolId: string) => void
  removeItem: (schoolId: string) => void
  updateItem: (schoolId: string, updates: Partial<WishlistItem>) => void
  isInWishlist: (schoolId: string) => boolean
  reorderItems: (fromIndex: number, toIndex: number) => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (schoolId: string) => {
        if (get().items.some((i) => i.schoolId === schoolId)) return
        set((s) => ({
          items: [
            ...s.items,
            { schoolId, addedAt: new Date().toISOString() },
          ],
        }))
      },
      removeItem: (schoolId: string) => {
        set((s) => ({ items: s.items.filter((i) => i.schoolId !== schoolId) }))
      },
      updateItem: (schoolId: string, updates: Partial<WishlistItem>) => {
        set((s) => ({
          items: s.items.map((i) =>
            i.schoolId === schoolId ? { ...i, ...updates } : i
          ),
        }))
      },
      isInWishlist: (schoolId: string) => {
        return get().items.some((i) => i.schoolId === schoolId)
      },
      reorderItems: (fromIndex: number, toIndex: number) => {
        set((s) => {
          const items = [...s.items]
          const [removed] = items.splice(fromIndex, 1)
          items.splice(toIndex, 0, removed)
          return { items }
        })
      },
    }),
    { name: 'baoyan-wishlist' }
  )
)
