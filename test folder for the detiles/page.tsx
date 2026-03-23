import Image from 'next/image'
import NavBar from './components/layout/NavBar'
import Footer from './components/layout/Footer'
import CategorySlider from './components/CategorySlider'
import FutureCards from './components/FutureCards'
import MobileHeroSlider from './components/MobileHeroSlider'
import BrandProductDesktop from './components/BrandProductDesktop'
import BrandProductMobile from './components/BrandProductMobile'
import SeasonalEditCards from './components/SeasonalEditCards'

const heroImageUrl =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD-3MSFX2fCTfJNEq91LmpFbWz20uzgz-Ssy386obx574KJZHGSJYHct0BYLSZIsBzzjXdzWe_Mh8Tpgk3-RvSVmnIn4pGqJXL_Dn0XClVXVftkiDT14vDXdVWPHTpzoyJ-0b_ncYqGokid1na6gzJl0Tn9Bsj306Oiurnn_j1qUYUQSec6rRs6Frljn8mJHKieEgueI1eGKnyzEPg1hjB1yUt-mbEHontem8EfKoy-iTi9rboQxaXzEyNmo4W5RKokdFg2hy_1XAs0'
const flashSaleImageUrl =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD2CcMa_Ob-zhoHRJKkX0JSAS961lOmCOO4aSDdPZG4w8oBBO4iQY20csQN1LDavuaDknRH_xRYyscHxDgwyUJeqGr6Tn1zehfIbvk6f-XDysAckVq-nY_tCPn9O-ZHG4sey6AydHl_KvbvaSaVB0e7omgz0bqrLmSmyerknWkGSXPC8J7kCCkbN05mx9gQlYDrtBHJhYCq8WqSKlPV60STmk052MLA77XpG3RH34EtajhfOpoNzumsPisqGZgUBKUOXzanWFfHIvXC'
const newBrandImageUrl =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB7lpccwZTXwoj7wWwLtMhXsVH-cwTidOd0TVfPFU4kWFM9OQkvXnUjgY2bemZ_gCztT-8E91dMlxbKBv26QTpUa01XyOPVRorYzT6fftjN-ej2RasHODC6CpkbcEY-HUJ9t2QZ9drLx3OGjr7DuZ33Fi3ysYKOlSe-etvzdwjXuV8N42Lg6tUhSUlwscMYbd0NVL4N-CwKDSDMHJQehtkuUSgqfxsAXYhrHAyCyKLAG0Ekn2O4CufS0t6cxq_QA_v01ZWwIaa1I8BN'
const product1Url =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA_l16uKmZAiYQx_CnOCuniRM3hUQTgDQHl5-tqQgR86wX4yx_rexjzLN4fUa97DmA2-dSVfM7Z3PsDtmAo3cKT-N8z-b_hZc2X-baWTTXBXINtC3sg8XoBw4gzdz4nWbsLu7xdKyVXePvCBnw0vy14rdvs6Yj_eQZQyZh9k_UDB9Vg2uUlEIEBL2srp2g9XomPGc2HDdi-7QnZG3tMTKokrVvVH3-RwlV-3IM0zmrnEZvRgv_JcFDb6e8VfnPBjISasGEF2xTkDbYa'
const product2Url =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAZarcCxgfTNgKmOG3_1LZFln9gwjSwfRqw_AXj9jc12LPP3HJAWfq833LO_rhdlRHfgqbNckwsNnN8dSZtoDQzfP6j41BEt7--9d0AXGCqaMkiTLyXUWSYvWC2-NgGKcCVtiaRk2-YXmkYRniw02EYn-v5omsx1-AztjkBaK78U4OrgbcnUXcFGtwtVqlcVtA7-YvW8NhidtfK8CJ6d4IgRADV5YvdIVqsWOBTgVF8z9J7ULpRpQV8sdsKfN-SWwOP1z37gv2zVobD'
const product3Url =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC2EzNfJ51ywhr1XVXfLsCOfNeqg1FsjCDt2zsRS7RUGQCt5d3trt4VP7j_wg5m-DHNU0ULi0rYPNTn1tVsYYDcZT_jQRnAV-Y444lo5HYWoSYRRVPp-P7gwiJrkJas-TNrsIXhiAkmh-ClcIUMPqhf3rcYcitZaZl6IKvukMUKSm8dQHCfD3qU9jLU7hZflqKt1An-4xDiSOlB23nP5TD6hi2WWrRc8xuo5Y8UlWgQWRXjZxN9sVL5c7uQttepvSHQakPviViwHccJ'
const product4Url =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAQM06A5KVWmy4oiqBa9IBOewWLbwu_tkQ9Xz6Qf0XLO4cICIZt01C_fO3m81vnswvECtmNzGAwcIJNmEQW08NqxsYek3rAlDHRlmDyjMdv97oPcRNA3TUtAFpE5wLz28sBSLFO1xgq5UIkrDfKS38CzrmAdgcft9EU2N-jCLWE93i2O-6knPKbA217ZXpPrWgKUYkK54LiJojD-UvT72flAjrnbgcl4gIKGKzeUcO-tlab_0f_X6kBHU1Wl7emAdz35__gNv2AAcFb'
const mobileProductUrl =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA7paLIxoVTk43akf-hUHuiS9G0KBK0W0ouojNvlV0JcrC-YYMBPMR5XHJbU5IKPcSdUoGaPe8SUE9W1a1FPO9xeyNGcjhVDIOVQ6lAhFf8tDukVJP1LLJ6uQ4DyLC307lk3lizkpY8K6vs3WVCwyqlff9G_RiSCs1KpoWqWpZkFNfRCXqFVPDHkrS4lC1qzrdV2QZ_04jaGoN6Yiuee3tKFUX2vXJ3YdkVByplvZ-arIEi8C0F2xs2MLtqAjW908WiEQ34obc78Kxd'
const sulwhasooUrl =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAy3RO4urJcfs0kpSIkID2uF7_ZRwrzFcSDMz4sy2uqagho6HRrElf0v4Q9eCjLtHIl5jZBPofrCqf_gEi2d_KyiMhDLbui9YXqmkxOJDfL34G9r7htxlGAmCY-lRKTGWQBlj7TjMf0C7NmMx5JVEZEHFZodyuefdO7XAgmUOdOLVij4QIBfrqPYCUSND3QfHwY9SCSrlS2ikDUlOJscIdY_vd0igAuVUVP_s6jP4mvUgN7ZR3Gu0aD8VD-7DJeKT5gqghZs4pgkjwD'
const springArrivalsUrl1 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBYWYLQ7VO7Jr2nUOHF2L_mUUfY7Yg3_qKyideoGX_OmVDgihz8-GVMDUJ9HkzCdBMVo90Y2U5AbB6Ep1ZZD74GmA9IvumYPe9rwQkqJTSo9albk_4_gRZU51SLCmxKwpjWujNqcZPRxnZ55xo_sNoTnt6MMgNrBg9MMVHBjkF5GbIedacVDTOUQ5wH15-WYiyzIpzgCbJQOt9PAUdPh2PkkB1mPB8kbs6iTwyMr911Ze9UveEAPUlD1V6xe9bawcjaFAF55bc1DZ8X'
const springArrivalsUrl2 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAIhW-UI3QO4Sap06GyqYdKcj6-DQHqazcC-9ux2J1Sg2Mz6AMq09lgMAd_Wx1NPDMf3kfhG1TM-AM28Zpbps0WAXEJVgF8ENTw4WFyXsgs9AAXoLZiJfhz5Jc0sBL6elBWyWUb9s6X6-j_4QjMOkWn65fpo5RPqMH6MgRAGyVDazHcneG4SbFKPtfKImJxpCwOMwTIxlGdDhYEMWX4ngabUkW-kPp0bcDCUpDRPTvxSlT3CbTSwrj0gh399HnM2DpJyOA3qjHbJk2U'

