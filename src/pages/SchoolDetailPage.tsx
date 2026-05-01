import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, MapPin, CalendarDays, Users, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { schools } from '@/data/schools'
import { TAG_COLORS, TAG_LABELS } from '@/types/school'
import WishlistButton from '@/components/wishlist/WishlistButton'
import PhaseTimeline from '@/components/school/PhaseTimeline'
import DepartmentTable from '@/components/school/DepartmentTable'

export default function SchoolDetailPage() {
  const { id } = useParams<{ id: string }>()
  const school = schools.find((s) => s.id === id)
  const [showAllDepartments, setShowAllDepartments] = useState(false)

  if (!school) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">学校未找到</h2>
        <Link to="/schools" className="text-primary-600 hover:text-primary-700">
          返回学校列表
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back button */}
      <Link
        to="/schools"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        返回学校列表
      </Link>

      {/* School Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-2xl flex-shrink-0">
            {school.shortName[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">{school.name}</h1>
                {school.englishName && (
                  <p className="text-sm text-gray-400 mb-2">{school.englishName}</p>
                )}
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {school.province} · {school.city}
                  </span>
                  <a
                    href={school.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary-600 hover:text-primary-700"
                  >
                    <ExternalLink className="w-4 h-4" />
                    官网
                  </a>
                  {school.graduateWebsite && (
                    <a
                      href={school.graduateWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary-600 hover:text-primary-700"
                    >
                      <ExternalLink className="w-4 h-4" />
                      研招网
                    </a>
                  )}
                </div>
              </div>
              <WishlistButton schoolId={school.id} size="lg" />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {school.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-2 py-0.5 rounded text-xs font-medium ${TAG_COLORS[tag]}`}
                >
                  {TAG_LABELS[tag]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Description + Historical Data */}
        <div className="lg:col-span-1 space-y-6">
          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-3">学校简介</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{school.description}</p>
            {school.summary2027 && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">{school.summary2027}</p>
              </div>
            )}
          </div>

          {/* Historical Data */}
          {school.historicalData && school.historicalData.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-gray-400" />
                往年录取数据
              </h2>
              <div className="space-y-3">
                {school.historicalData.map((data) => (
                  <div key={data.year} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{data.year}年</span>
                    <div className="text-right">
                      <span className="font-semibold text-gray-900">{data.totalAdmitted}人</span>
                      {data.notes && (
                        <p className="text-xs text-gray-400">{data.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Data update time */}
          <div className="text-xs text-gray-400 flex items-center gap-1">
            <CalendarDays className="w-3 h-3" />
            数据更新于: {school.lastUpdated}
          </div>
        </div>

        {/* Right: Timeline + Departments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Phase Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">保研时间线</h2>
            <PhaseTimeline phases={school.phases} />
          </div>

          {/* Departments */}
          {school.departments && school.departments.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">
                  招生学院 ({school.departments.length})
                </h2>
                {school.departments.length > 5 && (
                  <button
                    onClick={() => setShowAllDepartments(!showAllDepartments)}
                    className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
                  >
                    {showAllDepartments ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        收起
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        展开全部
                      </>
                    )}
                  </button>
                )}
              </div>
              <DepartmentTable
                departments={
                  showAllDepartments || school.departments.length <= 5
                    ? school.departments
                    : school.departments.slice(0, 5)
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
