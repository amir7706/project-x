'use client'
import Image from 'next/image'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

export default function BrandProductDesktop({ items }: { items: any[] }) {
  const { addItem } = useCart()
  const [animatingId, setAnimatingId] = useState<string | null>(null)

  const handleAddToCart = (item: any, index: number) => {
    const itemId = `brand-desktop-${index}`

    addItem({
      id: itemId,
      name: item.name,
      price: item.price,
      imageUrl: item.img,
    })

    // Trigger button animation
    setAnimatingId(itemId)
    setTimeout(() => setAnimatingId(null), 300)
  }
  return (
    <div className="hidden md:grid grid-cols-2 gap-4">
      {items.slice(0, 4).map((item, i) => (
        <div
          key={i}
          className="flex flex-col group border border-outline-variant/20 p-4 rounded-xl hover:border-primary transition-colors cursor-pointer self-stretch"
        >
          <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden bg-surface-container-low">
            <Image
              alt={item.name}
              src={item.img}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="flex flex-col flex-1">
            {/* NAME: Bold, Uppercase, NOT Italic */}
            <h4 className="text-[11px] font-bold uppercase tracking-widest mb-2 line-clamp-2 text-on-surface">
              {item.name}
            </h4>

            {/* PRICE: Bold, NOT Italic */}
            <p className="text-primary font-bold text-xs mb-3 mt-auto">{item.price}</p>
          </div>

          <button
            onClick={() => handleAddToCart(item, i)}
            className={`mt-auto w-full py-2 bg-on-surface text-white text-[9px] uppercase font-bold tracking-widest hover:bg-primary transition-all ${animatingId === `brand-desktop-${i}` ? 'animate-pulse-once' : ''}`}
          >
            Add to Ritual
          </button>
        </div>
      ))}
    </div>
  )
}
