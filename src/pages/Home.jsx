import { Link } from 'react-router-dom'
import { FaStar } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const bestsellerProducts = [
  {
    id: 1,
    title: 'Sonic Wireless Headphones',
    rating: 4,
    reviews: 21,
    price: 2490,
    oldPrice: 3490,
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 2,
    title: "Women's Jacket",
    rating: 5,
    reviews: 20,
    price: 2430,
    oldPrice: 3490,
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 3,
    title: 'Mechanical Keyboard',
    rating: 4,
    reviews: 20,
    price: 2700,
    oldPrice: null,
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=60',
  },
  {
    id: 4,
    title: 'Dual SIM Smartphone',
    rating: 4,
    reviews: 34,
    price: 3400,
    oldPrice: 4100,
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=60',
  },
]

const Home = () => {
  const { addToCart } = useCart()

  return (
    <main className="min-h-screen bg-[#eef2f6] py-6 px-4 md:px-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <section className="relative rounded-lg bg-gradient-to-r from-[#174cc2] to-[#2563eb] text-white p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-3 max-w-md z-10">
            <h1 className="text-2xl md:text-4xl font-bold leading-tight">
              Wireless Headphones
            </h1>
            <p className="text-sm md:text-base text-blue-100">
              Best deals on audio and smartphones
            </p>
            <div className="pt-2">
              <Link
                to="/products"
                className="inline-block bg-white text-[#174cc2] hover:bg-blue-50 font-semibold text-sm px-5 py-2.5 rounded shadow transition"
              >
                Shop Now
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=350&auto=format&fit=crop&q=60"
              alt="Wireless Headphones"
              className="w-32 h-32 md:w-44 md:h-44 object-cover rounded-lg shadow-md"
            />
            <img
              src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=300&auto=format&fit=crop&q=60"
              alt="Smartphone"
              className="w-24 h-36 md:w-32 md:h-48 object-cover rounded-lg shadow-md"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-gray-900">
            Bestseller products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bestsellerProducts.map((item) => {
              const { id, title, img, rating, reviews, price, oldPrice } = item
              return (
                <div
                  key={id}
                  className="bg-white rounded-md border border-gray-200 p-3.5 flex flex-col justify-between shadow-2xs hover:shadow-md transition"
                >
                  <div>
                    <div className="h-36 bg-[#f3f5f8] rounded flex items-center justify-center p-2 mb-3 overflow-hidden">
                      <img
                        src={img}
                        alt={title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <h3 className="text-sm font-semibold text-gray-800 truncate">
                      {title}
                    </h3>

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
                    className="mt-3 w-full text-center bg-[#1d5fd6] hover:bg-[#164bb0] text-white text-xs font-semibold py-2 rounded transition cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Home