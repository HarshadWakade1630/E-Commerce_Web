'use client';

import React from 'react';
import Link from 'next/link';

const CITIES = [
  'Mumbai',
  'Bengaluru',
  'Delhi NCR',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Chhatrapati Sambhajinagar',
  'Nagpur',
  'Indore',
];

export const HomeSections: React.FC = () => {
  return (
    <div className="w-full bg-white text-slate-900" id="homesec">
      {/* 1. EDITORIAL IMPACT + TWO ACTION BUTTONS */}
      <section className="relative w-full bg-gradient-to-b from-yellow-50/60 via-amber-50/20 to-white py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-16 overflow-hidden border-t border-yellow-100">
        <div className="max-w-7xl mx-auto text-center space-y-5 sm:space-y-7">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-amber-600/90">
            Better Food For More People
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.12] sm:leading-[1.08] px-1">
            Connecting every{' '}
            <span className="text-amber-400">craving</span> with the city’s best kitchens.
          </h2>

          <p className="text-sm sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal px-2">
            For over a decade, we have built the technology backbone powering neighborhood restaurants, delivery partners, and millions of daily meals.
          </p>

          {/* Two Responsive Link Buttons: Food & Restaurant */}
          <div className="flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 max-w-xs sm:max-w-none mx-auto">
            <Link
              href="/food"
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-sm font-semibold bg-yellow-300 text-slate-900 hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 shadow-2xs"
            >
              <span>Food</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>

            <Link
              href="/restaurant"
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-sm font-semibold bg-yellow-50/70 text-amber-800 border border-yellow-300/80 hover:bg-yellow-100/70 transition-colors flex items-center justify-center gap-2"
            >
              <span>Restaurant</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. POPULAR CITIES DIRECTORY */}
      <section className="w-full bg-yellow-50/25 py-14 sm:py-20 px-4 sm:px-8 lg:px-16 border-t border-yellow-100/80">
        <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
          <div className="space-y-1.5 text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
              Popular cities we operate in
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Select a city to browse top-rated local restaurants and trending dishes.
            </p>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {CITIES.map((city) => (
              <Link
                key={city}
                href={`/restaurant?city=${encodeURIComponent(city.toLowerCase())}`}
                className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-white border border-yellow-200/60 hover:border-yellow-400 hover:bg-yellow-50/40 hover:shadow-xs transition-all group"
              >
                <span className="text-sm font-medium text-slate-800 group-hover:text-amber-700 truncate">
                  {city}
                </span>
                <span className="text-slate-400 group-hover:text-amber-500 text-sm shrink-0">
                  &rsaquo;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeSections;
