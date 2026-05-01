import { Link } from 'react-router-dom'
import { Search, GraduationCap, CalendarDays, School, ArrowRight } from 'lucide-react'
import { schools } from '@/data/schools'
import WishlistButton from '@/components/wishlist/WishlistButton'

const featuredIds = ['tsinghua', 'pku', 'fudan', 'sjtu', 'zju', 'nju']

export default function HomePage() {
  const featured = schools.filter((s) => featuredIds.includes(s.id))

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <GraduationCap className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h1 className="text-5xl font-bold mb-4 tracking-tight">
            2027保研信息平台
          </h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto mb-10">
            汇聚全国高校保研信息，夏令营、预推免、正式推免一站掌握，助你圆梦名校
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/schools"
              className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-3 rounded-lg text-lg font-medium hover:bg-primary-50 transition-colors shadow-lg"
            >
              <Search className="w-5 h-5" />
              开始浏览学校
            </Link>
            <Link
              to="/wishlist"
              className="inline-flex items-center gap-2 bg-primary-500 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-primary-400 transition-colors border border-primary-400"
            >
              查看心愿单
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
            <School className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">{schools.length}+</div>
            <div className="text-gray-500 text-sm">覆盖重点高校</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
            <CalendarDays className="w-8 h-8 text-accent-500 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">夏令营·预推免·正推</div>
            <div className="text-gray-500 text-sm">全阶段覆盖</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
            <GraduationCap className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">2027</div>
            <div className="text-gray-500 text-sm">最新招生信息</div>
          </div>
        </div>
      </div>

      {/* Featured Schools */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">热门学校</h2>
            <p className="text-gray-500 text-sm mt-1">最新关注度最高的院校</p>
          </div>
          <Link
            to="/schools"
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1 font-medium"
          >
            查看全部 {schools.length} 所学校
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((school) => {
            const nextPhase = school.phases.find(
              (p) => p.endDate >= new Date().toISOString().split('T')[0]
            )
            return (
              <Link
                key={school.id}
                to={`/schools/${school.id}`}
                className="block bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-primary-200 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                      {school.shortName[0]}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                        {school.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {school.province} · {school.city}
                      </p>
                    </div>
                  </div>
                  <WishlistButton schoolId={school.id} size="sm" />
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                  {school.description}
                </p>
                {nextPhase && (
                  <div className="text-xs flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full font-medium ${
                        nextPhase.startDate <= new Date().toISOString().split('T')[0]
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {nextPhase.startDate <= new Date().toISOString().split('T')[0]
                        ? '报名中'
                        : '即将报名'}
                    </span>
                    <span className="text-gray-400">
                      {nextPhase.phase === 'summer_camp'
                        ? '夏令营'
                        : nextPhase.phase === 'pre_admission'
                          ? '预推免'
                          : '正式推免'}{' '}
                      · {nextPhase.startDate.slice(5)} ~ {nextPhase.endDate.slice(5)}
                    </span>
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            还没有确定目标院校？
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            浏览全国高校的保研信息，掌握各校夏令营和推免时间节点，找到最适合你的学校
          </p>
          <Link
            to="/schools"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-primary-700 transition-colors shadow-md"
          >
            立即探索
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
