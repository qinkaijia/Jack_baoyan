import { useState } from 'react'
import { ChevronDown, Phone, Search } from 'lucide-react'
import type { Department } from '@/types/school'
import { PHASE_LABELS } from '@/types/school'

interface Props {
  departments: Department[]
}

export default function DepartmentTable({ departments }: Props) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [search, setSearch] = useState('')

  const filtered = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.majors.some((m) => m.toLowerCase().includes(search.toLowerCase()))
  )

  const toggleExpand = (name: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }

  return (
    <div>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索学院或专业..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="space-y-2">
        {filtered.map((dept) => {
          const isOpen = expanded.has(dept.name)
          return (
            <div key={dept.name} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleExpand(dept.name)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">{dept.name}</span>
                  <span className="text-xs text-gray-500">({dept.majors.length}个专业)</span>
                </div>
                <div className="flex items-center gap-3">
                  {dept.contact && (
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {dept.contact}
                    </span>
                  )}
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>
              {isOpen && (
                <div className="px-4 pb-3 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2 mt-3">
                    {dept.majors.map((major) => (
                      <span
                        key={major}
                        className="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-md text-sm"
                      >
                        {major}
                      </span>
                    ))}
                  </div>
                  {dept.phases && dept.phases.length > 0 && (
                    <div className="mt-3 space-y-1">
                      {dept.phases.map((p) => (
                        <div key={p.phase} className="text-xs text-gray-500">
                          {PHASE_LABELS[p.phase]}: {p.startDate} ~ {p.endDate}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
