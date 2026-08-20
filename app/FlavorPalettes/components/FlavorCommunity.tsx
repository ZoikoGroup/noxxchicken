import React from 'react';

export default function FlavorCommunity() {
  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 pt-12 pb-24 flex flex-col gap-12      ">
      
      {/* Main Section Header */}
      <h2 className="text-center text-[#333333] text-3xl font-semibold leading-10">
        Flavor Community
      </h2>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Most Loved Flavor Card */}
        <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] p-8 flex flex-col items-center text-center justify-center min-h-[176px]">
          <span className="text-[#E31E24] text-lg font-bold leading-6 mb-2">
            🏆 Most Loved Flavor
          </span>
          <h3 className="text-[#333333] text-2xl font-bold leading-10 mb-2">
            Spicy-Savory
          </h3>
          <p className="text-[#666666] text-sm font-normal leading-6">
            London&apos;s top choice this week
          </p>
        </div>

        {/* Trending Now Card */}
        <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] p-8 flex flex-col items-center text-center justify-center min-h-[176px]">
          <span className="text-[#E31E24] text-lg font-bold leading-6 mb-2 flex items-center gap-2">
            🔥 Trending Now
          </span>
          <h3 className="text-[#333333] text-2xl font-bold leading-10 mb-2">
            Mango Fusion
          </h3>
          <p className="text-[#666666] text-sm font-normal leading-6">
            45% increase in orders
          </p>
        </div>

        {/* Highest Rated Card */}
        <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] p-8 flex flex-col items-center text-center justify-center min-h-[176px]">
          <span className="text-[#E31E24] text-lg font-bold leading-6 mb-2">
            ⭐ Highest Rated
          </span>
          <h3 className="text-[#333333] text-2xl font-bold leading-10 mb-2">
            Ginger Heat Wings
          </h3>
          <p className="text-[#666666] text-sm font-normal leading-6">
            4.9/5 stars from 2,847 reviews
          </p>
        </div>

      </div>

      {/* Subheader */}
      <div className="text-center mt-4">
        <h3 className="text-[#333333] text-2xl font-bold leading-8">
          Share Your Flavor Journey
        </h3>
      </div>

      {/* Social Activity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Post 1: JordanM */}
        <div className="bg-[#F8F8F8] rounded-xl p-6 flex flex-col justify-between min-h-[128px]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#E31E24] to-amber-500 rounded-full flex items-center justify-center text-white text-base font-bold shrink-0">
              JM
            </div>
            <p className="text-[#333333] text-sm leading-6">
              <span className="font-bold">@JordanM</span> just completed the Sweet-Zesty<br />Trail! 🍋✨
            </p>
          </div>
          <div className="flex gap-2 mt-4 ml-16">
            <span className="bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-xl">
              #FlavorExplorer
            </span>
            <span className="bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-xl">
              #SweetZesty
            </span>
          </div>
        </div>

        {/* Post 2: AlexL */}
        <div className="bg-[#F8F8F8] rounded-xl p-6 flex flex-col justify-between min-h-[128px]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#E31E24] to-amber-500 rounded-full flex items-center justify-center text-white text-base font-bold shrink-0">
              AL
            </div>
            <p className="text-[#333333] text-sm leading-6">
              <span className="font-bold">@AlexL</span> unlocked the Spice Master badge! 🔥
            </p>
          </div>
          <div className="flex gap-2 mt-4 ml-16">
            <span className="bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-xl">
              #SpiceMaster
            </span>
            <span className="bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-xl">
              #HeatLevel5
            </span>
          </div>
        </div>

        {/* Post 3: SarahK */}
        <div className="bg-[#F8F8F8] rounded-xl p-6 flex flex-col justify-between min-h-[128px]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#E31E24] to-amber-500 rounded-full flex items-center justify-center text-white text-base font-bold shrink-0">
              SK
            </div>
            <p className="text-[#333333] text-sm leading-6">
              <span className="font-bold">@SarahK</span> discovered her perfect pairing:<br />Umami + Fresh! 🌿
            </p>
          </div>
          <div className="flex gap-2 mt-4 ml-16">
            <span className="bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-xl">
              #PerfectPair
            </span>
            <span className="bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-xl">
              #FlavorDiscovery
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}