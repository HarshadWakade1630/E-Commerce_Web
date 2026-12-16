'use client';

import React, { useState } from 'react';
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
  const [showAllCities, setShowAllCities] = useState(false);

  return (
    <div className="w-full bg-white text-slate-900" id="homesec">
      {/* 1. EDITORIAL IMPACT + TWO ACTION BUTTONS */}
      <section className="relative w-full bg-gradient-to-b from-yellow-50/60 via-amber-50/20 to-white py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-16 overflow-hidden border-t border-yellow-100">
        <div className="max-w-7xl mx-auto text-center space-y-5 sm:space-y-6 lg:space-y-7">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-amber-600/90">
            Better Food For More People
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] font-extrabold tracking-tight text-slate-900 max-w-4xl lg:max-w-5xl mx-auto leading-[1.08] sm:leading-[1.06] px-1">
            Connecting every{' '}
            <span className="text-amber-400">craving</span> with the city’s best kitchens.
          </h2>

          <p className="text-xs sm:text-base lg:text-lg text-slate-600 max-w-md sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed font-normal px-2">
            For over a decade, we have built the technology backbone powering neighborhood restaurants, delivery partners, and millions of daily meals.
          </p>

          {/* Two Responsive Link Buttons: Compact on Mobile & Tablet, Standard on Desktop */}
          <div className="flex flex-row flex-wrap items-center justify-center gap-2 lg:gap-3 pt-1 sm:pt-2">
            <Link
              href="/food"
              className="px-3.5 py-1.5 lg:px-6 lg:py-2.5 rounded-md lg:rounded-lg text-[11px] sm:text-xs lg:text-sm font-semibold bg-yellow-300 text-slate-900 hover:bg-yellow-400 transition-colors inline-flex items-center justify-center gap-1.5 lg:gap-2 shadow-2xs whitespace-nowrap"
            >
              <span>Food</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>

            <Link
              href="/restaurant"
              className="px-3.5 py-1.5 lg:px-6 lg:py-2.5 rounded-md lg:rounded-lg text-[11px] sm:text-xs lg:text-sm font-semibold bg-yellow-50/70 text-amber-800 border border-yellow-300/80 hover:bg-yellow-100/70 transition-colors inline-flex items-center justify-center gap-1.5 lg:gap-2 whitespace-nowrap"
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

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5 lg:gap-3.5">
            {CITIES.map((city, index) => (
              <Link
                key={city}
                href={`/restaurant?city=${encodeURIComponent(city.toLowerCase())}`}
                className={`${
                  !showAllCities && index >= 4 ? 'hidden lg:flex' : 'flex'
                } items-center justify-between gap-2 px-3 py-2 lg:px-5 lg:py-4 rounded-lg lg:rounded-xl bg-white border border-yellow-200/60 hover:border-yellow-400 hover:bg-yellow-50/40 hover:shadow-xs transition-all group`}
              >
                <span className="text-xs lg:text-sm font-medium text-slate-800 group-hover:text-amber-700 truncate">
                  {city}
                </span>
                <span className="text-slate-400 group-hover:text-amber-500 text-xs lg:text-sm shrink-0">
                  &rsaquo;
                </span>
              </Link>
            ))}

            {/* Small circle 3-dot expand / plain text "Show less" below desktop */}
            {!showAllCities ? (
              <div className="lg:hidden flex items-center">
                <button
                  type="button"
                  onClick={() => setShowAllCities(true)}
                  aria-label="Show more cities"
                  className="w-7 h-7 rounded-full border border-yellow-300/80 bg-white flex items-center justify-center text-amber-800 text-xs leading-none cursor-pointer"
                >
                  &bull;&bull;&bull;
                </button>
              </div>
            ) : (
              <div className="lg:hidden flex items-center">
                <button
                  type="button"
                  onClick={() => setShowAllCities(false)}
                  className="text-xs font-medium text-amber-800 cursor-pointer"
                >
                  Show less
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeSections;