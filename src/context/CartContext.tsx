'use client'

import React, { createContext, useContext, useState, useRef, ReactNode } from 'react'

export interface CartItem {
  id: string
  name: string
  price: string
  brand?: string
  imageUrl?: string
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  showNotification: boolean
  notificationMessage: string
  triggerAddNotification: (message: string) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([])
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const notificationTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const addItem = (itemData: Omit<CartItem, 'quantity'>) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === itemData.id)

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === itemData.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      } else {
        return [...prevItems, { ...itemData, quantity: 1 }]
      }
    })

    triggerAddNotification(`${itemData.name} added to cart!`)
  }

  const removeItem = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }

    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity } : item)),
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const triggerAddNotification = (message: string) => {
    // Clear any existing timeout
    if (notificationTimeoutRef.current) {
      clearTimeout(notificationTimeoutRef.current)
    }

    setNotificationMessage(message)
    setShowNotification(true)

    // Auto-hide notification after 3 seconds
    notificationTimeoutRef.current = setTimeout(() => {
      setShowNotification(false)
      notificationTimeoutRef.current = null
    }, 3000)
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        showNotification,
        notificationMessage,
        triggerAddNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
