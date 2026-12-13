import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-[#061836] text-gray-300 px-4 md:px-10 py-8 mt-auto">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm">
        <div>
          <span className="font-bold text-white tracking-wider">BAZAARLY</span>
          <span className="ml-2 text-gray-400">
            © 2026 All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-white transition">
            About Us
          </Link>
          <Link to="/products" className="hover:text-white transition">
            Products
          </Link>
          <Link to="/cart" className="hover:text-white transition">
            Cart
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
