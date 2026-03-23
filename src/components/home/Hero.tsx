"use client";
import React from "react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden bg-surface">
      {/* Background Image / Placeholder for Payload Media */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/20 z-10" /> {/* Subtle Overlay */}
        <img
          src="https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=2000" 
          alt="Luxury K-Beauty"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl">
        <h2 className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/90 mb-4 font-bold">
          Seoul&apos;s Finest Curations
        </h2>
        <h1 className="text-4xl md:text-7xl font-headline italic text-white mb-8 leading-tight">
          Gilded Alchemy <br /> for your Skin
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <Link 
            href="/shop" 
            className="gold-gradient text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
          >
            Shop the Collection
          </Link>
          <Link 
            href="/about" 
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/20 transition-all"
          >
            Our Story
          </Link>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <span className="material-symbols-outlined text-white/50 font-light">
          expand_more
        </span>
      </div>
    </section>
  );
}