"use client";
import React from 'react';
import Image from "next/image";
import FutureProductCard from "./FutureProductCard";

interface BrandSpotlightProps {
  brandName: string;
  description: string;
  mainImage: string;
  products: any[];
}

export default function BrandSpotlight({ brandName, description, mainImage, products }: BrandSpotlightProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Side: Brand Banner */}
        <div className="relative flex-1 min-h-[400px] rounded-3xl overflow-hidden group">
          <Image 
            src={mainImage} 
            alt={brandName} 
            fill 
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 md:p-12">
            <span className="text-white/80 uppercase tracking-[0.3em] text-[10px] font-bold mb-2">Brand Spotlight</span>
            <h2 className="text-white text-4xl md:text-6xl font-headline font-bold italic mb-4">{brandName}</h2>
            <p className="text-white/90 max-w-md text-sm leading-relaxed mb-6">{description}</p>
            <button className="w-fit bg-white text-black px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
              Shop Collection
            </button>
          </div>
        </div>

        {/* Right Side: Product Mini-Grid */}
        <div className="lg:w-[400px] grid grid-cols-2 gap-4">
          {products.slice(0, 4).map((p, i) => (
            <FutureProductCard key={i} {...p} className="shadow-none border-none p-0" />
          ))}
        </div>

      </div>
    </section>
  );
}