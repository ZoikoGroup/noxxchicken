import React from 'react';

export default function ReadyToTasteBanner() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-rose-700 py-20 px-4                        flex flex-col items-center justify-center">
      <div className="w-full max-w-[1360px] mx-auto flex flex-col items-center text-center gap-4">
        
        {/* Title */}
        <h2 className="text-white text-3xl font-semibold leading-10 max-w-[564px]">
          Ready to Taste Your Perfect Palette?
        </h2>

        {/* Subtitle */}
        <p className="text-white text-lg font-normal leading-7 opacity-90 max-w-[760px]">
          Order your flavor match now or visit us to experience the full Noxx Chicken flavor journey
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
          <button className="bg-white text-[#E31E24] px-8 py-3 rounded-md font-semibold text-base shadow-md hover:bg-gray-100 transition-colors">
            Order Your Flavor Match
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold text-base hover:bg-white/10 transition-colors">
            Find Your Nearest Store
          </button>
        </div>

      </div>
    </section>
  );
}