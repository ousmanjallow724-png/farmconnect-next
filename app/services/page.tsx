import React from 'react';

export default function Services() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16 px-4 max-w-4xl mx-auto space-y-12">
      {/* Page Title */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Our Services</h1>
        <p className="text-slate-600">How FarmConnect helps farmers and buyers trade directly.</p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Box 1: For Farmers */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-3">
          <div className="text-2xl">🧑‍🌾</div>
          <h2 className="text-xl font-bold text-slate-900">For Farmers</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            We give you a free digital shop to list your harvest prices. You can bypass middlemen, sell directly to consumers, and keep 100% of your earnings.
          </p>
        </div>

        {/* Box 2: For Buyers */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-3">
          <div className="text-2xl">🛒</div>
          <h2 className="text-xl font-bold text-slate-900">For Buyers</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            You get direct access to fresh crops straight from regional gardens. Enjoy fair local prices in Dalasi with completely transparent sourcing.
          </p>
        </div>

      </div>

      {/* Logistics Box */}
      <div className="bg-emerald-950 text-emerald-100 p-6 rounded-xl text-center">
        <h3 className="font-bold text-white mb-1">Transport & Coordination</h3>
        <p className="text-sm text-emerald-200/90 max-w-2xl mx-auto">
          We help coordinate collection points across the West Coast, North Bank, and Central River divisions to safely move produce from the farm straight to buyers.
        </p>
      </div>
    </div>
  );
}