import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hidden md:block bg-surface py-16 border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <Link href="/" className="block text-xl font-bold font-headline italic text-primary">
            Aura Gilded
          </Link>
          <p className="text-sm text-secondary leading-relaxed">
            Dhaka&apos;s premier destination for curated K-Beauty. 100% authentic Korean skincare, sourced directly from Seoul.
          </p>
          <div className="flex space-x-5">
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer transition-colors">social_leaderboard</span>
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer transition-colors">photo_camera</span>
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer transition-colors">play_arrow</span>
          </div>
        </div>

        {/* Shop Column */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Shop</h4>
          <ul className="space-y-3">
            {["All Products", "Best Sellers", "New Arrivals", "Summer Edit"].map((item) => (
              <li key={item}>
                <Link href="/shop" className="text-sm text-secondary hover:text-primary transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Help Column */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Help</h4>
          <ul className="space-y-3">
            {["Track Order", "Returns", "FAQ", "Contact Us"].map((item) => (
              <li key={item}>
                <Link href="#" className="text-sm text-secondary hover:text-primary transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Newsletter</h4>
          <div className="flex border-b border-outline-variant pb-2">
            <input 
              className="bg-transparent border-none text-[10px] uppercase tracking-widest focus:ring-0 flex-1 p-0 placeholder:text-outline-variant outline-none" 
              placeholder="Your email" 
              type="email" 
            />
            <button className="text-[10px] uppercase tracking-widest font-bold text-primary">Join</button>
          </div>
          <ul className="space-y-3 mt-8">
            {["Our Story", "Authenticity", "Sustainability", "Press"].map((item) => (
              <li key={item}>
                <Link href="#" className="text-sm text-secondary hover:text-primary transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-secondary">© {currentYear} Aura Gilded. All rights reserved.</p>
        <p className="text-xs text-secondary">100% Authentic · Sourced from Seoul</p>
      </div>
    </footer>
  );
}