const mobileSliderImages = [
  {
    id: 0,
    headline: 'THE GILDED COLLECTION',
    sub: 'Summer Rituals 2026',
    bg: 'from-[#3d2c00] to-[#1a1200]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYilD5Eu2aCQ5wSODTsTQjbPL0209JyEbtSJi9qhBGi4ZeI1tHbq2GrvtnmIQD-kRSMo_xZzU0rHI2cZgSR1XmE6HuETTadqKv3ZjPiTN8UOb6DKRpRuvXGVIct5nfF8N8izW3MTQMr0feWWkdl1vTzhHcC9Sny4cjVtLCgO6FHdGMdHnCwuBxRoT0K321ucaf6Wjrh7myJXdBI2576wAyv4NkBDwET-elwdmwmdDgpCLbowKaZSjQU8M6m60RMnPHnX70BxF9Pj5m',
    link: '/shop',
  },
  {
    id: 1,
    headline: 'GLASS SKIN RITUAL',
    sub: 'New Arrivals This Season',
    bg: 'from-[#2c1a1a] to-[#180e0e]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2EzNfJ51ywhr1XVXfLsCOfNeqg1FsjCDt2zsRS7RUGQCt5d3trt4VP7j_wg5m-DHNU0ULi0rYPNTn1tVsYYDcZT_jQRnAV-Y444lo5HYWoSYRRVPp-P7gwiJrkJas-TNrsIXhiAkmh-ClcIUMPqhf3rcYcitZaZl6IKvukMUKSm8dQHCfD3qU9jLU7hZflqKt1An-4xDiSOlB23nP5TD6hi2WWrRc8xuo5Y8UlWgQWRXjZxN9sVL5c7uQttepvSHQakPviViwHccJ',
    link: '/shop',
  },
  {
    id: 2,
    headline: 'MIDNIGHT REPAIR',
    sub: 'Clinical K-Beauty Essentials',
    bg: 'from-[#0e1a2c] to-[#070e18]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZarcCxgfTNgKmOG3_1LZFln9gwjSwfRqw_AXj9jc12LPP3HJAWfq833LO_rhdlRHfgqbNckwsNnN8dSZtoDQzfP6j41BEt7--9d0AXGCqaMkiTLyXUWSYvWC2-NgGKcCVtiaRk2-YXmkYRniw02EYn-v5omsx1-AztjkBaK78U4OrgbcnUXcFGtwtVqlcVtA7-YvW8NhidtfK8CJ6d4IgRADV5YvdIVqsWOBTgVF8z9J7ULpRpQV8sdsKfN-SWwOP1z37gv2zVobD',
    link: '/shop',
  },
  {
    id: 3,
    headline: 'THE ESSENTIAL EDIT',
    sub: 'Editor’s Picks · 15% Off',
    bg: 'from-[#1a0e2c] to-[#0e0718]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQM06A5KVWmy4oiqBa9IBOewWLbwu_tkQ9Xz6Qf0XLO4cICIZt01C_fO3m81vnswvECtmNzGAwcIJNmEQW08NqxsYek3rAlDHRlmDyjMdv97oPcRNA3TUtAFpE5wLz28sBSLFO1xgq5UIkrDfKS38CzrmAdgcft9EU2N-jCLWE93i2O-6knPKbA217ZXpPrWgKUYkK54LiJojD-UvT72flAjrnbgcl4gIKGKzeUcO-tlab_0f_X6kBHU1Wl7emAdz35__gNv2AAcFb',
    link: '/shop',
  },
]

const concerns = [
  { icon: 'brush', label: 'Makeup' },
  { icon: 'auto_awesome', label: 'K-Beauty' },
  { icon: 'sanitizer', label: 'Skin Care' },
  { icon: 'flare', label: 'Brightening' },
  { icon: 'masks', label: 'Acne' },
  { icon: 'content_cut', label: 'Hair Care' },
]

const products = [
  {
    brand: 'COSRX',
    name: 'Advanced Snail 96 Mucin',
    price: '৳ 1,850',
    badge: 'Bestseller',
    badgeBg: 'bg-[#1b1c1c]',
    imageUrl: product1Url,
    rating: '4.8 (12k)',
  },
  {
    brand: 'Laneige',
    name: 'Lip Sleeping Mask Berry',
    price: '৳ 1,450',
    badge: '20% Off',
    badgeBg: 'bg-error',
    imageUrl: product2Url,
    rating: '5.0 (15k)',
  },
  {
    brand: 'Beauty of Joseon',
    name: 'Relief Sun Rice Sunscreen',
    price: '৳ 2,100',
    badge: 'New',
    badgeBg: 'bg-primary-container text-on-primary-container',
    imageUrl: product3Url,
    rating: '4.9 (8k)',
  },
  {
    brand: 'Some By Mi',
    name: '30 Days Miracle Toner',
    price: '৳ 1,600',
    badge: 'Hot',
    badgeBg: 'bg-[#1b1c1c]',
    imageUrl: product4Url,
    rating: '4.7 (5k)',
  },
  {
    brand: 'Innisfree',
    name: 'Green Tea Seed Serum',
    price: '৳ 2,400',
    badge: null,
    badgeBg: '',
    imageUrl: product3Url,
    rating: '4.6 (9k)',
  },
  {
    brand: 'Sulwhasoo',
    name: 'First Care Activating Serum',
    price: '৳ 5,800',
    badge: 'Luxury',
    badgeBg: 'bg-[#1b1c1c]',
    imageUrl: sulwhasooUrl,
    rating: '4.9 (7k)',
  },
  {
    brand: 'COSRX',
    name: 'BHA Power Liquid',
    price: '৳ 2,100',
    badge: 'Top Rated',
    badgeBg: 'bg-primary-container text-on-primary-container',
    imageUrl: mobileProductUrl,
    rating: '4.8 (10k)',
  },
  {
    brand: 'Missha',
    name: 'Time Revolution Essence',
    price: '৳ 3,200',
    badge: '20% Off',
    badgeBg: 'bg-error',
    imageUrl: product1Url,
    rating: '4.7 (6k)',
  },
  {
    brand: 'Laneige',
    name: 'Water Bank Hydro Cream',
    price: '৳ 3,500',
    badge: 'New',
    badgeBg: 'bg-primary-container text-on-primary-container',
    imageUrl: product2Url,
    rating: '4.9 (11k)',
  },
  {
    brand: 'Beauty of Joseon',
    name: 'Glow Serum Propolis',
    price: '৳ 2,600',
    badge: null,
    badgeBg: '',
    imageUrl: product4Url,
    rating: '4.8 (9k)',
  },
]

const registryTabs = [{ label: 'Trending Now', items: products }]

const partnerBrands = [
  { name: 'COSRX', tagline: 'Scientific Minimalism' },
  { name: 'LANEIGE', tagline: 'Water Bank Expertise' },
  { name: 'SOME BY MI', tagline: 'Clinical Results' },
  { name: 'SULWHASOO', tagline: 'Traditional Wisdom' },
  { name: 'INNISFREE', tagline: 'Jeju Island Pure' },
  { name: 'MISSHA', tagline: 'Premium Skincare' },
]

const cosrxProducts = [
  { name: '96 Mucin Power', price: '৳ 1,850', img: product1Url },
  { name: 'BHA Power Liquid', price: '৳ 2,100', img: product3Url },
  { name: 'Aloe Sun Cream', price: '৳ 1,800', img: mobileProductUrl },
]

const springMobileItems = [
  {
    id: 'spring-1',
    name: 'Rosewater Essence',
    description: 'A delicate bloom of hydration for tired skin.',
    imgUrl: springArrivalsUrl1,
    buttonText: 'Discover Ritual',
  },
  {
    id: 'spring-2',
    name: 'Gilded Clay Mask',
    description: 'Purify with the touch of the Midas ritual.',
    imgUrl: springArrivalsUrl2,
    buttonText: 'Discover Ritual',
  },
]

const springDesktopItems = [
  {
    id: 's-desk-1',
    label: 'New Season',
    name: 'Water Bank Cream',
    price: '৳ 3,200',
    imgUrl: product2Url,
  },
  {
    id: 's-desk-2',
    label: 'Editors Choice',
    name: 'Glass Glow Elixir',
    price: '৳ 4,500',
    imgUrl: heroImageUrl,
  },
  {
    id: 's-desk-3',
    label: 'New Arrivals',
    name: 'Galactomyces Toner',
    price: '৳ 2,800',
    imgUrl: newBrandImageUrl,
  },
  {
    id: 's-desk-4',
    label: 'Best of Spring',
    name: 'Calming Barrier Serum',
    price: '৳ 3,900',
    imgUrl: flashSaleImageUrl,
  },
]

