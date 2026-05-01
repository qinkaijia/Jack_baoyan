import type { School } from '@/types/school'
import SchoolCard from './SchoolCard'
import { GraduationCap } from 'lucide-react'
import { useFilterStore } from '@/store/useFilterStore'

interface Props {
  schools: School[]
}

export default function SchoolList({ schools }: Props) {
  const { sortBy, setSortBy } = useFilterStore()

  if (schools.length === 0) {
    return (
      <div className="text-center py-16">
        <GraduationCap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">未找到匹配的学校</h3>
        <p className="text-gray-500">请调整搜索条件或筛选条件</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          共找到 <span className="font-medium text-gray-900">{schools.length}</span> 所学校
        </p>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="default">默认排序</option>
          <option value="name">按名称 A-Z</option>
          <option value="deadline">按截止日期</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {schools.map((school) => (
          <SchoolCard key={school.id} school={school} />
        ))}
      </div>
    </div>
  )
}
