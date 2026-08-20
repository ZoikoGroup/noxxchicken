// FranchiseOpportunities.tsx
import React from "react";

export default function FranchiseOpportunities() {
  return (
    <section className="w-full min-h-[796.72px] bg-[#FFF8F0] flex justify-center items-center py-12 relative overflow-hidden">
      <div className="w-[1440px] relative bg-[#FFF8F0] mx-auto">
        <div className="w-[1360px] mx-auto relative px-10">
          
          {/* Section Header */}
          <div className="w-full text-center mb-12">
            <h2 className="text-zinc-800 text-3xl font-semibold font-['Inter'] leading-10">
              Franchise &amp; Partnership Opportunities
            </h2>
          </div>

          {/* Content Container */}
          <div className="w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
            
            {/* Left Column: Info & Features */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8 mb-4">
                  Own Your Own Noxx Chicken
                </h3>
                <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6 mb-12">
                  Join our growing family of successful franchise partners and bring bold flavors to your community.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
                
                {/* Feature 1 */}
                <div className="flex flex-col">
                  <div className="text-zinc-800 text-3xl leading-[51.20px] mb-2">📊</div>
                  <h4 className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-1">
                    Ongoing Support
                  </h4>
                  <p className="text-stone-500 text-sm font-normal font-['Inter'] leading-6">
                    Dedicated franchise specialists<br />and peer network
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="flex flex-col">
                  <div className="text-zinc-800 text-3xl leading-[51.20px] mb-2">🌟</div>
                  <h4 className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-1">
                    Brand Recognition
                  </h4>
                  <p className="text-stone-500 text-sm font-normal font-['Inter'] leading-6">
                    Growing brand with loyal<br />customer base
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="flex flex-col">
                  <div className="text-zinc-800 text-3xl leading-[51.20px] mb-2">🤝</div>
                  <h4 className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-1">
                    Proven Business Model
                  </h4>
                  <p className="text-stone-500 text-sm font-normal font-['Inter'] leading-6">
                    Tested systems with strong ROI<br />across all locations
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="flex flex-col">
                  <div className="text-zinc-800 text-3xl leading-[51.20px] mb-2">🎓</div>
                  <h4 className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-1">
                    Comprehensive Training
                  </h4>
                  <p className="text-stone-500 text-sm font-normal font-['Inter'] leading-6">
                    Full support from operations<br />to marketing
                  </p>
                </div>

              </div>
            </div>

            {/* Right Column: Investment Calculator Card */}
            <div className="lg:col-span-5 bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-[30px] flex flex-col gap-6 relative">
              <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8">
                Investment Calculator
              </h3>

              {/* Preferred Location Type */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                  Preferred Location Type
                </label>
                <div className="w-full h-12 bg-zinc-100 rounded-md outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center px-[21px]">
                  <span className="text-neutral-400 text-base font-normal font-['Arial'] leading-4">
                    High Street
                  </span>
                </div>
              </div>

              {/* City/Region */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                  City/Region
                </label>
                <div className="w-full h-12 bg-zinc-100 rounded-md outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center px-[21px]">
                  <span className="text-neutral-400 text-base font-normal font-['Arial'] leading-4">
                    London
                  </span>
                </div>
              </div>

              {/* AI ROI Prediction Box */}
              <div className="w-full bg-stone-50 rounded-lg p-5 flex flex-col gap-4">
                <div className="text-red-600 text-lg font-semibold font-['Inter'] leading-6 flex items-center gap-2">
                  <span>✨</span> AI ROI Prediction
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-red-600 text-xl font-bold font-['Inter'] leading-8">£125K</span>
                    <span className="text-stone-500 text-xs font-normal font-['Inter'] leading-5 mt-1">Initial<br />Investment</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-red-600 text-xl font-bold font-['Inter'] leading-8">18-24</span>
                    <span className="text-stone-500 text-xs font-normal font-['Inter'] leading-5 mt-1">Months to<br />Break-Even</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-red-600 text-xl font-bold font-['Inter'] leading-8">22%</span>
                    <span className="text-stone-500 text-xs font-normal font-['Inter'] leading-5 mt-1">Projected<br />Annual ROI</span>
                  </div>
                </div>

                <p className="text-stone-500 text-xs font-normal italic font-['Inter'] leading-5 text-center">
                  *Based on location, foot traffic, and market trends
                </p>
              </div>

              {/* Schedule Consultation Button */}
              <button className="w-full h-12 bg-red-600 rounded-md flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
                <span className="text-white text-base font-semibold font-['Inter']">
                  Schedule Consultation
                </span>
              </button>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}