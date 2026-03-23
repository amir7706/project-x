'use client'
import { useState } from 'react'
import FutureProductCard from './FutureProductCard'

// 1. Updated Interface: Added '?' to make fields optional and added [key: string]: any
// This tells TypeScript: "It must have brand/name/price, but anything else is okay too."
export interface FutureCardItem {
  brand: string
  name: string
  price: string
  imageUrl: string
  rating: string
  badge?: string | null
  badgeBg?: string
  originalPrice?: string | null
  [key: string]: any // This line allows extra fields like 'originalPrice' without errors
}

export interface FutureCardTab {
  label: string
  items: FutureCardItem[]
}

export interface FutureCardsProps {
  sectionTitle: string
  mainTitle: string
  tabs: FutureCardTab[]
}

export default function FutureCards({ sectionTitle, mainTitle, tabs }: FutureCardsProps) {
  // Safe check to ensure tabs[0] exists before accessing label
  const [activeTab, setActiveTab] = useState(tabs && tabs.length > 0 ? tabs[0].label : '')

  const activeItems = tabs?.find((t) => t.label === activeTab)?.items || []

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 md:py-16 md:bg-white md:rounded-3xl mb-6 md:mb-12">
      <div className="flex justify-between items-end mb-6 md:mb-10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2 block">
            {sectionTitle}
          </span>
          <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary italic">
            {mainTitle}
          </h2>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:flex gap-2">
          {tabs?.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors ${
                activeTab === tab.label
                  ? 'bg-primary/10 text-primary'
                  : 'text-secondary hover:bg-surface-container'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="md:hidden text-[10px] font-label uppercase tracking-widest text-primary-container border-b border-primary-container pb-1">
          View All
        </span>
      </div>

      {/* --- PRODUCT GRIDS --- */}

      {/* Mobile: 2 columns (2 products per screen) - Limit to 8 products */}
      <div className="md:hidden grid grid-cols-2 gap-x-4 gap-y-8 pb-6">
        {activeItems.slice(0, 8).map((p, i) => (
          <FutureProductCard key={i + '-mob'} {...p} badge={p.badge || undefined} />
        ))}
      </div>

      {/* Desktop: 5 columns (Shows 2 rows if you have 10 products) */}
      <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12">
        {activeItems.map((p, i) => (
          <FutureProductCard key={i + '-desk'} {...p} badge={p.badge || undefined} />
        ))}
      </div>

      <div className="hidden md:block text-center mt-12">
        <button className="border border-outline-variant text-secondary px-10 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:border-primary hover:text-primary transition-all">
          View All Products
        </button>
      </div>
    </section>
  )
}
