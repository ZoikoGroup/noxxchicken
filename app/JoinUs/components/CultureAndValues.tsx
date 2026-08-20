// components/CultureAndValues.tsx
import React from "react";

export default function CultureAndValues() {
  return (
    <section className="w-full min-h-[900px] bg-[#FFF8F0] flex justify-center items-center py-12 relative overflow-hidden">
      <div className="w-[1440px] relative bg-[#FFF8F0] mx-auto">
        <div className="w-[1360px] mx-auto relative px-10 flex flex-col items-center">
          
          {/* Main Container matching the exact dimensions */}
          <div className="w-[1360px] h-[717.14px] relative">
            
            {/* Section Header */}
            <div className="w-80 h-10 left-[519.78px] top-[1px] absolute text-center justify-center text-zinc-800 text-3xl font-semibold font-['Inter'] leading-10">
              Our Culture &amp; Values
            </div>

            {/* Card 1: Sustainability Focus */}
            <div className="w-[625px] h-72 left-[40px] top-[91.60px] absolute bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] flex flex-col items-center pt-[44px]">
              <div className="text-zinc-800 text-5xl font-normal font-['Inter'] leading-[76.80px] mb-3">
                🌱
              </div>
              <div className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-8 mb-3 text-center">
                Sustainability Focus
              </div>
              <p className="w-[533.22px] text-center text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                We&apos;re committed to responsible practices that benefit our communities and<br />planet.
              </p>
            </div>

            {/* Card 2: Growth Mindset */}
            <div className="w-[625px] h-72 left-[695px] top-[91.60px] absolute bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] flex flex-col items-center pt-[44px]">
              <div className="text-zinc-800 text-5xl font-normal font-['Inter'] leading-[76.80px] mb-3">
                🚀
              </div>
              <div className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-8 mb-3 text-center">
                Growth Mindset
              </div>
              <p className="w-[544.03px] text-center text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                We invest in our people&apos;s development and celebrate career advancement at<br />every level.
              </p>
            </div>

            {/* Sub-header: Why Our Team Loves Working Here */}
            <div className="w-96 h-7 left-[481.44px] top-[444.58px] absolute text-center justify-center text-zinc-800 text-2xl font-bold font-['Inter'] leading-8">
              Why Our Team Loves Working Here
            </div>

            {/* Grid Item 1: Competitive salary */}
            <div className="w-80 h-24 left-[203px] top-[514.47px] absolute bg-white rounded-lg shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center px-5 gap-4">
              <span className="text-zinc-800 text-2xl font-normal font-['Inter'] leading-10">💰</span>
              <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                Competitive salary +<br />performance bonuses
              </p>
            </div>

            {/* Grid Item 2: Health & dental insurance */}
            <div className="w-80 h-24 left-[528px] top-[514.47px] absolute bg-white rounded-lg shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center px-5 gap-4">
              <span className="text-zinc-800 text-2xl font-normal font-['Inter'] leading-10">🏥</span>
              <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                Health &amp; dental insurance
              </p>
            </div>

            {/* Grid Item 3: Free meals during shifts */}
            <div className="w-80 h-24 left-[853px] top-[514.47px] absolute bg-white rounded-lg shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center px-5 gap-4">
              <span className="text-zinc-800 text-2xl font-normal font-['Inter'] leading-10">🍗</span>
              <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                Free meals during shifts
              </p>
            </div>

            {/* Grid Item 4: Professional development programs */}
            <div className="w-80 h-24 left-[853px] top-[626.47px] absolute bg-white rounded-lg shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center px-5 gap-4">
              <span className="text-zinc-800 text-2xl font-normal font-['Inter'] leading-10">📚</span>
              <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                Professional development<br />programs
              </p>
            </div>

            {/* Grid Item 5: Flexible scheduling options */}
            <div className="w-80 h-24 left-[203px] top-[626.47px] absolute bg-white rounded-lg shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center px-5 gap-4">
              <span className="text-zinc-800 text-2xl font-normal font-['Inter'] leading-10">⏰</span>
              <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                Flexible scheduling options
              </p>
            </div>

            {/* Grid Item 6: Team events & recognition programs */}
            <div className="w-80 h-24 left-[528px] top-[626.47px] absolute bg-white rounded-lg shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center px-5 gap-4">
              <span className="text-zinc-800 text-2xl font-normal font-['Inter'] leading-10">🎉</span>
              <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">
                Team events &amp; recognition<br />programs
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}