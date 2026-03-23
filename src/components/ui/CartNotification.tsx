'use client'

import React from 'react'
import { useCart } from '@/context/CartContext'

const CartNotification: React.FC = () => {
  const { showNotification, notificationMessage } = useCart()

  if (!showNotification) return null

  return (
    <div className="fixed top-20 right-4 z-50 animate-slideIn">
      <div className="bg-primary text-on-primary px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 max-w-sm">
        <span className="material-symbols-outlined animate-bounce">check_circle</span>
        <span className="font-medium">{notificationMessage}</span>
        <span className="material-symbols-outlined ml-2">shopping_cart</span>
      </div>
    </div>
  )
}

export default CartNotification
