import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Download, Upload, Trash2, MapPin, GripVertical, GraduationCap, ChevronUp, ChevronDown } from 'lucide-react'
import { useWishlistStore } from '@/store/useWishlistStore'
import { schools } from '@/data/schools'
import { PHASE_LABELS } from '@/types/school'
import type { PhaseType } from '@/types/school'
import type { WishlistItem } from '@/types/wishlist'

export default function WishlistPage() {
  const { items, removeItem, updateItem, reorderItems } = useWishlistStore()
  const [editingNote, setEditingNote] = useState<string | null>(null)
  const [noteValue, setNoteValue] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const wishlistSchools = items
    .map((item) => {
      const school = schools.find((s) => s.id === item.schoolId)
      return { item, school }
    })
    .filter((x) => x.school !== undefined)
    .map((x) => ({ item: x.item, school: x.school! }))

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'baoyan-wishlist.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string) as WishlistItem[]
        if (Array.isArray(data)) {
          data.forEach((item) => {
            if (!useWishlistStore.getState().isInWishlist(item.schoolId)) {
              useWishlistStore.getState().addItem(item.schoolId)
              if (item.note) {
                useWishlistStore.getState().updateItem(item.schoolId, { note: item.note })
              }
              if (item.priority) {
                useWishlistStore.getState().updateItem(item.schoolId, { priority: item.priority })
              }
              if (item.targetPhase) {
                useWishlistStore.getState().updateItem(item.schoolId, { targetPhase: item.targetPhase })
              }
            }
          })
        }
      } catch {
        alert('导入失败，请检查文件格式')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1
    if (target < 0 || target >= wishlistSchools.length) return
    reorderItems(index, target)
  }

  if (wishlistSchools.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Heart className="w-20 h-20 text-gray-300 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">还没有心仪学校</h2>
        <p className="text-gray-500 mb-8">浏览学校并将感兴趣的学校添加到心愿单</p>
        <Link
          to="/schools"
          className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
        >
          <GraduationCap className="w-5 h-5" />
          去浏览学校
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">我的心愿单</h1>
          <p className="text-sm text-gray-500 mt-1">
            共 {wishlistSchools.length} 所心仪学校
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            导出
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Upload className="w-4 h-4" />
            导入
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </div>
      </div>

      <div className="space-y-3">
        {wishlistSchools.map(({ item, school }, index) => (
          <div
            key={item.schoolId}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-4 group hover:shadow-md transition-shadow"
          >
            {/* Drag handle / Reorder buttons */}
            <div className="flex flex-col items-center gap-0.5">
              <button
                onClick={() => moveItem(index, 'up')}
                disabled={index === 0}
                className="text-gray-300 hover:text-gray-500 disabled:opacity-30"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <GripVertical className="w-4 h-4 text-gray-300" />
              <button
                onClick={() => moveItem(index, 'down')}
                disabled={index === wishlistSchools.length - 1}
                className="text-gray-300 hover:text-gray-500 disabled:opacity-30"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* School info */}
            <Link
              to={`/schools/${school.id}`}
              className="flex-1 flex items-center gap-4 min-w-0"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-700 font-bold flex-shrink-0">
                {school.shortName[0]}
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                  {school.name}
                </h3>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  {school.province} · {school.city}
                </div>
              </div>
            </Link>

            {/* Priority */}
            <div className="flex items-center gap-0.5">
              {([1, 2, 3] as const).map((p) => (
                <button
                  key={p}
                  onClick={() =>
                    updateItem(item.schoolId, { priority: item.priority === p ? undefined : p })
                  }
                  className={`text-lg transition-colors ${
                    p <= (item.priority || 0)
                      ? 'text-amber-500'
                      : 'text-gray-300 hover:text-amber-400'
                  }`}
                  title={`优先级 ${p}`}
                >
                  ★
                </button>
              ))}
            </div>

            {/* Target Phase */}
            <select
              value={item.targetPhase || ''}
              onChange={(e) =>
                updateItem(item.schoolId, {
                  targetPhase: e.target.value ? (e.target.value as PhaseType) : undefined,
                })
              }
              className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-700"
            >
              <option value="">选择阶段</option>
              {Object.entries(PHASE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>

            {/* Note */}
            <div className="w-32">
              {editingNote === item.schoolId ? (
                <input
                  type="text"
                  value={noteValue}
                  onChange={(e) => setNoteValue(e.target.value)}
                  onBlur={() => {
                    if (noteValue.trim()) {
                      updateItem(item.schoolId, { note: noteValue.trim() })
                    } else {
                      updateItem(item.schoolId, { note: undefined })
                    }
                    setEditingNote(null)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (noteValue.trim()) {
                        updateItem(item.schoolId, { note: noteValue.trim() })
                      } else {
                        updateItem(item.schoolId, { note: undefined })
                      }
                      setEditingNote(null)
                    }
                  }}
                  autoFocus
                  placeholder="添加备注..."
                  className="w-full text-xs border border-primary-300 rounded-lg px-2 py-1.5 focus:outline-none"
                />
              ) : (
                <button
                  onClick={() => {
                    setEditingNote(item.schoolId)
                    setNoteValue(item.note || '')
                  }}
                  className="w-full text-xs text-left px-2 py-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors truncate block"
                >
                  {item.note || '添加备注...'}
                </button>
              )}
            </div>

            {/* Delete */}
            <button
              onClick={() => removeItem(item.schoolId)}
              className="text-gray-300 hover:text-red-500 transition-colors p-1"
              title="移除"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
