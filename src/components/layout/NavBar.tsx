"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  const bottomLinks = [
    { href: "/", label: "Home", icon: "home" },
    { href: "/shop", label: "Shop", icon: "grid_view" },
    { href: "/play", label: "Play", icon: "play_circle" },
    { href: "/cart", label: "Cart", icon: "shopping_bag" },
    { href: "/profile", label: "Profile", icon: "person" },
  ];

  return (
    <>
      {/* ── DESKTOP ANNOUNCEMENT + NAV ── */}
      <div className="hidden md:block fixed top-0 w-full z-50">
        <div className="bg-[#1B1C1C] text-white text-[10px] uppercase tracking-widest py-2 text-center">
          Free delivery on orders over ৳5,000 · 100% Authentic Korean Beauty
        </div>
        <nav className="glass-nav border-b border-outline-variant/10 bg-white/70 backdrop-blur-md">
          <div className="flex justify-between items-center px-6 h-16 w-full max-w-7xl mx-auto">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-xl font-bold tracking-tighter text-primary font-headline">
                Aura Gilded
              </Link>
              <div className="hidden lg:flex items-center space-x-6">
                {[
                  { href: "/shop", label: "Best Selling" },
                  { href: "/profile", label: "Shop All" },
                ].map(({ href, label }) => (
                  <Link 
                    key={href} 
                    href={href} 
                    className={`text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors ${pathname === href ? "text-primary border-b border-primary pb-0.5" : "text-secondary"}`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-5">
              <div className="relative hidden md:block">
                <Link href="/search">
                  <input
                    className="bg-surface-container-low border-none text-xs rounded-full py-2 px-4 w-64 focus:ring-1 focus:ring-primary/30 cursor-pointer outline-none"
                    placeholder="Search products..."
                    type="text"
                    readOnly
                  />
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-sm text-secondary">search</span>
                </Link>
              </div>
              <Link href="/profile" className="material-symbols-outlined text-secondary hover:text-primary transition-colors">favorite</Link>
              <Link href="/cart" className="relative text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">shopping_bag</span>
                <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[8px] w-4 h-4 flex items-center justify-center rounded-full">2</span>
              </Link>
              <Link href="/profile" className="material-symbols-outlined text-secondary hover:text-primary transition-colors">person</Link>
            </div>
          </div>
        </nav>
      </div>

      {/* ── MOBILE TOP APP BAR ── */}
        <header className="md:hidden fixed top-0 w-full z-50 bg-[#F9F9F9] border-b border-outline-variant/10 shadow-sm">
          <div className="flex items-center justify-between px-6 h-16 w-full text-primary">
            <Link href="/search" className="active:scale-95 duration-200">
              <span className="material-symbols-outlined">search</span>
            </Link>
            <Link href="/" className="text-2xl font-headline tracking-tight font-bold">Aura Gilded</Link>
            <Link href="/cart" className="active:scale-95 duration-200 relative">
              <span className="material-symbols-outlined">shopping_bag</span>
              <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[8px] w-4 h-4 flex items-center justify-center rounded-full">2</span>
            </Link>
          </div>
        </header>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center pt-3 pb-6 bg-white/90 backdrop-blur-xl border-t border-outline-variant/15 z-50">
        {bottomLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center justify-center transition-colors active:scale-90 duration-200 ${active ? "text-primary font-bold" : "text-secondary hover:text-primary"}`}
            >
              <span 
                className="material-symbols-outlined mb-1" 
                style={active ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {link.icon}
              </span>
              <span className="text-[10px] uppercase tracking-[0.05em]">{link.label}</span>
            </Link>
          );
        })}
      </nav>
      
      {/* REMOVED THE SPACER DIV FROM HERE */}
    </>
  );
}