export default function Home() {
  return (
    <div className="bg-surface text-on-surface overflow-x-hidden">
      <NavBar />
      <main className="md:pt-25 pt-16 md:pb-0 pb-24">
        {/* ── HERO SECTION ── */}
        {/* Desktop Hero */}
        <section className="hidden md:block max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[550px]">
            <div className="lg:col-span-3 relative rounded-xl overflow-hidden group">
              <Image
                alt="K-Beauty Luxury Model"
                src={heroImageUrl}
                fill
                className="object-cover object-[center_15%]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center p-12">
                <div className="max-w-md">
                  <span className="inline-block bg-primary-container text-on-primary-container px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">
                    Limited Edition
                  </span>
                  <h1 className="text-5xl md:text-6xl font-headline font-bold text-white mb-6 leading-tight">
                    Gilded <br />
                    Alchemy.
                  </h1>
                  <button className="gold-gradient text-on-primary px-8 py-3 rounded-sm font-bold tracking-widest uppercase text-[10px]">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex flex-col gap-4">
              <div className="flex-1 bg-secondary-container rounded-xl overflow-hidden relative group cursor-pointer">
                <Image
                  alt="Flash Sale"
                  src={flashSaleImageUrl}
                  fill
                  className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-6">
                  <p className="text-white text-[10px] uppercase tracking-widest font-bold mb-1">
                    Flash Sale
                  </p>
                  <h3 className="text-white text-xl font-headline font-bold leading-none">
                    Up to 40% Off
                  </h3>
                </div>
              </div>
              <div className="flex-1 bg-[#1b1c1c] rounded-xl overflow-hidden relative group cursor-pointer">
                <Image
                  alt="New Brand"
                  src={newBrandImageUrl}
                  fill
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <p className="text-primary-container text-[10px] uppercase tracking-widest font-bold mb-1">
                    New Brand
                  </p>
                  <h3 className="text-white text-xl font-headline font-bold leading-none">
                    The Galactomyces Serum
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Hero */}
        <MobileHeroSlider
          slides={mobileSliderImages}
          className="relative overflow-hidden w-full h-56 md:hidden"
          showContent={false}
        />

        {/* ── SHOP BY CONCERN ── */}
        <CategorySlider title="Shop by Category" subtitle="Targeted Care" items={concerns} />

        {/* ── PRODUCT GRID: WHAT'S TRENDING ── */}
        <FutureCards sectionTitle="The Registry" mainTitle="The Essentials" tabs={registryTabs} />

        {/* ── BRAND FOCUS: COSRX ── */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-outline-variant/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Desktop large image */}
            <div className="hidden md:block relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image alt="COSRX Clinical Minimal" src={product1Url} fill className="object-cover" />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                  The Lab Report
                </p>
                <h3 className="text-white text-3xl font-headline font-bold">
                  Scientific Minimalist
                </h3>
              </div>
            </div>
            <div>
              <div className="mb-6 md:mb-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-4 block">
                  Brand Focus
                </span>
                <h2 className="text-3xl md:text-5xl font-headline font-bold italic text-primary mb-4">
                  COSRX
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
                    Clinical Rating 4.9/5
                  </span>
                </div>
                <p className="text-secondary leading-relaxed text-sm max-w-lg">
                  COSRX believes that cosmetics should look for more than just a beautiful look on
                  the outside. They are devoted to enabling individuals to find solutions according
                  to their personal skin conditions. Since 2002, they&apos;ve been at the forefront
                  of clinical skincare.
                </p>
              </div>
              {/* ── Brand Products (Explicit Desktop & Mobile Components) ── */}
              <BrandProductDesktop items={cosrxProducts} />
              <BrandProductMobile items={cosrxProducts} />
            </div>
          </div>
        </section>

        {/* ── SPRING RITUAL ARRIVALS ── */}
        <SeasonalEditCards
          eyebrow="Seasonal Edit"
          title="Spring Ritual Arrivals"
          description="The seasonal transition demands a lighter touch. Discover the curation for a blooming complexion."
          browseButtonText="Browse Collection"
          mobileItems={springMobileItems}
          desktopItems={springDesktopItems}
        />

        {/* ── PARTNER BRANDS ── */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2 block">
              Maison Curations
            </span>
            <h2 className="text-4xl font-headline font-bold text-primary italic">
              Our Partner Brands
            </h2>
            <h2 className="md:hidden text-[10px] font-label uppercase tracking-[0.4em] text-secondary">
              The Curated Atelier
            </h2>
            <p className="hidden md:block text-secondary max-w-xl mx-auto mt-4 text-sm">
              Working directly with Korea&apos;s most prestigious cosmetic laboratories.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-y-10 md:gap-8 items-center opacity-60 hover:opacity-100 transition-opacity">
            {partnerBrands.map((b) => (
              <div key={b.name} className="flex flex-col items-center group cursor-pointer">
                <div className="grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100 mb-2 h-12 flex items-center">
                  <span className="text-lg md:text-2xl font-headline font-bold tracking-widest text-on-surface">
                    {b.name}
                  </span>
                </div>
                <p className="text-[10px] text-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {b.tagline}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TRUST SIGNALS ── */}
        <section className="bg-surface-container-low py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {[
              {
                icon: 'verified',
                title: '100% Authentic',
                desc: 'Sourced directly from authorized distributors in Seoul.',
              },
              {
                icon: 'local_shipping',
                title: 'Fast Delivery',
                desc: 'Same-day dispatch for orders within Dhaka metro area.',
              },
              {
                icon: 'support_agent',
                title: 'Expert Advice',
                desc: 'Talk to our skin specialists for a personalized routine.',
              },
              {
                icon: 'assignment_return',
                title: 'Easy Returns',
                desc: '7-day no-hassle returns on unopened products.',
              },
            ].map((t) => (
              <div key={t.title} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl md:text-3xl text-primary">
                    {t.icon}
                  </span>
                </div>
                <h3 className="font-headline font-bold text-base md:text-lg mb-2">{t.title}</h3>
                <p className="text-sm text-secondary">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── NEWSLETTER ── */}
        <section className="bg-[#1B1C1C] py-16 md:py-20 px-6">
          <div className="max-w-xl mx-auto text-center text-white">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary-container font-bold mb-4 block">
              Newsletter
            </span>
            <h2 className="text-3xl font-headline font-bold italic text-primary mb-4 md:mb-6">
              The Atelier Gazette
            </h2>
            <p className="text-neutral-400 text-sm mb-8 md:mb-10 leading-relaxed">
              {
                <span className="hidden md:inline">
                  Sign up for early access to limited drops and exclusive dermatological insights.
                </span>
              }
              {
                <span className="md:hidden">
                  Join our inner circle for exclusive skincare rituals and first access to new
                  collections.
                </span>
              }
            </p>
            {/* Desktop layout: side-by-side */}
            <form className="hidden md:flex gap-2">
              <input
                className="flex-1 bg-white/10 border-none rounded-sm px-6 py-4 text-sm focus:ring-1 focus:ring-primary-container transition-all"
                placeholder="Your clinical email..."
                type="email"
              />
              <button className="gold-gradient text-on-primary px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-[10px]">
                Join Us
              </button>
            </form>
            {/* Mobile layout: stacked */}
            <div className="md:hidden space-y-4 border border-outline-variant/15 p-8">
              <input
                className="w-full bg-transparent border-b border-outline-variant py-3 px-2 text-sm focus:outline-none focus:border-primary transition-colors text-center font-body placeholder:text-outline-variant/60 text-white"
                placeholder="Your Email Address"
                type="email"
              />
              <button className="w-full gold-gradient text-on-primary py-4 text-xs font-label uppercase tracking-[0.2em] active:scale-[0.98] transition-transform">
                Subscribe Now
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
