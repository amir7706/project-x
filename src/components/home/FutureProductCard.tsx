'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

export interface FutureProductCardProps {
  brand: string
  name: string
  price: string
  originalPrice?: string | null
  badge?: string | null
  badgeBg?: string
  imageUrl: string
  rating?: string
  className?: string
  id?: string // Added for cart functionality
}

export default function FutureProductCard({
  brand,
  name,
  price,
  originalPrice,
  badge,
  badgeBg = 'bg-primary text-on-primary',
  imageUrl,
  rating,
  className = '',
  id,
}: FutureProductCardProps) {
  const { addItem } = useCart()
  const [isAnimating, setIsAnimating] = useState(false)

  const handleAddToCart = () => {
    // Generate a unique ID if not provided
    const itemId = id || `${brand}-${name}`.replace(/\s+/g, '-').toLowerCase()

    addItem({
      id: itemId,
      name,
      price,
      brand,
      imageUrl,
    })

    // Trigger button animation
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)
  }
  return (
    <div
      className={`group product-card-shadow bg-white p-3 rounded-xl border border-outline-variant/10 flex flex-col h-full ${className}`}
    >
      <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-surface-container-low">
        <Image
          alt={name}
          src={imageUrl}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {badge && (
          <div
            className={`absolute top-2 left-2 ${badgeBg} text-white text-[8px] font-bold px-2 py-1 uppercase tracking-widest rounded-sm`}
          >
            {badge}
          </div>
        )}
        <button className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="material-symbols-outlined text-lg text-primary">favorite</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col">
        <p className="text-[8px] uppercase tracking-[0.2em] text-secondary mb-1">{brand}</p>
        <h4 className="font-headline font-semibold text-sm text-on-surface line-clamp-2 mb-1">
          {name}
        </h4>

        {rating && (
          <div className="flex items-center gap-1 mb-3">
            <span
              className="material-symbols-outlined text-[10px] text-primary-container"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="text-[10px] text-secondary">{rating}</span>
          </div>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-body font-bold text-primary">{price}</span>
            {originalPrice && (
              <span className="text-[10px] text-outline-variant line-through">{originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className={`bg-primary hover:opacity-90 text-white w-8 h-8 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${isAnimating ? 'animate-pulse-once' : ''}`}
          >
            <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
          </button>
        </div>
      </div>
    </div>
  )
}
