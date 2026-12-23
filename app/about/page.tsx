import React from 'react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16 px-4 max-w-4xl mx-auto space-y-12">
      {/* Header Section */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">About FarmConnect</h1>
        <p className="text-slate-600">Empowering local agriculture across The Gambia.</p>
      </div>

      {/* Three Content Divs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Div 1: Our Mission */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-2">
          <h2 className="font-bold text-emerald-600 text-lg">Direct Trading</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            We link smallholders straight to buyers. This cuts out unnecessary middleman fees so farmers take home more income.
          </p>
        </div>

        {/* Div 2: Regional Support */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-2">
          <h2 className="font-bold text-emerald-600 text-lg">Local Communities</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our platform supports dedicated farming networks across the West Coast, North Bank, and Central River divisions.
          </p>
        </div>

        {/* Div 3: Fresh Produce */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-2">
          <h2 className="font-bold text-emerald-600 text-lg">Fresh Harvests</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Buyers get fast access to authentic staple crops including Findi, local garden eggs, cassavas, and fresh hot peppers.
          </p>
        </div>
      </div>
    </div>
  );
}