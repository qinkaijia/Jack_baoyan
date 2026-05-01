import type { PhaseType } from './school'

export interface WishlistItem {
  schoolId: string
  addedAt: string
  note?: string
  priority?: 1 | 2 | 3
  targetPhase?: PhaseType
}
