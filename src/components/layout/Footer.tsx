export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-gray-500">
        <p>2027保研信息平台 &copy; {new Date().getFullYear()}</p>
        <p className="mt-1">
          数据仅供参考，具体信息请以各高校研究生院官方通知为准
        </p>
      </div>
    </footer>
  )
}
