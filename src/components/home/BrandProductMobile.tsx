'use client'
import Image from 'next/image'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

interface BrandProduct {
  name: string
  price: string
  img: string
}

interface Props {
  items: BrandProduct[]
}

export default function BrandProductMobile({ items }: Props) {
  const { addItem } = useCart()
  const [animatingId, setAnimatingId] = useState<string | null>(null)

  const handleAddToCart = (item: BrandProduct, index: number) => {
    const itemId = `brand-mobile-${index}`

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
    /* 1. Container: Restored horizontal scroll and specific gap - Show up to 6 products */
    <div className="flex md:hidden overflow-x-auto hide-scrollbar gap-4 pb-4">
      {items.slice(0, 6).map((item, i) => (
        <div
          key={i}
          className="flex flex-col group w-40 flex-shrink-0 border border-outline-variant/20 p-4 rounded-xl hover:border-primary transition-colors cursor-pointer self-stretch bg-white shadow-sm"
        >
          {/* 2. Image: Restored square ratio and 700ms zoom */}
          <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden bg-surface-container-low">
            <Image
              alt={item.name}
              src={item.img}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* 3. Text: Restored bold uppercase style */}
          <div className="flex flex-col flex-1">
            <h4 className="text-[10px] font-bold uppercase tracking-widest mb-2 line-clamp-2 text-on-surface leading-tight">
              {item.name}
            </h4>
            <p className="text-primary font-bold text-[11px] mb-3 mt-auto">{item.price}</p>
          </div>

          {/* 4. Button: Restored Solid Black bar from old design */}
          <button
            onClick={() => handleAddToCart(item, i)}
            className={`mt-auto w-full py-2 bg-on-surface text-white text-[9px] uppercase font-bold tracking-widest active:bg-primary transition-all ${animatingId === `brand-mobile-${i}` ? 'animate-pulse-once' : ''}`}
          >
            Add to Ritual
          </button>
        </div>
      ))}
    </div>
  )
}
