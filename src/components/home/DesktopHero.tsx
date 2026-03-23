import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface DesktopHeroProps {
  data?: {
    showDesktopHero?: boolean | null;
    mainHero?: {
      image?: any;
      badge?: string | null;
      badgeColor?: string | null;
      headline?: string | null;
      headlineColor?: string | null;
      buttonText?: string | null;
      link?: string | null;
    } | null;
    rightCard1?: {
      image?: any;
      eyebrow?: string | null;
      headline?: string | null;
      overlay?: string | null;
      link?: string | null;
    } | null;
    rightCard2?: {
      image?: any;
      eyebrow?: string | null;
      headline?: string | null;
      overlay?: string | null;
      link?: string | null;
    } | null;
  } | null;
}

export default function DesktopHero({ data }: DesktopHeroProps) {
  // Don't render if disabled
  if (!data || data.showDesktopHero === false) {
    return null;
  }

  const mainHero = data?.mainHero || {};
  const card1 = data?.rightCard1 || {};
  const card2 = data?.rightCard2 || {};

  const getImageUrl = (img: any) => {
    if (!img) return '';
    if (typeof img === 'string') return img;
    return img.url?.replace(/^http:\/\/[^/]+/, '') || '';
  };

  return (
    <section className="hidden md:block max-w-7xl mx-auto px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[550px]">
        
        {/* Main Large Card */}
        <div className="lg:col-span-3 relative rounded-xl overflow-hidden group">
          {mainHero.image ? (
            <Image
              alt={mainHero.headline || "Hero"}
              src={getImageUrl(mainHero.image)}
              fill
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
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center p-12">
            <div className="max-w-md">
              {mainHero.badge && (
                <span className={`inline-block ${mainHero.badgeColor || 'bg-primary-container'} text-on-primary-container px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4`}>
                  {mainHero.badge}
                </span>
              )}
              <h1 className="text-5xl md:text-6xl font-headline font-bold text-white mb-6 leading-tight" style={{ color: mainHero.headlineColor || '#ffffff' }}>
                {mainHero.headline || 'Gilded Alchemy.'}
              </h1>
              {mainHero.buttonText ? (
                <Link href={mainHero.link || '#'} className="gold-gradient text-white px-8 py-3 rounded-sm font-bold tracking-widest uppercase text-[10px]">
                  {mainHero.buttonText}
                </Link>
              ) : (
                <button className="gold-gradient text-white px-8 py-3 rounded-sm font-bold tracking-widest uppercase text-[10px]">
                  Shop Now
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Side Column Cards */}
        <div className="hidden lg:flex flex-col gap-4">
          {/* Flash Sale Card */}
          <Link href={card1.link || '#'} className="flex-1 bg-secondary-container rounded-xl overflow-hidden relative group cursor-pointer">
            {card1.image ? (
              <Image
                alt={card1.headline || "Card"}
                src={getImageUrl(card1.image)}
                fill
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" alt="Flash Sale" />
            )}
            <div className={`absolute inset-0 ${card1.overlay || 'bg-black/20'} flex flex-col justify-end p-6`}>
              {card1.eyebrow && (
                <p className="text-white text-[10px] uppercase tracking-widest font-bold mb-1">{card1.eyebrow}</p>
              )}
              <h3 className="text-white text-xl font-headline font-bold leading-none">{card1.headline || 'Up to 40% Off'}</h3>
            </div>
          </Link>
          
          {/* New Brand Card */}
          <Link href={card2.link || '#'} className="flex-1 bg-[#1b1c1c] rounded-xl overflow-hidden relative group cursor-pointer">
            {card2.image ? (
              <Image
                alt={card2.headline || "Card"}
                src={getImageUrl(card2.image)}
                fill
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <img src="https://images.unsplash.com/photo-1611080626919-7cf5a96aa5d6" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="New Brand" />
            )}
            <div className={`absolute inset-0 ${card2.overlay || 'bg-black/20'} flex flex-col justify-end p-6`}>
              {card2.eyebrow && (
                <p className="text-primary-container text-[10px] uppercase tracking-widest font-bold mb-1">{card2.eyebrow}</p>
              )}
              <h3 className="text-white text-xl font-headline font-bold leading-none">{card2.headline || 'The Galactomyces'}</h3>
            </div>
          </Link>
        </div>

      </div>
    </section>
  );
}
