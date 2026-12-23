import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 mt-auto border-t border-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Column 1: Brand Info */}
        <div className="space-y-3">
          <h3 className="text-white text-lg font-bold tracking-tight">
            Farm<span className="text-emerald-500">Connect</span>
          </h3>
          <p className="text-sm leading-relaxed max-w-sm">
            Connecting local smallholder farmers directly to buyers across agricultural networks to ensure fresh produce and fair pricing.
          </p>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
            <li><Link href="/marketplace" className="hover:text-emerald-400 transition-colors">Marketplace</Link></li>
            <li><Link href="/services" className="hover:text-emerald-400 transition-colors">Services</Link></li>
            <li><Link href="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Regional Scope */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Regional Coverage</h4>
          <p className="text-sm leading-relaxed">
            Proudly supporting farming communities across the West Coast, North Bank, and Central River divisions.
          </p>
        </div>

      </div>

      {/* Bottom Rights Bar */}
      <div className="max-w-7xl mx-auto border-t border-slate-900 mt-8 pt-6 text-center text-xs tracking-wide">
        {/* <p>&copy; {new Date().getFullYear()} FarmConnect. All rights reserved.</p> */}
        <p>&copy; 2026 FarmConnect. All rights reserved.</p>s
      </div>
    </footer>
  );
}