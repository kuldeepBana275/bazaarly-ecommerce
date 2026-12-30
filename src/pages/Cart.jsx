import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cartItems, updateQty, removeItem, totalAmount } = useCart()

  return (
    <main className="min-h-screen bg-[#eef2f6] py-8 px-4 md:px-10">
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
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
            {cartItems.map(({ id, title, price, qty, img }) => (
              <div
                key={id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={img}
                    alt={title}
                    className="w-16 h-16 object-contain bg-[#f3f5f8] rounded p-1"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-gray-800">
                      {title}
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      ₹{price.toLocaleString('en-IN')} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="flex items-center border border-gray-300 rounded">
                    <button
                      type="button"
                      onClick={() => updateQty(id, -1)}
                      className="px-2.5 py-1 text-sm font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-semibold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(id, 1)}
                      className="px-2.5 py-1 text-sm font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <p className="text-sm font-bold text-gray-900 w-20 text-right">
                    ₹{(price * qty).toLocaleString('en-IN')}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(id)}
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
                onClick={() => console.log('Checkout clicked', cartItems, totalAmount)}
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