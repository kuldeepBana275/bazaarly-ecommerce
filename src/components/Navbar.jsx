import { Link } from 'react-router-dom'
import {
  FiSearch,
  FiUser,
  FiShoppingCart,
  FiTv,
  FiHome,
  FiSmile,
  FiMic,
} from 'react-icons/fi'
import { GiTShirt, GiDress } from 'react-icons/gi'

const Navbar = () => {
  const categories = [
    { name: 'Electronics', icon: <FiTv size={22} />, path: '/products' },
    { name: 'Fashion', icon: <GiTShirt size={22} />, path: '/products' },
    { name: 'Fashion', icon: <GiDress size={22} />, path: '/products' },
    { name: 'Home', icon: <FiHome size={22} />, path: '/products' },
    { name: 'Beauty', icon: <FiSmile size={22} />, path: '/products' },
    { name: 'Monitors', icon: <FiMic size={22} />, path: '/products' },
  ]

  return (
    <header className="w-full bg-white border-b border-gray-200">
      {/* Top Dark Bar */}
      <div className="bg-[#061836] text-white px-4 md:px-10 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="text-xl md:text-2xl font-bold tracking-wider">
          BAZAARLY
        </Link>

        {/* Search Box */}
        <div className="flex items-center w-full sm:w-96 md:w-[440px] bg-white rounded overflow-hidden">
          <input
            type="text"
            placeholder="Search for items..."
            className="w-full px-3 py-1.5 text-sm text-gray-800 outline-none"
          />
          <button
            type="button"
            className="bg-[#1d5fd6] hover:bg-[#164bb0] text-white px-3.5 py-2 flex items-center justify-center cursor-pointer"
          >
            <FiSearch size={16} />
          </button>
        </div>

        {/* Right Links: About/Account & Cart */}
        <div className="flex items-center gap-6 text-sm">
          <Link
            to="/about"
            className="flex items-center gap-1.5 hover:text-gray-300 transition"
          >
            <FiUser size={17} />
            <span>About</span>
          </Link>

          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 hover:text-gray-300 transition"
          >
            <FiShoppingCart size={18} />
            <span>Cart</span>
            <span className=" -top-2 left-3.5 absolute bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              2
            </span>
          </Link>
        </div>
      </div>

      {/* Category Strip */}
      <nav className="bg-[#f4f6f9] px-4 md:px-10 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 overflow-x-auto">
          {categories.map((cat, index) => (
            <Link
              key={index}
              to={cat.path}
              className="flex flex-col items-center gap-1 text-gray-700 hover:text-[#1d5fd6] min-w-[68px] transition"
            >
              {cat.icon}
              <span className="text-xs font-medium">{cat.name}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
