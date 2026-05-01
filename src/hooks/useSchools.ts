import { useMemo } from 'react'
import { schools } from '@/data/schools'
import { useFilterStore } from '@/store/useFilterStore'
import { useDebounce } from './useDebounce'
import type { School } from '@/types/school'

function matchSearch(school: School, query: string): boolean {
  if (!query) return true
  const q = query.toLowerCase()
  return (
    school.name.includes(q) ||
    school.shortName.includes(q) ||
    school.province.includes(q) ||
    school.city.includes(q) ||
    school.tags.some((t) => t.includes(q))
  )
}

function getPhaseStatus(school: School): string {
  const now = new Date().toISOString().split('T')[0]
  for (const phase of school.phases) {
    if (phase.startDate <= now && phase.endDate >= now) return 'open'
  }
  for (const phase of school.phases) {
    if (phase.startDate > now) return 'upcoming'
  }
  return 'closed'
}

export function useSchools() {
  const { searchQuery, provinces, tags, phaseStatus, sortBy } = useFilterStore()
  const debouncedQuery = useDebounce(searchQuery, 300)

  const results = useMemo(() => {
    let filtered = [...schools]

    // Search
    if (debouncedQuery) {
      filtered = filtered.filter((s) => matchSearch(s, debouncedQuery))
    }

    // Province filter
    if (provinces.length > 0) {
      filtered = filtered.filter((s) => provinces.includes(s.province))
    }

    // Tag filter
    if (tags.length > 0) {
      filtered = filtered.filter((s) =>
        tags.some((t) => s.tags.includes(t))
      )
    }

    // Phase status filter
    if (phaseStatus !== 'all') {
      filtered = filtered.filter((s) => getPhaseStatus(s) === phaseStatus)
    }

    // Sort
    if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name, 'zh'))
    } else if (sortBy === 'deadline') {
      filtered.sort((a, b) => {
        const aNext = a.phases.find(
          (p) => p.endDate >= new Date().toISOString().split('T')[0]
        )
        const bNext = b.phases.find(
          (p) => p.endDate >= new Date().toISOString().split('T')[0]
        )
        if (!aNext && !bNext) return 0
        if (!aNext) return 1
        if (!bNext) return -1
        return aNext.endDate.localeCompare(bNext.endDate)
      })
    }

    return filtered
  }, [debouncedQuery, provinces, tags, phaseStatus, sortBy])

  return { results, totalCount: schools.length, filteredCount: results.length }
}
