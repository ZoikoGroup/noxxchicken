import React from 'react';

export default function LoyaltyRewardsSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8A00] py-16 px-6         flex justify-center items-center">
      <div className="w-full max-w-[1200px] flex flex-col lg:flex-row items-center justify-center gap-[43px] lg:gap-[59px]">
        
        {/* Left Side: Mockup Reward Card */}
        <div className="relative w-[384px] h-[240px] flex-shrink-0">
          
          {/* Black Outer Box: Offset Top & Left */}
          <div className="absolute inset-0 bg-[#1A1A1A] rounded-[24px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.30)] transform -translate-x-2.5 -translate-y-2.5" />

          {/* White Main Card (Changed justify-between to justify-center with tight gap) */}
          <div className="relative w-full h-full bg-[#FFFFFF] rounded-[20px] shadow-md z-10 flex flex-col justify-center items-center text-center p-6 gap-3">
            
            {/* TOP ITEM: Orange Progress Bar & Label */}
            <div className="w-full flex flex-col items-center gap-1.5">
              <div className="w-full bg-[#E5E5E5] h-2 rounded-sm overflow-hidden">
                <div className="w-[60%] h-full bg-gradient-to-r from-[#E31E24] to-[#FF8A00] rounded-sm" />
              </div>
              <p className="text-[#666666] text-xs font-normal leading-4        ">
                Next reward: Free Meal
              </p>
            </div>

            {/* BOTTOM ITEM: 1,250 Points */}
            <div className="w-full flex flex-col items-center">
              <h3 className="text-[#E31E24] text-[48px] font-bold leading-none tracking-tight        ">
                1,250
              </h3>
              <p className="text-[#666666] text-sm font-normal leading-5         mt-1">
                Points
              </p>
            </div>

          </div>
        </div>

        {/* Right Side: Text & CTA Buttons */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-2 max-w-[480px]">
          <h2 className="text-[#FFFFFF] text-3xl sm:text-4xl font-bold leading-tight        ">
            Eat. Earn. Enjoy.
          </h2>
          <p className="text-[#FFFFFF] opacity-90 text-sm sm:text-base font-normal leading-6         mb-3">
            Every order brings you closer to free flavor.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto items-center">
            <button className="w-full sm:w-28 h-11 bg-[#FFFFFF] hover:bg-neutral-100 rounded-md flex items-center justify-center transition-colors">
              <span className="text-[#E31E24] text-sm font-semibold        ">
                Sign In
              </span>
            </button>

            <button className="w-full sm:w-56 h-11 rounded-md outline outline-2 outline-offset-[-2px] outline-[#FFFFFF] hover:bg-white/10 flex items-center justify-center transition-colors">
              <span className="text-[#FFFFFF] text-sm font-semibold        ">
                Join NoxxRewards™ Free
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}