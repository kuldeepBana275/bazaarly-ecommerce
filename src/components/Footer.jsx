const Footer = () => {
  return (
    <footer className="bg-[#061836] text-gray-300 px-4 md:px-10 py-6 mt-auto border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs md:text-sm">
        <div>
          <span className="font-bold text-white tracking-wider">BAZAARLY</span>
          <span className="ml-2 text-gray-400">
            © 2026 All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-4 text-gray-400">
          <span>Fast Delivery</span>
          <span>•</span>
          <span>Verified Quality</span>
          <span>•</span>
          <span>support@bazaarly.in</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer