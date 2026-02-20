import React from 'react';

export default function TrustIndicators() {
  return (
    <section className="border-y border-[#f3eee7] bg-white px-6 py-10 lg:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
        <div className="flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-warm-cream/50">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
            <span className="material-symbols-outlined text-2xl">check_circle</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-main">Verified Kitchens</h3>
            <p className="mt-1 text-sm text-text-secondary">Every cook is vetted for safety, identity, and kitchen quality standards.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-warm-cream/50">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <span className="material-symbols-outlined text-2xl">shield_person</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-main">Hygiene Rated</h3>
            <p className="mt-1 text-sm text-text-secondary">Strict hygiene inspections and food safety protocols for your peace of mind.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-warm-cream/50">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-red-500">
            <span className="material-symbols-outlined text-2xl">favorite</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-main">Authentic Taste</h3>
            <p className="mt-1 text-sm text-text-secondary">Real family recipes, cooked with love and devoid of industrial preservatives.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
