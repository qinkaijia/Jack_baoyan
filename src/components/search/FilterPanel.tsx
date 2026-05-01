import { X } from 'lucide-react'
import { useFilterStore } from '@/store/useFilterStore'
import type { PhaseStatusFilter } from '@/store/useFilterStore'
import { PROVINCES, TAG_LABELS } from '@/types/school'
import type { SchoolTag } from '@/types/school'

const MAIN_TAGS: SchoolTag[] = ['985', '211', '双一流', 'C9', '华东五校', '国防七子', '建筑老八校', '两电一邮']
const TYPE_TAGS: SchoolTag[] = ['综合类', '理工类', '师范类', '医药类', '农林类', '财经类', '政法类']

const PHASE_STATUS_OPTIONS: { value: PhaseStatusFilter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'open', label: '报名中' },
  { value: 'upcoming', label: '即将开始' },
  { value: 'closed', label: '已截止' },
]

export default function FilterPanel() {
  const {
    provinces: selectedProvinces,
    tags: selectedTags,
    phaseStatus,
    toggleProvince,
    toggleTag,
    setPhaseStatus,
    resetAll,
  } = useFilterStore()

  const hasAnyFilter =
    selectedProvinces.length > 0 || selectedTags.length > 0 || phaseStatus !== 'all'

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="lg:sticky lg:top-20 space-y-6 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">筛选</h3>
          {hasAnyFilter && (
            <button
              onClick={resetAll}
              className="text-xs text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              清除全部
            </button>
          )}
        </div>

        {/* Phase Status */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">阶段状态</h4>
          <div className="flex flex-wrap gap-2">
            {PHASE_STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPhaseStatus(opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  phaseStatus === opt.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* School Tags */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">学校层次</h4>
          <div className="flex flex-wrap gap-1.5">
            {MAIN_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {TAG_LABELS[tag]}
              </button>
            ))}
          </div>
        </div>

        {/* School Type */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">学校类型</h4>
          <div className="flex flex-wrap gap-1.5">
            {TYPE_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {TAG_LABELS[tag]}
              </button>
            ))}
          </div>
        </div>

        {/* Provinces */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">省份</h4>
          <div className="flex flex-wrap gap-1 max-h-48 overflow-y-auto">
            {PROVINCES.map((province) => (
              <button
                key={province}
                onClick={() => toggleProvince(province)}
                className={`px-2 py-1 rounded-md text-xs transition-colors ${
                  selectedProvinces.includes(province)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {province}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
