import React from 'react';
import Link from 'next/link';
import heroImage from "./src/assets/fr2.jpeg";

export default function Home() {
  return (
    <div className="bg-white min-h-screen font-sans overflow-x-hidden">
      
      <section className="relative pt-36 pb-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[85vh]">
        
        {/* Backdrop Layer */}
        <div className="absolute right-0 top-0 w-full lg:w-[45vw] h-[85vh] bg-[#f2f8f5] rounded-bl-[120px] lg:rounded-bl-[240px] -z-10" />

        {/* Left Column Content */}
        <div className="lg:col-span-6 space-y-6 text-left max-w-xl">
          <div className="inline-flex items-center gap-2 bg-[#eef7f2] border border-[#d6ebd3] px-3.5 py-1.5 rounded-full shadow-2xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-800 font-semibold text-xs tracking-wider uppercase">
              📍 Direct Delivery across The Gambia
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black text-slate-900 tracking-tight leading-[1.1]">
            Fresh Produce for Your <span className="text-emerald-600 block sm:inline">Beloved Family</span>
          </h1>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-lg">
            Hand-picked quality staples delivered straight from local smallholders and garden collectives to your doorstep. Authentic, healthy foods priced honestly in Gambian Dalasi.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link 
              href="/marketplace" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all shadow-md shadow-emerald-700/10 active:scale-95 text-center"
            >
              Shop Now 🛒
            </Link>
            <Link 
              href="/contact" 
              className="bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm px-7 py-3.5 rounded-full transition-all border border-slate-200 text-center shadow-2xs active:scale-95"
            >
              Order via Support 💬
            </Link>
          </div>

          <div className="pt-8 border-t border-slate-100 flex items-center gap-4 text-xs font-semibold text-slate-400">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm">🧑‍🌾</div>
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm">🛒</div>
            </div>
            <p>Trusted by local farming collectives across West Coast & North Bank divisions</p>
          </div>
        </div>

        {/* Right Column Image Circle */}
        <div className="lg:col-span-6 flex justify-center items-center">
          <div className="w-80 h-80 sm:w-[400px] sm:h-[400px] rounded-full overflow-hidden bg-[#1e4634] border-[10px] border-white shadow-2xl flex items-center justify-center">
            <img 
              src={heroImage.src}
              alt="Fresh Gambian Market Produce" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </section>

    </div>
  );
}