import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart')) || []
    } catch {
      return []
    }
  })
  const [isOpen, setIsOpen] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems))
  }, [cartItems])

  const openCart = () => {
    setJustAdded(false)
    setIsOpen(true)
  }

  const addToCart = (product, color, quantity = 1, variant) => {
    const v = variant || { ram: product.ram, storage: product.storage, price: product.price }
    const key = `${product.id}-${color}-${v.ram}-${v.storage}`

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [
        ...prev,
        {
          key, id: product.id, name: product.name, price: v.price, image: product.image,
          color, variantLabel: `${v.ram}GB / ${v.storage}GB`, quantity,
          romType: product.romType,
        },
      ]
    })
    setJustAdded(true)
    setIsOpen(true)
  }

  const removeFromCart = (key) =>
    setCartItems((prev) => prev.filter((item) => item.key !== key))

  const updateQuantity = (key, quantity) => {
    if (quantity < 1) return
    setCartItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    )
  }

  const clearCart = () => setCartItems([])

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount, isOpen, setIsOpen, justAdded, openCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)