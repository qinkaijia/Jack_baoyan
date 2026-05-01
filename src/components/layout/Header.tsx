import { NavLink } from 'react-router-dom'
import { GraduationCap, Heart } from 'lucide-react'
import WishlistBadge from '@/components/wishlist/WishlistBadge'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-primary-700 hover:text-primary-600 transition-colors">
          <GraduationCap className="w-7 h-7" />
          <span className="text-xl font-bold tracking-tight">2027保研信息平台</span>
        </NavLink>
        <nav className="flex items-center gap-6">
          <NavLink
            to="/schools"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-primary-600 ${
                isActive ? 'text-primary-600' : 'text-gray-600'
              }`
            }
          >
            浏览学校
          </NavLink>
          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-accent-500 flex items-center gap-1.5 ${
                isActive ? 'text-accent-500' : 'text-gray-600'
              }`
            }
          >
            <Heart className="w-4 h-4" />
            心愿单
            <WishlistBadge />
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
