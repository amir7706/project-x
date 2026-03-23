import React from 'react'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getBadgeInfo } from '@/utils/badgeMapping'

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
    depth: 2, // Increased depth to get media relationships in seasonal collection
  })

  // 2. Map only the Mobile Slider data (including ALL admin panel fields)

  const sliderData = homeData.mobileHeroSlider?.map((slide: any, index: number) => {
    return {
      id: index,
      headline: slide.headline,
      headlineColor: slide.headlineColor,
      sub: slide.sub,
      contentPosition: slide.contentPosition,
      overlayOpacity: slide.overlayOpacity,
      bg: slide.bgGradient,
      img:
        typeof slide.productImage === 'object'
          ? slide.productImage.url?.replace(/^http:\/\/[^/]+/, '') || ''
          : '',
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
    img:
      cat.type === 'image' && cat.image ? cat.image.url?.replace(/^http:\/\/[^/]+/, '') : undefined,
    href: cat.link,
  }))

  // 4. Fetch featured products from Admin Panel with brand relationship
  const featuredProducts = await payload.find({
    collection: 'products',
    where: { featured: { equals: true } },
    depth: 2, // Increased depth to get brand relationship
    limit: 10, // Limit to 10 featured products for desktop (mobile will show 8)
  })

  // Debug: Log what we're fetching
  console.log('Featured products query result:', {
    totalDocs: featuredProducts.totalDocs,
    docsCount: featuredProducts.docs.length,
    docs: featuredProducts.docs.map((d) => {
      const variantImage = d.variants?.[0]?.variantFeaturedImage
      const hasImage = typeof variantImage === 'object' && variantImage?.url
      return {
        id: d.id,
        name: d.name,
        featured: d.featured,
        variantsCount: d.variants?.length || 0,
        hasImage,
        imageUrl: hasImage ? variantImage.url : 'none',
        brand: d.brand,
      }
    }),
  })

  // Map products to the format expected by FeaturedProducts
  const featuredProductsData = featuredProducts.docs.map((product: any) => {
    const variantImage = product.variants?.[0]?.variantFeaturedImage
    const imageUrl =
      typeof variantImage === 'object' ? variantImage.url?.replace(/^http:\/\/[^/]+/, '') || '' : ''

    // Get brand name from relationship
    const brandName = typeof product.brand === 'object' ? product.brand.name : 'Featured'

    // Get first marketing badge if available
    const promoBadge =
      product.promoBadge && Array.isArray(product.promoBadge) && product.promoBadge.length > 0
        ? product.promoBadge[0]
        : null

    return {
      id: product.id,
      name: product.name,
      slug: product.slug,
      baseSellingPrice: product.baseSellingPrice,
      baseOriginalPrice: product.baseOriginalPrice,
      imageUrl,
      brandName,
      promoBadge,
    }
  })
  console.log('Mapped featured products data:', featuredProductsData)

  // 5. Fetch featured brands from Admin Panel
  const featuredBrands = await payload.find({
    collection: 'brands',
    where: { featured: { equals: true } },
    depth: 1,
    limit: 12, // Limit to 12 featured brands
  })

  console.log('Featured brands query result:', {
    totalDocs: featuredBrands.totalDocs,
    docsCount: featuredBrands.docs.length,
    docs: featuredBrands.docs.map((b) => {
      const hasLogo = typeof b.logo === 'object' && b.logo?.url
      return {
        id: b.id,
        name: b.name,
        featured: b.featured,
        hasLogo,
      }
    }),
  })

  // Map brands to the format expected by PARTNER_BRANDS
  const featuredBrandsData = featuredBrands.docs.map((brand: any) => ({
    name: brand.name,
    tagline: brand.description ? brand.description.substring(0, 50) + '...' : 'Premium Brand',
    logoUrl: typeof brand.logo === 'object' ? brand.logo.url?.replace(/^http:\/\/[^/]+/, '') : '',
  }))

  // 6. Fetch brand focus brands (for brand focus sections)
  const brandFocusBrands = await payload.find({
    collection: 'brands',
    where: {
      featured: { equals: true },
    },
    depth: 2,
    limit: 4,
    sort: 'name',
  })

  console.log('Brand focus brands:', {
    totalDocs: brandFocusBrands.totalDocs,
    docs: brandFocusBrands.docs.map((b) => ({
      id: b.id,
      name: b.name,
      eyebrow: b.eyebrow,
      headline: b.headline,
      hasHeroImage: !!b.heroImage,
    })),
  })

  // Fetch products for each brand focus brand
  const brandFocusData = await Promise.all(
    brandFocusBrands.docs.map(async (brand: any) => {
      const products = await payload.find({
        collection: 'products',
        where: { brand: { equals: brand.id } },
        depth: 1,
        limit: 6, // Fetch 6 products total (mobile shows 6, desktop shows 4)
      })

      return {
        id: brand.id,
        brandName: brand.name,
        eyebrow: brand.eyebrow || 'Brand Focus',
        headline: brand.headline || brand.name,
        description: brand.description || 'Premium skincare brand',
        mainImage:
          typeof brand.heroImage === 'object'
            ? brand.heroImage.url?.replace(/^http:\/\/[^/]+/, '')
            : 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800',
        averageRating: brand.averageRating || 4.9,
        totalReviews: brand.totalReviews || 150,
        products: products.docs.map((product: any) => {
          const variantImage = product.variants?.[0]?.variantFeaturedImage
          const imageUrl =
            typeof variantImage === 'object'
              ? variantImage.url?.replace(/^http:\/\/[^/]+/, '')
              : 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600'

          return {
            name: product.name,
            price: `৳ ${product.baseSellingPrice?.toFixed(0) || '0'}`,
            img: imageUrl,
          }
        }),
      }
    }),
  )

  // 7. Fetch seasonal products from Products collection
  const seasonalProducts = await payload.find({
    collection: 'products',
    where: { seasonal: { equals: true } },
    depth: 1,
    limit: 4, // Limit to 4 products for desktop (mobile will use same products)
  })

  // Process seasonal collection data from admin panel
  const seasonalCollection = homeData.seasonalCollection

  // Format seasonal products for desktop (need label, name, price, imgUrl)
  const seasonalDesktopItems = seasonalProducts.docs.map((product: any, index: number) => {
    const variantImage = product.variants?.[0]?.variantFeaturedImage
    const imageUrl =
      typeof variantImage === 'object' ? variantImage.url?.replace(/^http:\/\/[^/]+/, '') || '' : ''

    // Use predefined labels or generate based on position
    const labels = ['New Season', 'Editors Choice', 'New Arrivals', 'Best of Spring']
    const label = labels[index] || 'Seasonal'

    return {
      id: product.id || `seasonal-${index}`,
      label,
      name: product.name || '',
      price: `৳ ${product.baseSellingPrice?.toFixed(0) || '0'}`,
      imgUrl: imageUrl || 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600',
    }
  })

  // Format seasonal products for mobile (need name, description, imgUrl, buttonText)
  const seasonalMobileItems = seasonalProducts.docs
    .slice(0, 2)
    .map((product: any, index: number) => {
      const variantImage = product.variants?.[0]?.variantFeaturedImage
      const imageUrl =
        typeof variantImage === 'object'
          ? variantImage.url?.replace(/^http:\/\/[^/]+/, '') || ''
          : ''

      const descriptions = [
        'A delicate bloom of hydration for tired skin.',
        'Purify with the touch of the Midas ritual.',
      ]

      return {
        id: product.id || `mobile-seasonal-${index}`,
        name: product.name || '',
        description: descriptions[index] || 'Premium seasonal product.',
        imgUrl: imageUrl || 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800',
        buttonText: 'Discover Ritual',
      }
    })

  // Only show section if there are seasonal products
  const hasSeasonalProducts = seasonalProducts.docs.length > 0
  const shouldShowSeasonalSection = seasonalCollection?.enabled !== false && hasSeasonalProducts

  const finalDesktopItems = seasonalDesktopItems
  const finalMobileItems = seasonalMobileItems

  // Split brands: first brand before Seasonal Edit, others after
  const firstBrand = brandFocusData.length > 0 ? brandFocusData[0] : null
  const remainingBrands = brandFocusData.length > 1 ? brandFocusData.slice(1) : []

  // Create dynamic registry tabs from featured products
  const dynamicRegistryTabs = [
    {
      label: 'Featured Products',
      items: featuredProductsData.map((product) => {
        const { badge, badgeBg } = getBadgeInfo(product.promoBadge)

        return {
          brand: product.brandName,
          name: product.name,
          price: `৳ ${product.baseSellingPrice.toFixed(0)}`,
          imageUrl:
            product.imageUrl ||
            'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600',
          rating: '4.8 (1k+)',
          badge,
          badgeBg,
          originalPrice:
            product.baseOriginalPrice > product.baseSellingPrice
              ? `৳ ${product.baseOriginalPrice.toFixed(0)}`
              : null,
        }
      }),
    },
  ]

  // Always use featured products for The Registry section
  // If no featured products, don't show the section
  const shouldShowRegistrySection = featuredProductsData.length > 0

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

        {/* 3. CATEGORY SLIDER - Only show when there are categories in admin panel */}
        {categoryItems.length > 0 && (
          <CategorySlider title="Shop by Category" subtitle="Targeted Care" items={categoryItems} />
        )}

        {/* 4. THE REGISTRY SECTION - Now with ONLY featured products (no dummy data) */}
        {shouldShowRegistrySection && (
          <FutureCards
            sectionTitle="The Registry"
            mainTitle="The Essentials"
            tabs={dynamicRegistryTabs}
          />
        )}

        {/* 5. FIRST BRAND FOCUS SECTION (Before Seasonal Edit) */}
        {firstBrand && (
          <section
            key={firstBrand.id}
            className="max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-outline-variant/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start">
              {/* Desktop large image - matches old COSRX design exactly */}
              <div className="hidden md:block relative aspect-[4/5] overflow-hidden rounded-2xl mt-40">
                <Image
                  alt={firstBrand.brandName}
                  src={firstBrand.mainImage}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                    {firstBrand.eyebrow || 'The Lab Report'}
                  </p>
                  <h3 className="text-white text-3xl font-headline font-bold">
                    {firstBrand.headline || 'Scientific Minimalist'}
                  </h3>
                </div>
              </div>

              <div>
                <div className="mb-6 md:mb-8">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-4 block">
                    {firstBrand.eyebrow || 'Brand Focus'}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-headline font-bold italic text-primary mb-4">
                    {firstBrand.brandName}
                  </h2>
                  <div className="flex items-center gap-2 mb-4 md:mb-6">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-sm text-primary"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                    <span className="text-xs text-secondary tracking-widest uppercase">
                      Clinical Rating {firstBrand.averageRating}/5
                    </span>
                  </div>
                  <p className="text-secondary leading-relaxed text-sm max-w-lg">
                    {firstBrand.description}
                  </p>
                </div>
                {/* ── Brand Products (Explicit Desktop & Mobile Components) ── */}
                <BrandProductDesktop items={firstBrand.products} />
                <BrandProductMobile items={firstBrand.products} />
              </div>
            </div>
          </section>
        )}

        {/* 6. SEASONAL COLLECTION (Managed from Admin Panel) */}
        {shouldShowSeasonalSection && (
          <SeasonalEditCards
            eyebrow={seasonalCollection?.eyebrow || 'Seasonal Edit'}
            title={seasonalCollection?.title || 'Spring Ritual Arrivals'}
            description={
              seasonalCollection?.description ||
              'The seasonal transition demands a lighter touch. Discover the curation for a blooming complexion.'
            }
            browseButtonText={seasonalCollection?.browseButtonText || 'Browse Collection'}
            browseButtonLink={seasonalCollection?.browseButtonLink || '/shop'}
            mobileItems={finalMobileItems}
            desktopItems={finalDesktopItems}
          />
        )}

        {/* 7. REMAINING BRAND FOCUS SECTIONS (After Seasonal Edit) */}
        {remainingBrands.map((brand, index) => (
          <section key={brand.id} className="max-w-7xl mx-auto px-6 py-12 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
              {/* Image on right for even index, left for odd (first remaining brand has image on right) */}
              <div
                className={`hidden md:block relative aspect-[4/5] overflow-hidden rounded-2xl ${index % 2 === 0 ? 'order-2 lg:order-2' : ''}`}
              >
                <Image alt={brand.brandName} src={brand.mainImage} fill className="object-cover" />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                    {brand.eyebrow || 'Brand Focus'}
                  </p>
                  <h3 className="text-white text-3xl font-headline font-bold">
                    {brand.headline || brand.brandName}
                  </h3>
                </div>
              </div>

              <div className={`${index % 2 === 0 ? 'order-1 lg:order-1' : ''}`}>
                <div className="mb-6 md:mb-8">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-4 block">
                    {brand.eyebrow || 'Brand Focus'}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-headline font-bold italic text-primary mb-4">
                    {brand.brandName}
                  </h2>
                  <div className="flex items-center gap-2 mb-4 md:mb-6">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-sm text-primary"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                    <span className="text-xs text-secondary tracking-widest uppercase">
                      Clinical Rating {brand.averageRating}/5
                    </span>
                  </div>
                  <p className="text-secondary leading-relaxed text-sm max-w-lg">
                    {brand.description}
                  </p>
                </div>
                {/* ── Brand Products (Explicit Desktop & Mobile Components) ── */}
                <BrandProductDesktop items={brand.products} />
                <BrandProductMobile items={brand.products} />
              </div>
            </div>
          </section>
        ))}

        {/* 8. PARTNER BRANDS GRID */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-outline-variant/10">
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2 block">
              Maison Curations
            </span>
            <h2 className="text-4xl font-headline font-bold text-primary italic">
              Our Partner Brands
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {PARTNER_BRANDS.map((brand) => (
              <div key={brand.name} className="flex flex-col items-center group cursor-pointer">
                <span className="text-lg md:text-xl font-headline font-bold tracking-widest text-on-surface group-hover:text-primary transition-colors">
                  {brand.name}
                </span>
                <p className="text-[9px] text-center opacity-0 group-hover:opacity-100 uppercase tracking-tighter mt-1">
                  {brand.tagline}
                </p>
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
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary-container font-bold mb-4 block">
              Newsletter
            </span>
            <h2 className="text-3xl font-headline font-bold italic text-primary mb-6">
              The Atelier Gazette
            </h2>
            <p className="text-neutral-400 text-sm mb-10 leading-relaxed">
              Join our inner circle for exclusive skincare rituals and first access to new
              collections.
            </p>
            <form className="hidden md:flex gap-2">
              <input
                className="flex-1 bg-white/10 border-none rounded-sm px-6 py-4 text-sm text-white focus:ring-1 focus:ring-primary"
                placeholder="Email Address"
                type="email"
              />
              <button className="bg-primary text-on-primary px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-[10px]">
                Join Us
              </button>
            </form>
            <div className="md:hidden space-y-4">
              <input
                className="w-full bg-transparent border-b border-outline-variant py-3 px-2 text-sm text-center text-white"
                placeholder="Your Email Address"
                type="email"
              />
              <button className="w-full bg-primary text-on-primary py-4 text-xs font-bold uppercase tracking-[0.2em]">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
