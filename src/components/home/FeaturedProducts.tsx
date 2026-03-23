import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

type Product = {
  id: string
  name: string
  slug: string
  baseSellingPrice: number
  baseOriginalPrice: number
  imageUrl: string
}

interface FeaturedProductsProps {
  products: Product[]
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products }) => {
  // Handle empty state
  if (!products || products.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">
            Featured Products
          </span>
          <h2 className="text-3xl md:text-5xl font-headline font-bold italic text-primary mt-2">
            Our Top Picks
          </h2>
        </div>
        <div className="text-center py-12 border border-dashed border-outline-variant rounded-2xl">
          <p className="text-on-surface-variant">No featured products available yet.</p>
          <p className="text-sm text-on-surface-variant mt-2">
            Mark products as "Featured" in the admin panel to see them here.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
      <div className="text-center mb-12">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">
          Featured Products
        </span>
        <h2 className="text-3xl md:text-5xl font-headline font-bold italic text-primary mt-2">
          Our Top Picks
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          // Use a fallback image if imageUrl is empty
          const imageSrc = product.imageUrl || '/placeholder-product.jpg'

          return (
            <div key={product.id} className="group relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-container-high">
                <Image
                  src={imageSrc}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  onError={(e) => {
                    // Fallback to placeholder on error
                    const target = e.target as HTMLImageElement
                    target.src = '/placeholder-product.jpg'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    href={`/product/${product.slug}`}
                    className="block w-full bg-primary text-on-primary py-2 rounded-lg text-sm font-medium text-center hover:bg-primary-dark transition-colors"
                  >
                    View Product
                  </Link>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-medium text-on-surface line-clamp-2">{product.name}</h3>
                <div className="flex gap-2 mt-1">
                  <span className="text-sm text-primary font-bold">
                    ${product.baseSellingPrice.toFixed(2)}
                  </span>
                  {product.baseOriginalPrice > product.baseSellingPrice && (
                    <span className="text-sm text-on-surface-variant line-through">
                      ${product.baseOriginalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FeaturedProducts
