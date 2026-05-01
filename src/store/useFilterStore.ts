import { create } from 'zustand'
import type { SchoolTag } from '@/types/school'

export type PhaseStatusFilter = 'all' | 'open' | 'upcoming' | 'closed'
export type SortBy = 'default' | 'name' | 'deadline'

interface FilterState {
  searchQuery: string
  provinces: string[]
  tags: SchoolTag[]
  phaseStatus: PhaseStatusFilter
  sortBy: SortBy
  setSearchQuery: (q: string) => void
  toggleProvince: (p: string) => void
  toggleTag: (t: SchoolTag) => void
  setPhaseStatus: (s: PhaseStatusFilter) => void
  setSortBy: (s: SortBy) => void
  resetAll: () => void
}

export const useFilterStore = create<FilterState>()((set) => ({
  searchQuery: '',
  provinces: [],
  tags: [],
  phaseStatus: 'all',
  sortBy: 'default',
  setSearchQuery: (q) => set({ searchQuery: q }),
  toggleProvince: (p) =>
    set((s) => ({
      provinces: s.provinces.includes(p)
        ? s.provinces.filter((x) => x !== p)
        : [...s.provinces, p],
    })),
  toggleTag: (t) =>
    set((s) => ({
      tags: s.tags.includes(t)
        ? s.tags.filter((x) => x !== t)
        : [...s.tags, t],
    })),
  setPhaseStatus: (s) => set({ phaseStatus: s }),
  setSortBy: (s) => set({ sortBy: s }),
  resetAll: () =>
    set({
      searchQuery: '',
      provinces: [],
      tags: [],
      phaseStatus: 'all',
      sortBy: 'default',
    }),
}))
