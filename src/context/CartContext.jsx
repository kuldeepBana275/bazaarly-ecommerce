import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

const defaultItems = [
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
    price: 2430,
    qty: 1,
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop&q=60',
  },
]

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(defaultItems)
  const [searchQuery, setSearchQuery] = useState('')

  const addToCart = (product) => {
    const cleanPrice =
      typeof product.price === 'string'
        ? Number(product.price.replace(/[^\d]/g, ''))
        : product.price

    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        const updated = prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
        console.log(`Updated qty for: ${product.title}`, updated)
        return updated
      }
      const next = [...prev, { ...product, price: cleanPrice, qty: 1 }]
      console.log(`Added to cart: ${product.title}`, next)
      return next
    })
  }

  const updateQty = (id, delta) => {
    setCartItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
      console.log(`Qty changed for id ${id}`, updated)
      return updated
    })
  }

  const removeItem = (id) => {
    setCartItems((prev) => {
      const filtered = prev.filter((item) => item.id !== id)
      console.log(`Removed item id ${id}`, filtered)
      return filtered
    })
  }

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQty,
        removeItem,
        totalCount,
        totalAmount,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)