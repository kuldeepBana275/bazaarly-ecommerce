import { useState } from 'react'
import { Link } from 'react-router-dom'

const initialCart = [
  {
    id: 1,
    title: 'Sonic Wireless Headphones',
    price: 2490,
    qty: 1,
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=60',
  },
    {
    id: 2,
    title: "Women's Summer Tunic",
    category: 'Fashion',
    rating: 5,
    reviews: 20,
    price: '₹2,430',
    oldPrice: '₹3,490',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop&q=60',
  },

]

const Cart = () => {
  const [items, setItems] = useState(initialCart)

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    )
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  return (
    <main className="min-h-screen bg-[#eef2f6] py-8 px-4 md:px-10">
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
          Shopping Cart
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-10 space-y-4">
            <p className="text-gray-500 text-sm">Aapka cart abhi khaali hai.</p>
            <Link
              to="/products"
              className="inline-block bg-[#1d5fd6] text-white text-sm font-semibold px-5 py-2.5 rounded"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-16 h-16 object-contain bg-[#f3f5f8] rounded p-1"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-gray-800">
                      {item.title}
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      ₹{item.price.toLocaleString('en-IN')} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="flex items-center border border-gray-300 rounded">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="px-2.5 py-1 text-sm font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-semibold">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="px-2.5 py-1 text-sm font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <p className="text-sm font-bold text-gray-900 w-20 text-right">
                    ₹{(item.price * item.qty).toLocaleString('en-IN')}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-xs text-red-600 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-sm text-gray-600">Total Amount: </span>
                <span className="text-lg font-bold text-[#061836]">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                type="button"
                className="bg-[#1d5fd6] hover:bg-[#164bb0] text-white text-sm font-semibold px-6 py-2.5 rounded transition cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
