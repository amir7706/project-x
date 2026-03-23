import React from 'react'
import Image from "next/image"
import { getPayload } from 'payload'
import configPromise from '@payload-config'

// Components
import CategorySlider from '@/components/home/CategorySlider'
import DesktopHero from '@/components/home/DesktopHero'
import FutureCards from '@/components/home/FutureCards'
import BrandProductDesktop from '@/components/home/BrandProductDesktop'
import BrandProductMobile from '@/components/home/BrandProductMobile'
import SeasonalEditCards from '@/components/home/SeasonalEditCards'
import MobileHeroSlider from '@/components/home/MobileHeroSlider'

// Centralized Data Import
import { 
  HOME_CATEGORIES, 
  REGISTRY_TABS, 
  COSRX_FOCUS_DATA, 
  SULWHASOO_DATA, 
  PARTNER_BRANDS,
  TRUST_SIGNALS,
  SPRING_MOBILE_ITEMS,
  SPRING_DESKTOP_ITEMS,
} from '@/constants/homeData'

export default async function Page() {
  // 1. Fetch live data for the Slider from Admin Panel
  const payload = await getPayload({ config: configPromise })
  const homeData = await payload.findGlobal({
    slug: 'home',
    depth: 1, 
  })

  // 2. Map only the Mobile Slider data (including ALL admin panel fields)
  console.log('[DEBUG] Raw homeData.mobileHeroSlider:', JSON.stringify(homeData.mobileHeroSlider, null, 2))
  
  const sliderData = homeData.mobileHeroSlider?.map((slide: any, index: number) => {
    console.log('[DEBUG] Processing slide:', index, slide)
    return {
      id: index,
      headline: slide.headline,
      headlineColor: slide.headlineColor,
      sub: slide.sub,
      contentPosition: slide.contentPosition,
      overlayOpacity: slide.overlayOpacity,
      bg: slide.bgGradient,
      img: typeof slide.productImage === 'object' ? (slide.productImage.url?.replace(/^http:\/\/[^/]+/, '') || '') : '',
      link: slide.link,
      buttonText: slide.buttonText,
      showButton: slide.showButton,
      imageFit: slide.imageFit,
    }
  })

  // 3. Fetch categories from Admin Panel (sorted by priority)
  const categoriesData = await payload.find({
    collection: 'categories',
    where: { showOnHome: { equals: true } },
    sort: 'priority',
    depth: 1,
  })

  const categoryItems = categoriesData.docs.map((cat: any) => ({
    label: cat.name,
    icon: cat.type === 'icon' ? cat.icon : undefined,
    img: cat.type === 'image' && cat.image ? cat.image.url?.replace(/^http:\/\/[^/]+/, '') : undefined,
    href: cat.link,
  }))

  return (
    <div className="bg-surface">
      <main className="md:pt-24 pt-16 overflow-x-hidden"> 
        
        {/* 1. DESKTOP HERO (Managed from Admin) */}
        <DesktopHero data={homeData.desktopHero?.[0]} />

        {/* 2. UPDATED MOBILE HERO SLIDER (Connected to Admin Panel) */}
        {sliderData && (
          <MobileHeroSlider 
            slides={sliderData} 
            className="relative overflow-hidden w-full h-[300px] md:hidden" 
            showContent={true} 
          />
        )}

        {/* 3. CATEGORY SLIDER */}
        {categoryItems.length > 0 ? (
          <CategorySlider title="Shop by Category" subtitle="Targeted Care" items={categoryItems} />
        ) : (
          <CategorySlider title="Shop by Category" subtitle="Targeted Care" items={HOME_CATEGORIES} />
        )}

        {/* 4. THE REGISTRY SECTION */}
        <FutureCards sectionTitle="The Registry" mainTitle="The Essentials" tabs={REGISTRY_TABS} />

        {/* 5. BRAND FOCUS: COSRX */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-outline-variant/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="hidden md:block relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image alt={COSRX_FOCUS_DATA.brandName} src={COSRX_FOCUS_DATA.mainImage} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8">
                <p className="text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-2">{COSRX_FOCUS_DATA.eyebrow}</p>
                <h3 className="text-white text-3xl font-headline font-bold italic">{COSRX_FOCUS_DATA.headline}</h3>
              </div>
            </div>

            <div>
              <header className="mb-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-4 block">Brand Focus</span>
                <h2 className="text-3xl md:text-5xl font-headline font-bold italic text-primary mb-4">{COSRX_FOCUS_DATA.brandName}</h2>
                <div className="flex items-center gap-2 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                  <span className="text-xs text-secondary tracking-widest uppercase font-medium">Clinical Rating 4.9/5</span>
                </div>
                <p className="text-secondary leading-relaxed text-sm max-w-lg italic border-l-2 border-primary/20 pl-4">{COSRX_FOCUS_DATA.description}</p>
              </header>
              <BrandProductDesktop items={COSRX_FOCUS_DATA.products} />
              <BrandProductMobile items={COSRX_FOCUS_DATA.products} />
            </div>
          </div>
        </section>

        {/* 6. SPRING RITUAL ARRIVALS */}
        <SeasonalEditCards
          eyebrow="Seasonal Edit"
          title="Spring Ritual Arrivals"
          description="The seasonal transition demands a lighter touch. Discover the curation for a blooming complexion."
          browseButtonText="Browse Collection"
          mobileItems={SPRING_MOBILE_ITEMS}
          desktopItems={SPRING_DESKTOP_ITEMS}
        />

        {/* 7. BRAND FOCUS: SULWHASOO (Heritage Section) */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-outline-variant/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <header className="mb-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-4 block">Heritage Rituals</span>
                <h2 className="text-3xl md:text-5xl font-headline font-bold italic text-primary mb-4">Sulwhasoo</h2>
                <div className="hidden md:flex items-center gap-2 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                  <span className="text-xs text-secondary tracking-widest uppercase">Heritage Rating 5.0/5</span>
                </div>
                <p className="text-secondary leading-relaxed text-sm max-w-lg border-l-2 border-primary-container pl-4 italic">
                  Timeless beauty through the balance of traditional Korean herbal medicine and Ginseng technology.
                </p>
              </header>
              <BrandProductDesktop items={SULWHASOO_DATA.products} />
              <BrandProductMobile items={SULWHASOO_DATA.products} />
            </div>
            
            <div className="order-1 lg:order-2 hidden md:block relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image alt="Sulwhasoo" src="https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=800" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
            </div>
          </div>
        </section>

        {/* 8. PARTNER BRANDS GRID */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-outline-variant/10">
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2 block">Maison Curations</span>
            <h2 className="text-4xl font-headline font-bold text-primary italic">Our Partner Brands</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {PARTNER_BRANDS.map((brand) => (
              <div key={brand.name} className="flex flex-col items-center group cursor-pointer">
                <span className="text-lg md:text-xl font-headline font-bold tracking-widest text-on-surface group-hover:text-primary transition-colors">{brand.name}</span>
                <p className="text-[9px] text-center opacity-0 group-hover:opacity-100 uppercase tracking-tighter mt-1">{brand.tagline}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. TRUST SIGNALS */}
        <section className="bg-surface-container-low py-12 md:py-16 mt-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {TRUST_SIGNALS.map((t) => (
              <div key={t.title} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl text-primary">{t.icon}</span>
                </div>
                <h3 className="font-headline font-bold text-sm mb-2">{t.title}</h3>
                <p className="text-[11px] text-secondary leading-tight">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. RESTORED NEWSLETTER SECTION */}
        <section className="bg-[#1B1C1C] py-16 md:py-20 px-6">
          <div className="max-w-xl mx-auto text-center text-white">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary-container font-bold mb-4 block">Newsletter</span>
            <h2 className="text-3xl font-headline font-bold italic text-primary mb-6">The Atelier Gazette</h2>
            <p className="text-neutral-400 text-sm mb-10 leading-relaxed">
              Join our inner circle for exclusive skincare rituals and first access to new collections.
            </p>
            <form className="hidden md:flex gap-2">
              <input className="flex-1 bg-white/10 border-none rounded-sm px-6 py-4 text-sm text-white focus:ring-1 focus:ring-primary" placeholder="Email Address" type="email" />
              <button className="bg-primary text-on-primary px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-[10px]">Join Us</button>
            </form>
            <div className="md:hidden space-y-4">
              <input className="w-full bg-transparent border-b border-outline-variant py-3 px-2 text-sm text-center text-white" placeholder="Your Email Address" type="email" />
              <button className="w-full bg-primary text-on-primary py-4 text-xs font-bold uppercase tracking-[0.2em]">Subscribe</button>
            </div>
          </div>
        </section>

      </main>
    </div>
  )
}