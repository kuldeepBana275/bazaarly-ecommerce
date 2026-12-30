import { Link, useNavigate } from 'react-router-dom'
import { FiSearch, FiShoppingCart } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { totalCount, searchQuery, setSearchQuery } = useCart()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    console.log(`Searching for: ${searchQuery}`)
    navigate('/products')
  }

  return (
    <header className="w-full bg-[#061836] text-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-xl md:text-2xl font-bold tracking-wider">
          BAZAARLY
        </Link>

        <form
          onSubmit={handleSearch}
          className="flex items-center w-full sm:w-80 md:w-96 bg-white rounded overflow-hidden order-3 sm:order-2"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for items..."
            className="w-full px-3 py-1.5 text-sm text-gray-800 outline-none"
          />
          <button
            type="submit"
            className="bg-[#1d5fd6] hover:bg-[#164bb0] text-white px-3.5 py-2 flex items-center justify-center cursor-pointer"
          >
            <FiSearch size={16} />
          </button>
        </form>

        <nav className="flex items-center gap-5 md:gap-6 text-sm font-medium order-2 sm:order-3">
          <Link to="/" className="hover:text-blue-300 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-300 transition">
            About Us
          </Link>
          <Link to="/products" className="hover:text-blue-300 transition">
            Products
          </Link>
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 hover:text-blue-300 transition"
          >
            <FiShoppingCart size={18} />
            <span>Cart</span>
            <span className="-top-2 left-3.5 absolute bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {totalCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar