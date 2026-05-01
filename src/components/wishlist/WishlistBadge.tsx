import { useWishlistStore } from '@/store/useWishlistStore'

export default function WishlistBadge() {
  const count = useWishlistStore((s) => s.items.length)

  if (count === 0) return null

  return (
    <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-accent-500 rounded-full">
      {count}
    </span>
  )
}
