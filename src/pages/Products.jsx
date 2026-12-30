import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaStar } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const allProducts = [
  {
    id: 1,
    title: 'Sonic Wireless Headphones',
    category: 'Electronics',
    rating: 4,
    reviews: 21,
    price: 2490,
    oldPrice: 3490,
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 2,
    title: "Women's Summer Tunic",
    category: 'Fashion',
    rating: 5,
    reviews: 20,
    price: 2430,
    oldPrice: 3490,
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 3,
    title: 'Mechanical Keyboard',
    category: 'Home',
    rating: 4,
    reviews: 20,
    price: 2700,
    oldPrice: null,
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 4,
    title: 'Dual SIM Smartphone',
    category: 'Electronics',
    rating: 4,
    reviews: 34,
    price: 3400,
    oldPrice: 4100,
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 5,
    title: 'Daily Skincare Serum',
    category: 'Beauty',
    rating: 5,
    reviews: 45,
    price: 890,
    oldPrice: 1199,
    img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 6,
    title: 'Studio Condenser Mic',
    category: 'Monitors',
    rating: 4,
    reviews: 18,
    price: 4200,
    oldPrice: 5000,
    img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&auto=format&fit=crop&q=60',
  },
]

const bannerSlides = [
  {
    id: 1,
    title: 'Wireless Headphones',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'Trendy Fashion Picks',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Smart Daily Tech',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&auto=format&fit=crop&q=80',
  },
]

const Products = () => {
  const [slideIndex, setSlideIndex] = useState(0)
  const { addToCart, searchQuery } = useCart()

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) =>
        prev === bannerSlides.length - 1 ? 0 : prev + 1
      )
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  const filteredProducts = allProducts.filter((item) => {
    const q = searchQuery.trim().toLowerCase()
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    )
  })

  return (
    <main className="min-h-screen bg-[#eef2f6] py-8 px-4 md:px-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <section className="relative overflow-hidden rounded-lg bg-gradient-to-r from-[#174cc2] to-[#2563eb] text-white p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-md z-10 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">
              {bannerSlides[slideIndex].title}
            </h2>
            <div>
              <Link
                to="/cart"
                className="inline-block bg-white text-[#174cc2] hover:bg-blue-50 font-semibold text-sm px-5 py-2 rounded shadow transition"
              >
                Go to Cart
              </Link>
            </div>
          </div>

          <div className="w-full md:w-72 h-40 md:h-44 rounded-lg overflow-hidden bg-white/10 border border-white/20 shrink-0">
            <img
              src={bannerSlides[slideIndex].img}
              alt={bannerSlides[slideIndex].title}
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=80'
              }}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center gap-2 md:absolute md:bottom-3 md:left-1/2 md:-translate-x-1/2">
            {bannerSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  slideIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        </section>

        <div className="flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            All Products
          </h1>
          <span className="text-xs md:text-sm text-gray-500">
            {filteredProducts.length} items available
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((item) => {
            const { id, title, category, rating, reviews, price, oldPrice, img } =
              item
            return (
              <div
                key={id}
                className="bg-white rounded-md border border-gray-200 p-4 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="h-40 bg-[#f3f5f8] rounded flex items-center justify-center p-2 mb-3 overflow-hidden">
                    <img
                      src={img}
                      alt={title}
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src =
                          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=60'
                      }}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <span className="text-[11px] font-medium text-[#1d5fd6] bg-blue-50 px-2 py-0.5 rounded">
                    {category}
                  </span>

                  <h2 className="text-sm font-semibold text-gray-800 mt-2 truncate">
                    {title}
                  </h2>

                  <div className="flex items-center gap-1 mt-1 text-xs">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <FaStar
                          key={idx}
                          className={
                            idx < rating ? 'text-amber-400' : 'text-gray-300'
                          }
                        />
                      ))}
                    </div>
                    <span className="text-gray-500">({reviews})</span>
                  </div>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-sm font-bold text-gray-900">
                      ₹{price.toLocaleString('en-IN')}
                    </span>
                    {oldPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        ₹{oldPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="mt-4 w-full text-center bg-[#1d5fd6] hover:bg-[#164bb0] text-white text-xs font-semibold py-2 rounded transition cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}

export default Products