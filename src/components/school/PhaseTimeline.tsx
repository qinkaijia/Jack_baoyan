import { CalendarDays, Link as LinkIcon, FileText } from 'lucide-react'
import { PHASE_LABELS } from '@/types/school'
import type { PhaseInfo, PhaseType } from '@/types/school'

interface Props {
  phases: PhaseInfo[]
}

function getStatus(phase: PhaseInfo): 'open' | 'upcoming' | 'closed' {
  const now = new Date().toISOString().split('T')[0]
  if (phase.startDate <= now && phase.endDate >= now) return 'open'
  if (phase.startDate > now) return 'upcoming'
  return 'closed'
}

const PHASE_ORDER: PhaseType[] = ['summer_camp', 'pre_admission', 'formal_admission', 'september_admission']

const STATUS_STYLES = {
  open: {
    dot: 'bg-green-500 ring-green-200',
    badge: 'bg-green-100 text-green-700',
    label: '报名中',
  },
  upcoming: {
    dot: 'bg-amber-500 ring-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    label: '即将开始',
  },
  closed: {
    dot: 'bg-gray-300 ring-gray-200',
    badge: 'bg-gray-100 text-gray-500',
    label: '已截止',
  },
}

export default function PhaseTimeline({ phases }: Props) {
  const sorted = [...phases].sort(
    (a, b) =>
      PHASE_ORDER.indexOf(a.phase) - PHASE_ORDER.indexOf(b.phase)
  )

  return (
    <div className="relative">
      {sorted.map((phase, i) => {
        const status = getStatus(phase)
        const style = STATUS_STYLES[status]
        const isLast = i === sorted.length - 1

        return (
          <div key={phase.phase} className="flex gap-4 pb-6 relative">
            {/* Vertical line */}
            {!isLast && (
              <div className="absolute left-[11px] top-8 w-0.5 h-full bg-gray-200" />
            )}

            {/* Dot */}
            <div className={`flex-shrink-0 w-6 h-6 rounded-full ${style.dot} ring-4 mt-1 z-10`} />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-gray-900">
                  {PHASE_LABELS[phase.phase]}
                </h4>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${style.badge}`}>
                  {style.label}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <CalendarDays className="w-4 h-4 text-gray-400" />
                <span>
                  {phase.startDate} ~ {phase.endDate}
                </span>
              </div>

              {phase.activityStartDate && phase.activityEndDate && (
                <div className="text-sm text-gray-500 mb-2">
                  活动时间: {phase.activityStartDate} ~ {phase.activityEndDate}
                </div>
              )}

              {phase.notes && (
                <p className="text-sm text-gray-500 mb-2">{phase.notes}</p>
              )}

              <div className="flex items-center gap-3">
                {phase.registrationUrl && (
                  <a
                    href={phase.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <LinkIcon className="w-4 h-4" />
                    报名链接
                  </a>
                )}
                {phase.announcementUrl && (
                  <a
                    href={phase.announcementUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <FileText className="w-4 h-4" />
                    通知公告
                  </a>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
