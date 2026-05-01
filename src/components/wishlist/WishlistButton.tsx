import { Heart } from 'lucide-react'
import { useWishlistStore } from '@/store/useWishlistStore'

interface Props {
  schoolId: string
  size?: 'sm' | 'md' | 'lg'
}

export default function WishlistButton({ schoolId, size = 'md' }: Props) {
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(schoolId))
  const addItem = useWishlistStore((s) => s.addItem)
  const removeItem = useWishlistStore((s) => s.removeItem)

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  const btnSizeClasses = {
    sm: 'p-1',
    md: 'p-1.5',
    lg: 'p-2',
  }

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        if (isInWishlist) {
          removeItem(schoolId)
        } else {
          addItem(schoolId)
        }
      }}
      className={`rounded-full transition-all hover:scale-110 ${btnSizeClasses[size]} ${
        isInWishlist
          ? 'text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100'
          : 'text-gray-400 hover:text-red-400 bg-gray-50 hover:bg-red-50'
      }`}
      title={isInWishlist ? '取消关注' : '添加到心愿单'}
    >
      <Heart
        className={`${sizeClasses[size]} transition-all ${isInWishlist ? 'fill-current animate-pulse' : ''}`}
      />
    </button>
  )
}
