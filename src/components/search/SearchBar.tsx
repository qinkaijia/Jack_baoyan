import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { useFilterStore } from '@/store/useFilterStore'
import { schools } from '@/data/schools'
import { useDebounce } from '@/hooks/useDebounce'
import type { School } from '@/types/school'

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useFilterStore()
  const [inputValue, setInputValue] = useState(searchQuery)
  const [suggestions, setSuggestions] = useState<School[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const debouncedValue = useDebounce(inputValue, 200)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSearchQuery(debouncedValue)
    if (debouncedValue.trim()) {
      const q = debouncedValue.toLowerCase()
      const matched = schools
        .filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.shortName.toLowerCase().includes(q) ||
            s.province.includes(q) ||
            s.city.includes(q)
        )
        .slice(0, 6)
      setSuggestions(matched)
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [debouncedValue, setSearchQuery])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className="relative w-full max-w-lg">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          placeholder="搜索学校名称、省份、城市..."
          className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
        />
        {inputValue && (
          <button
            onClick={() => {
              setInputValue('')
              setSearchQuery('')
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full mt-1 left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-auto">
          {suggestions.map((school) => (
            <button
              key={school.id}
              onClick={() => {
                navigate(`/schools/${school.id}`)
                setShowSuggestions(false)
              }}
              className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                {school.shortName[0]}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">{school.name}</div>
                <div className="text-xs text-gray-500">
                  {school.province} · {school.city}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
