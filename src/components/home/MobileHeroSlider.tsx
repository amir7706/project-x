"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export interface MobileHeroSlide {
  id: string | number;
  headline?: string;
  headlineColor?: string;
  sub?: string;
  img: string;
  link?: string | null;
  buttonText?: string;
  showButton?: boolean;
  contentPosition?: string;
  overlayOpacity?: string;
  imageFit?: "cover" | "contain" | "none";
}

interface MobileHeroSliderProps {
  slides?: MobileHeroSlide[];
  className?: string;
  showContent?: boolean;
}

export default function MobileHeroSlider({ 
  slides = [], 
  className = "", 
  showContent = true 
}: MobileHeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef(0);
  const isDragging = useRef(false);

  useEffect(() => { setMounted(true); }, []);

  // Auto-play logic
  useEffect(() => {
    if (!mounted || slides.length === 0) return;
    const id = setInterval(() => {
      setCurrent((s) => (s + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [mounted, slides.length]);

  // Enhanced Swipe Logic
  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const touchEndX = e.clientX;
    const distance = touchStartX.current - touchEndX;

    if (Math.abs(distance) > 50) {
      if (distance > 0) {
        setCurrent((s) => (s + 1) % slides.length);
      } else {
        setCurrent((s) => (s === 0 ? slides.length - 1 : s - 1));
      }
    }
    isDragging.current = false;
  };

  if (!mounted || slides.length === 0) {
    return <div style={{ height: '300px' }} className="bg-neutral-200 animate-pulse w-full" />;
  }

  return (
    <section 
      className={`relative w-full overflow-hidden bg-neutral-100 ${className}`}
      style={{ height: '300px', touchAction: 'pan-y' }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Optimized Image: removed unoptimized={true} and added proper sizing */}
          <Image
            src={s.img}
            alt={s.headline || "Promotion slide"}
            fill
            sizes="100vw"
            priority={i === 0}
            className={s.imageFit === 'none' ? '' : `object-${s.imageFit || 'cover'}`}
            draggable={false}
          />
          
          {showContent && (
            <div className={`absolute inset-0 flex flex-col px-8 z-20 transition-all duration-500 
              ${s.contentPosition || 'items-center justify-center'} 
              ${s.overlayOpacity || 'bg-black/10'} text-center`}
            >
              {s.sub && (
                <p className="text-[10px] uppercase tracking-widest text-white/90 mb-2 font-medium drop-shadow-md">
                  {s.sub}
                </p>
              )}
              
              {s.headline && (
                <h2 
                  className="text-3xl font-bold mb-6 leading-tight drop-shadow-lg"
                  style={{ color: s.headlineColor || '#ffffff' }}
                >
                  {s.headline}
                </h2>
              )}
              
              {s.link && s.showButton !== false && (
                <Link
                  href={s.link}
                  className="bg-white text-black px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors pointer-events-auto"
                >
                  {s.buttonText || 'Shop Collection'}
                </Link>
              )}
            </div>
          )}

          {/* Full slide link - placed behind button but over image */}
          {s.link && (
            <Link href={s.link} className="absolute inset-0 z-10" aria-label="View collection" />
          )}
        </div>
      ))}
      
      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? "bg-white w-6" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}