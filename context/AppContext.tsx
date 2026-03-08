"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export interface Product {
  id: number
  title: string
  description: string
  price: number
  thumbnail: string
  rating?: number
  stock?: number
  category?: string  
  brand?: string 
  discountPercentage?: number    
}

export interface CartItem extends Product {
  qty: number
}

interface UserState {
  loggedIn: boolean
  name: string
}

interface AppContextValue {
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void
  totalPrice: number
  clearCart: () => void 
  user: UserState
  login: (name: string) => void
  logout: () => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [user, setUser] = useState<UserState>({ loggedIn: false, name: "" })
  const [isHydrated, setIsHydrated] = useState(false)

  // ✅ FIXED: clearCart MOVED INSIDE AppProvider - NOW setCart WORKS!
  const clearCart = () => {
    setCart([])
    localStorage.removeItem("cart")
    console.log("🛒 Cart cleared!")
  }

  // ✅ Load from localStorage IMMEDIATELY on mount
  useEffect(() => {
    if (typeof window === "undefined") return
    
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      try {
        const parsedCart: CartItem[] = JSON.parse(savedCart)
        setCart(parsedCart)
        console.log("✅ Cart restored from localStorage:", parsedCart)
      } catch (e) {
        console.error("Failed to parse cart:", e)
      }
    }
    setIsHydrated(true)
  }, [])

  // ✅ Save to localStorage on every cart change
  useEffect(() => {
    if (typeof window === "undefined" || !isHydrated) return
    localStorage.setItem("cart", JSON.stringify(cart))
    console.log("💾 Cart saved to localStorage:", cart)
  }, [cart, isHydrated])

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id)
      if (exist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const newCart = prev.filter((item) => item.id !== id)
      return newCart
    })
  }

  const login = (name: string) => setUser({ loggedIn: true, name })
  const logout = () => setUser({ loggedIn: false, name: "" })

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  const value: AppContextValue = {
    cart,
    addToCart,
    removeFromCart,
    totalPrice,
    user,
    clearCart,  // ✅ NOW WORKS PERFECTLY
    login,
    logout,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider")
  }
  return context
}
