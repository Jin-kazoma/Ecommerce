// import { createContext, useContext, useState, useEffect } from 'react'

// const CartContext = createContext()

// export function CartProvider({ children }) {
//   const [cartItems, setCartItems] = useState(() => {
//     try {
//       return (JSON.parse(localStorage.getItem('cart')) || []).filter((item) => item.variantId)
//       // return JSON.parse(localStorage.getItem('cart')) || []
//     } catch {
//       return []
//     }
//   })
//   const [isOpen, setIsOpen] = useState(false)
//   const [justAdded, setJustAdded] = useState(false)

//   useEffect(() => {
//     localStorage.setItem('cart', JSON.stringify(cartItems))
//   }, [cartItems])

//   const openCart = () => {
//     setJustAdded(false)
//     setIsOpen(true)
//   }

//    const addToCart = (product, color, quantity = 1, variant) => {
//     const v = variant || { ram: product.ram, storage: product.storage, price: product.price }
    
//     // Handle both old mock format and API variant fields
//     const ram = v.ram ?? v.ram_gb
//     const storage = v.storage ?? v.storage_gb
//     const price = v.price ?? product.base_price ?? product.price ?? 0
//     const key = `${product.id}-${color}-${ram}-${storage}`

//     setCartItems((prev) => {
//       const existing = prev.find((item) => item.key === key)
//       if (existing) {
//         return prev.map((item) =>
//           item.key === key ? { ...item, quantity: item.quantity + quantity } : item
//         )
//       }
//       return [
//         ...prev,
//         {
//           key,
//           id: product.id,
//           name: product.name,
//           price: price,
//           image: product.image || '',
//           color,
//           variantLabel: `${ram}GB / ${storage}GB`,
//           quantity,
//           romType: product.romType ?? product.rom_type ?? '',
//         },
//       ]
//     })
//     setJustAdded(true)
//     setIsOpen(true)
//   }

//   const removeFromCart = (key) =>
//     setCartItems((prev) => prev.filter((item) => item.key !== key))

//   const updateQuantity = (key, quantity) => {
//     if (quantity < 1) return
//     setCartItems((prev) =>
//       prev.map((item) => (item.key === key ? { ...item, quantity } : item))
//     )
//   }

//   const clearCart = () => setCartItems([])

//   const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
//   const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

//   return (
//     <CartContext.Provider
//       value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount, isOpen, setIsOpen, justAdded, openCart }}
//     >
//       {children}
//     </CartContext.Provider>
//   )
// }

// export const useCart = () => useContext(CartContext)


import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      // FIX A: Filter out old items missing the variantId
      return (JSON.parse(localStorage.getItem('cart')) || []).filter((item) => item.variantId)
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
    
    // Handle both old mock format and API variant fields
    const ram = v.ram ?? v.ram_gb
    const storage = v.storage ?? v.storage_gb
    const price = v.price ?? product.base_price ?? product.price ?? 0
    const key = `${product.id}-${color}-${ram}-${storage}`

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
          key,
          id: product.id,
          name: product.name,
          price: price,
          image: product.image || '',
          color,
          variantLabel: `${ram}GB / ${storage}GB`,
          quantity,
          variantId: v.variant_id ?? null, // FIX B: Added variantId
          romType: product.romType ?? product.rom_type ?? '',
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