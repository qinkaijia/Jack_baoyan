import { Link } from 'react-router-dom'
import { MapPin, Clock, ExternalLink } from 'lucide-react'
import type { School } from '@/types/school'
import { PHASE_LABELS, TAG_COLORS, TAG_LABELS } from '@/types/school'
import WishlistButton from '@/components/wishlist/WishlistButton'

interface Props {
  school: School
}

function getNextPhase(school: School) {
  const now = new Date().toISOString().split('T')[0]
  const upcoming = school.phases.find((p) => p.endDate >= now)
  if (upcoming) {
    if (upcoming.startDate <= now) return { ...upcoming, status: 'open' as const }
    return { ...upcoming, status: 'upcoming' as const }
  }
  return null
}

function formatDate(dateStr: string) {
  return dateStr.slice(5)
}

export default function SchoolCard({ school }: Props) {
  const nextPhase = getNextPhase(school)
  const primaryTags = school.tags.filter((t) => ['985', '211', '双一流', 'C9'].includes(t))

  return (
    <Link
      to={`/schools/${school.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all group"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-lg flex-shrink-0">
              {school.shortName[0]}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                {school.name}
              </h3>
              <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                <MapPin className="w-3 h-3" />
                {school.province} · {school.city}
              </div>
            </div>
          </div>
          <WishlistButton schoolId={school.id} size="md" />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {primaryTags.map((tag) => (
            <span
              key={tag}
              className={`px-1.5 py-0.5 rounded text-xs font-medium ${TAG_COLORS[tag]}`}
            >
              {TAG_LABELS[tag]}
            </span>
          ))}
          <span className="px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
            {school.tags.includes('理工类') ? '理工类' : school.tags.includes('师范类') ? '师范类' : school.tags.includes('综合类') ? '综合类' : ''}
          </span>
        </div>

        {/* Next Phase */}
        {nextPhase && (
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-gray-700">
                <Clock className="w-3 h-3 inline mr-1" />
                {PHASE_LABELS[nextPhase.phase]}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${
                  nextPhase.status === 'open'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {nextPhase.status === 'open' ? '报名中' : '即将开始'}
              </span>
            </div>
            <div className="text-xs text-gray-500">
              {formatDate(nextPhase.startDate)} ~ {formatDate(nextPhase.endDate)}
            </div>
          </div>
        )}

        {/* Links */}
        {school.graduateWebsite && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-1 text-xs text-primary-600">
            <ExternalLink className="w-3 h-3" />
            研究生院官网
          </div>
        )}
      </div>
    </Link>
  )
}
