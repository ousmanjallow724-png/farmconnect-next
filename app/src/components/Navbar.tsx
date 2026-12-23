"use client";
import React from 'react';
import Link from 'next/link';
import { useCart } from '../context/cartcontext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-slate-100 z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-slate-900">
          Farm<span className="text-emerald-600">Connect</span>
        </Link>
        
        <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-emerald-600">Home</Link>
          <Link href="/marketplace" className="hover:text-emerald-600">Marketplace</Link>
          <Link href="/services" className="hover:text-emerald-600">Services</Link>
          <Link href="/about" className="hover:text-emerald-600">About</Link>
          <Link href="/contact" className="hover:text-emerald-600">Contact</Link>
          
          {/* Live Cart Counter Badge */}
          {/* <Link href="/marketplace" className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg flex items-center gap-2 font-bold select-none">
            🛒 Basket <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full"></span>
          </Link> */}
        </div>
      </div>
    </nav>
  );
}