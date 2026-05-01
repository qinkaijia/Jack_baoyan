export type SchoolTag =
  | '985'
  | '211'
  | '双一流'
  | 'C9'
  | '华东五校'
  | '国防七子'
  | '建筑老八校'
  | '两电一邮'
  | '综合类'
  | '理工类'
  | '师范类'
  | '医药类'
  | '农林类'
  | '财经类'
  | '政法类'
  | '语言类'
  | '艺术类'
  | '体育类'
  | '军事类'

export type PhaseType =
  | 'summer_camp'
  | 'pre_admission'
  | 'formal_admission'
  | 'september_admission'

export type PhaseStatus = 'upcoming' | 'open' | 'closed'

export interface PhaseInfo {
  phase: PhaseType
  startDate: string
  endDate: string
  activityStartDate?: string
  activityEndDate?: string
  registrationUrl?: string
  announcementUrl?: string
  notes?: string
  status?: PhaseStatus
}

export interface Department {
  name: string
  majors: string[]
  phases?: PhaseInfo[]
  contact?: string
}

export interface HistoricalData {
  year: number
  totalAdmitted: number
  notes?: string
}

export interface School {
  id: string
  name: string
  shortName: string
  englishName?: string
  logo: string
  province: string
  city: string
  tags: SchoolTag[]
  website: string
  graduateWebsite?: string
  description: string
  phases: PhaseInfo[]
  departments?: Department[]
  summary2027?: string
  historicalData?: HistoricalData[]
  lastUpdated: string
}

export const PHASE_LABELS: Record<PhaseType, string> = {
  summer_camp: '夏令营',
  pre_admission: '预推免',
  formal_admission: '正式推免',
  september_admission: '九推',
}

export const PROVINCES = [
  '北京', '天津', '上海', '重庆',
  '河北', '山西', '辽宁', '吉林', '黑龙江',
  '江苏', '浙江', '安徽', '福建', '江西', '山东',
  '河南', '湖北', '湖南', '广东', '海南',
  '四川', '贵州', '云南', '陕西', '甘肃', '青海',
  '广西', '内蒙古', '西藏', '宁夏', '新疆',
]

export const TAG_LABELS: Record<SchoolTag, string> = {
  '985': '985',
  '211': '211',
  '双一流': '双一流',
  'C9': 'C9',
  '华东五校': '华东五校',
  '国防七子': '国防七子',
  '建筑老八校': '建筑老八校',
  '两电一邮': '两电一邮',
  '综合类': '综合类',
  '理工类': '理工类',
  '师范类': '师范类',
  '医药类': '医药类',
  '农林类': '农林类',
  '财经类': '财经类',
  '政法类': '政法类',
  '语言类': '语言类',
  '艺术类': '艺术类',
  '体育类': '体育类',
  '军事类': '军事类',
}

export const TAG_COLORS: Record<SchoolTag, string> = {
  '985': 'bg-red-100 text-red-700',
  '211': 'bg-orange-100 text-orange-700',
  '双一流': 'bg-amber-100 text-amber-700',
  'C9': 'bg-purple-100 text-purple-700',
  '华东五校': 'bg-violet-100 text-violet-700',
  '国防七子': 'bg-green-100 text-green-700',
  '建筑老八校': 'bg-teal-100 text-teal-700',
  '两电一邮': 'bg-cyan-100 text-cyan-700',
  '综合类': 'bg-blue-100 text-blue-700',
  '理工类': 'bg-sky-100 text-sky-700',
  '师范类': 'bg-indigo-100 text-indigo-700',
  '医药类': 'bg-rose-100 text-rose-700',
  '农林类': 'bg-emerald-100 text-emerald-700',
  '财经类': 'bg-yellow-100 text-yellow-700',
  '政法类': 'bg-slate-100 text-slate-700',
  '语言类': 'bg-pink-100 text-pink-700',
  '艺术类': 'bg-fuchsia-100 text-fuchsia-700',
  '体育类': 'bg-lime-100 text-lime-700',
  '军事类': 'bg-stone-100 text-stone-700',
}
