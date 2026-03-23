'use client'
import Image from 'next/image'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

export interface EditorialMobileItem {
  id: string
  name: string
  description: string
  imgUrl: string
  buttonText: string
}

export interface SeasonalGridItem {
  id: string
  label: string
  name: string
  price: string
  imgUrl: string
}

export interface SeasonalEditCardsProps {
  eyebrow: string
  title: string
  description: string
  browseButtonText?: string
  browseButtonLink?: string
  mobileItems: EditorialMobileItem[] // Kept in interface for compatibility, though not rendered
  desktopItems: SeasonalGridItem[]
}

export default function SeasonalEditCards({
  eyebrow,
  title,
  description,
  browseButtonText = 'Browse Collection',
  browseButtonLink = '/shop',
  desktopItems,
}: SeasonalEditCardsProps) {
  const { addItem } = useCart()
  const [animatingId, setAnimatingId] = useState<string | null>(null)

  const handleAddToCart = (item: SeasonalGridItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imgUrl,
    })

    // Trigger button animation
    setAnimatingId(item.id)
    setTimeout(() => setAnimatingId(null), 300)
  }
  return (
    <section className="bg-surface-container-low py-12 md:py-20 mb-8 md:mb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* ── HEADER ── */}
        <div className="text-center md:text-left md:flex md:justify-between md:items-end mb-10 md:mb-12">
          <div className="mb-6 md:mb-0">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2 block">
              {eyebrow}
            </span>
            <h2 className="text-4xl font-headline font-bold italic text-primary">{title}</h2>
            <p className="hidden md:block text-secondary text-sm mt-4 max-w-md">{description}</p>
          </div>
          <button
            onClick={() => (window.location.href = browseButtonLink)}
            className="hidden md:inline text-on-surface font-bold text-[10px] uppercase tracking-widest border-b border-primary pb-1"
          >
            {browseButtonText}
          </button>
        </div>

        {/* ── MOBILE PRODUCT GRID (New Design) ── */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {desktopItems.map((item: SeasonalGridItem) => (
            <div
              key={item.id}
              className="bg-white p-3 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex flex-col"
            >
              <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-surface-container">
                <Image alt={item.name} src={item.imgUrl} fill className="object-cover" />
              </div>
              <p className="text-[8px] font-bold tracking-widest text-primary uppercase mb-1">
                {item.label}
              </p>
              <h4 className="font-headline font-semibold text-[13px] leading-tight mb-3 line-clamp-2 h-8">
                {item.name}
              </h4>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-on-surface text-sm">{item.price}</span>
                <button
                  onClick={() => handleAddToCart(item)}
                  className={`w-7 h-7 rounded-full border border-outline-variant flex items-center justify-center active:bg-primary active:text-white transition-colors ${animatingId === item.id ? 'animate-pulse-once' : ''}`}
                >
                  <span className="material-symbols-outlined text-[14px]">add</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ── DESKTOP PRODUCT GRID ── */}
        <div className="hidden md:grid grid-cols-2 md:grid-cols-4 gap-8">
          {desktopItems.map((item: SeasonalGridItem) => (
            <div
              key={item.id}
              className="group relative bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-surface-container">
                <Image
                  alt={item.name}
                  src={item.imgUrl}
                  fill
                  className="object-cover group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <p className="text-[9px] font-bold tracking-widest text-primary uppercase mb-1">
                {item.label}
              </p>
              <h4 className="font-headline font-semibold text-sm mb-2 line-clamp-2">{item.name}</h4>
              <div className="flex items-center justify-between">
                <span className="font-bold text-on-surface">{item.price}</span>
                <button
                  onClick={() => handleAddToCart(item)}
                  className={`w-8 h-8 rounded-full border border-outline-variant hover:bg-primary hover:text-white transition-all flex items-center justify-center ${animatingId === item.id ? 'animate-pulse-once' : ''}`}
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
