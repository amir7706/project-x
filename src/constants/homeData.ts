export interface Brand {
  name: string;
  tagline: string;
}

export const HOME_CATEGORIES = [
  { icon: "brush", label: "Makeup", href: "/shop/makeup" },
  { icon: "auto_awesome", label: "K-Beauty", href: "/shop/k-beauty" },
  { icon: "sanitizer", label: "Skin Care", href: "/shop/skincare" },
  { icon: "flare", label: "Brightening", href: "/shop/brightening" },
  { icon: "masks", label: "Acne", href: "/shop/acne" },
  { icon: "content_cut", label: "Hair Care", href: "/shop/haircare" },
];

export const ALL_PRODUCTS = [
  { brand: "COSRX", name: "Advanced Snail 96 Mucin", price: "৳ 1,850", badge: "Bestseller", imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600", rating: "4.8 (12k)" },
  { brand: "LANEIGE", name: "Lip Sleeping Mask Berry", price: "৳ 1,450", badge: "20% OFF", imageUrl: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=600", rating: "4.9 (15k)" },
  { brand: "SULWHASOO", name: "First Care Serum", price: "৳ 8,500", badge: "LUXURY", imageUrl: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=600", rating: "5.0 (7k)" },
  { brand: "INNISFREE", name: "Green Tea Seed Serum", price: "৳ 2,200", badge: "NEW", imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600", rating: "4.7 (9k)" },
];

export const REGISTRY_TABS = [
  { label: "Trending Now", items: ALL_PRODUCTS }
];

export const COSRX_FOCUS_DATA = {
  brandName: "COSRX",
  eyebrow: "The Lab Report",
  headline: "Scientific Minimalist",
  description: "Since 2002, COSRX has been at the forefront of clinical skincare, focusing on minimal ingredients with maximum results.",
  mainImage: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800",
  products: ALL_PRODUCTS.slice(0, 3).map(p => ({ 
    name: p.name, 
    price: p.price, 
    img: p.imageUrl 
  }))
};

// This was missing and causing your build error
export const SULWHASOO_DATA = {
  brandName: "Sulwhasoo",
  products: [
    { 
      name: "First Care Serum", 
      price: "৳ 9,800", 
      img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=600" 
    },
    { 
      name: "Ginseng Renewing Cream", 
      price: "৳ 14,500", 
      img: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=600" 
    },
  ]
};

export const PARTNER_BRANDS: Brand[] = [
  { name: "COSRX", tagline: "Scientific Minimalism" },
  { name: "LANEIGE", tagline: "Water Bank Expertise" },
  { name: "SOME BY MI", tagline: "Clinical Results" },
  { name: "SULWHASOO", tagline: "Traditional Wisdom" },
  { name: "INNISFREE", tagline: "Jeju Island Pure" },
  { name: "MISSHA", tagline: "Premium Skincare" },
];

// This was also missing and causing the build error
export const TRUST_SIGNALS = [
  { icon: "verified", title: "100% Authentic", desc: "Sourced directly from authorized distributors in Seoul." },
  { icon: "local_shipping", title: "Fast Delivery", desc: "Same-day dispatch for orders within Dhaka metro area." },
  { icon: "support_agent", title: "Expert Advice", desc: "Talk to our skin specialists for a personalized routine." },
  { icon: "assignment_return", title: "Easy Returns", desc: "7-day no-hassle returns on unopened products." },
];

export const SPRING_MOBILE_ITEMS = [
  {
    id: "spring-1",
    name: "Rosewater Essence",
    description: "A delicate bloom of hydration for tired skin.",
    imgUrl: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800",
    buttonText: "Discover Ritual",
  },
  {
    id: "spring-2",
    name: "Gilded Clay Mask",
    description: "Purify with the touch of the Midas ritual.",
    imgUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800",
    buttonText: "Discover Ritual",
  },
];

export const SPRING_DESKTOP_ITEMS = [
  { id: "s-desk-1", label: "New Season", name: "Water Bank Cream", price: "৳ 3,200", imgUrl: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=600" },
  { id: "s-desk-2", label: "Editors Choice", name: "Glass Glow Elixir", price: "৳ 4,500", imgUrl: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=600" },
  { id: "s-desk-3", label: "New Arrivals", name: "Galactomyces Toner", price: "৳ 2,800", imgUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600" },
  { id: "s-desk-4", label: "Best of Spring", name: "Calming Barrier Serum", price: "৳ 3,900", imgUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600" },
];


export const MOBILE_SLIDER_IMAGES = [
  {
    id: 0,
    headline: "THE GILDED COLLECTION",
    sub: "Summer Rituals 2026",
    bg: "from-[#3d2c00] to-[#1a1200]",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=1000",
    link: "/shop",
  },
  {
    id: 1,
    headline: "GLASS SKIN RITUAL",
    sub: "New Arrivals",
    bg: "from-[#2c1a1a] to-[#180e0e]",
    img: "https://images.unsplash.com/photo-1631730359585-38a4935cbbca?q=80&w=600",
    link: "/shop",
  }
];