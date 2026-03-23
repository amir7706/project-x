"use client";
import React from 'react';
import Image from "next/image";
import Link from "next/link";

export interface CategoryItem {
  label: string;
  icon?: string;
  img?: string;
  active?: boolean;
  href?: string;
}

interface CategorySliderProps {
  title: string;
  subtitle?: string;
  showViewAll?: boolean;
  items: CategoryItem[];
  className?: string;
}

export default function CategorySlider({ 
  title, 
  subtitle, 
  showViewAll = false, 
  items = [], 
  className = "max-w-7xl mx-auto px-6 py-8 md:py-12" 
}: CategorySliderProps) {
  return (
    <section className={className}>
      {/* Header logic copied exactly from your old file */}
      <div className={`flex mb-6 md:mb-10 w-full ${showViewAll ? "flex-row items-center justify-between" : "flex-col items-center text-center"}`}>
        <div className={showViewAll ? "" : "text-center"}>
          {subtitle && (
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2 block">
              {subtitle}
            </span>
          )}
          <h2 className="text-xl md:text-3xl font-headline font-bold text-primary italic leading-tight">
            {title}
          </h2>
        </div>
        {showViewAll && (
          <Link href="/shop" className="text-[10px] uppercase tracking-widest text-secondary border-b border-primary-container pb-0.5">
            View All
          </Link>
        )}
      </div>

      {/* Slider logic: using 'hide-scrollbar' from your CSS utility */}
      <div className={`flex overflow-x-auto hide-scrollbar gap-6 md:gap-12 pb-4 md:pb-0 ${showViewAll ? "" : "md:justify-center md:flex-wrap md:overflow-visible"}`}>
        {items.map((item, index) => (
          <Link 
            key={index} 
            href={item.href || "#"} 
            className="group text-center flex-shrink-0 flex flex-col items-center"
          >
            {/* Circle UI: Exact p-1 and mb-3 from old file */}
            <div className={`w-16 h-16 md:w-24 md:h-24 rounded-full border p-1 mb-3 transition-all duration-500 ${
              item.active ? "border-primary-container" : "border-outline-variant group-hover:border-primary"
            }`}>
              <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden transition-all duration-700 ${
                item.active ? "bg-secondary-container" : "bg-surface-container-high grayscale group-hover:grayscale-0"
              }`}>
                {item.icon ? (
                  <span className="material-symbols-outlined text-2xl md:text-4xl text-primary font-light">
                    {item.icon}
                  </span>
                ) : item.img ? (
                  <Image 
                    alt={item.label} 
                    src={item.img} 
                    width={96} 
                    height={96} 
                    className="w-full h-full object-cover" 
                  />
                ) : null}
              </div>
            </div>
            
            {/* Label: tracking-widest and text-[10px] from old file */}
            <p className={`text-[10px] font-bold uppercase tracking-widest ${
              item.active ? "text-primary" : "text-secondary md:text-on-surface"
            }`}>
              {item.label}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}