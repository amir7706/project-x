import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface DesktopHeroProps {
  data?: {
    showDesktopHero?: boolean | null
    mainHero?: {
      image?: any
      badge?: string | null
      badgeColor?: string | null
      headline?: string | null
      headlineColor?: string | null
      overlay?: string | null
      buttonText?: string | null
      link?: string | null
    } | null
    rightCard1?: {
      image?: any
      eyebrow?: string | null
      headline?: string | null
      overlay?: string | null
      link?: string | null
    } | null
    rightCard2?: {
      image?: any
      eyebrow?: string | null
      headline?: string | null
      overlay?: string | null
      link?: string | null
    } | null
  } | null
}

export default function DesktopHero({ data }: DesktopHeroProps) {
  // Don't render if disabled
  if (!data || data.showDesktopHero === false) {
    return null
  }

  const mainHero = data?.mainHero || {}
  const card1 = data?.rightCard1 || {}
  const card2 = data?.rightCard2 || {}

  const getImageUrl = (img: any) => {
    if (!img) return ''
    if (typeof img === 'string') return img
    return img.url?.replace(/^http:\/\/[^/]+/, '') || ''
  }

  // Determine overlay class - use value from admin, fallback to default from config
  const getOverlayClass = (overlay: string | null | undefined) => {
    // If overlay is explicitly set (including 'bg-transparent'), use it
    if (overlay !== undefined && overlay !== null) {
      return overlay
    }
    // If overlay is not set, use default from config
    return 'bg-black/20'
  }

  const mainHeroOverlay = getOverlayClass(mainHero.overlay)
  const card1Overlay = getOverlayClass(card1.overlay)
  const card2Overlay = getOverlayClass(card2.overlay)

  // Check if overlays are "None" (bg-transparent)
  const isCard1OverlayNone = card1.overlay === 'bg-transparent'
  const isCard2OverlayNone = card2.overlay === 'bg-transparent'

  return (
    <section className="hidden md:block max-w-7xl mx-auto px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[550px]">
        {/* Main Large Card */}
        <div className="lg:col-span-3 relative rounded-xl overflow-hidden group">
          {mainHero.image ? (
            <Image
              alt={mainHero.headline || 'Hero'}
              src={getImageUrl(mainHero.image)}
              fill
              sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 75vw, 924px"
              className="object-cover object-[center_15%]"
              priority
            />
          ) : (
            <img
              alt="K-Beauty Luxury Model"
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03"
              className="absolute inset-0 w-full h-full object-cover object-[center_15%]"
            />
          )}
          <div className={`absolute inset-0 ${mainHeroOverlay} flex items-center p-12`}>
            <div className="max-w-md">
              {mainHero.badge && (
                <span
                  className={`inline-block ${mainHero.badgeColor || 'bg-primary-container'} text-on-primary-container px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4`}
                >
                  {mainHero.badge}
                </span>
              )}
              {mainHero.headline && (
                <h1
                  className="text-5xl md:text-6xl font-headline font-bold text-white mb-6 leading-tight"
                  style={{ color: mainHero.headlineColor || '#ffffff' }}
                >
                  {mainHero.headline}
                </h1>
              )}
              {mainHero.buttonText && (
                <Link
                  href={mainHero.link || '#'}
                  className="gold-gradient text-white px-8 py-3 rounded-sm font-bold tracking-widest uppercase text-[10px]"
                >
                  {mainHero.buttonText}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Right Side Column Cards */}
        <div className="hidden lg:flex flex-col gap-4">
          {/* Flash Sale Card */}
          <Link
            href={card1.link || '#'}
            className={`flex-1 rounded-xl overflow-hidden relative group cursor-pointer ${isCard1OverlayNone ? '' : 'bg-secondary-container'}`}
          >
            {card1.image ? (
              <Image
                alt={card1.headline || 'Card'}
                src={getImageUrl(card1.image)}
                fill
                sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 25vw, 308px"
                className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${isCard1OverlayNone ? '' : 'opacity-80'}`}
              />
            ) : (
              <img
                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
                className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${isCard1OverlayNone ? '' : 'opacity-80'}`}
                alt="Flash Sale"
              />
            )}
            <div className={`absolute inset-0 ${card1Overlay} flex flex-col justify-end p-6`}>
              {card1.eyebrow && (
                <p className="text-white text-[10px] uppercase tracking-widest font-bold mb-1">
                  {card1.eyebrow}
                </p>
              )}
              {card1.headline && (
                <h3 className="text-white text-xl font-headline font-bold leading-none">
                  {card1.headline}
                </h3>
              )}
            </div>
          </Link>

          {/* New Brand Card */}
          <Link
            href={card2.link || '#'}
            className={`flex-1 rounded-xl overflow-hidden relative group cursor-pointer ${isCard2OverlayNone ? '' : 'bg-[#1b1c1c]'}`}
          >
            {card2.image ? (
              <Image
                alt={card2.headline || 'Card'}
                src={getImageUrl(card2.image)}
                fill
                sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 25vw, 308px"
                className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${isCard2OverlayNone ? '' : 'opacity-60'}`}
              />
            ) : (
              <img
                src="https://images.unsplash.com/photo-1611080626919-7cf5a96aa5d6"
                className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${isCard2OverlayNone ? '' : 'opacity-60'}`}
                alt="New Brand"
              />
            )}
            <div className={`absolute inset-0 ${card2Overlay} flex flex-col justify-end p-6`}>
              {card2.eyebrow && (
                <p className="text-white text-[10px] uppercase tracking-widest font-bold mb-1">
                  {card2.eyebrow}
                </p>
              )}
              {card2.headline && (
                <h3 className="text-white text-xl font-headline font-bold leading-none">
                  {card2.headline}
                </h3>
              )}
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
