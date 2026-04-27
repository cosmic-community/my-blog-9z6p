export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">📝</span>
            <span className="text-xl font-bold text-white">My Blog</span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} My Blog. Crafted with care.
          </p>
        </div>
      </div>
    </footer>
  )
}