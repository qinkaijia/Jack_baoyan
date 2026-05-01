import SearchBar from '@/components/search/SearchBar'
import FilterPanel from '@/components/search/FilterPanel'
import SchoolList from '@/components/school/SchoolList'
import { useSchools } from '@/hooks/useSchools'

export default function SchoolListPage() {
  const { results } = useSchools()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">浏览学校</h1>
        <SearchBar />
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        <FilterPanel />
        <div className="flex-1 min-w-0">
          <SchoolList schools={results} />
        </div>
      </div>
    </div>
  )
}
