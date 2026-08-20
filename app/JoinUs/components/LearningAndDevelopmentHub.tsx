// components/LearningAndDevelopmentHub.tsx
import React from "react";

export default function LearningAndDevelopmentHub() {
  return (
    <section className="w-full min-h-[1100px] bg-[#FFF8F0] flex justify-center items-center py-12 relative overflow-hidden">
      <div className="w-[1440px] relative bg-[#FFF8F0] mx-auto">
        <div className="w-[1360px] mx-auto relative px-10 flex flex-col items-center">
          
          <div className="w-[1360px] h-[853.72px] relative">
            
            {/* Header */}
            <div className="w-[600px] h-10 left-[380px] top-[1px] absolute text-center justify-center text-zinc-800 text-3xl font-semibold font-['Inter'] leading-10 whitespace-nowrap">
              Learning &amp; Development Hub
            </div>
            
            <div className="w-[700px] h-12 left-[370px] top-[64.60px] absolute text-center justify-center text-stone-500 text-lg font-normal font-['Inter'] leading-7 whitespace-nowrap">
              Powered by AI to create personalized learning paths for your career growth
            </div>

            {/* Card 1: New Hire Journey */}
            <div className="w-96 left-[40px] top-[169.19px] absolute bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">🎓</span>
                <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8">
                  New Hire Journey
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-green-600 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Noxx Culture &amp; Values</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-blue-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Ginger Fusion Techniques</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Customer Service Excellence</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Food Safety &amp; Standards</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <div className="w-full h-1.5 bg-neutral-200 rounded-[3px] overflow-hidden mb-2">
                  <div className="w-1/4 h-1.5 bg-gradient-to-r from-red-600 to-amber-500 rounded-[3px]"></div>
                </div>
                <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">1 of 4 modules complete</span>
              </div>
            </div>

            {/* Card 2: Leadership Development */}
            <div className="w-96 left-[476.66px] top-[169.19px] absolute bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">⭐</span>
                <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8">
                  Leadership Development
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Team Management Basics</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Performance Coaching</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Conflict Resolution</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Business Operations</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="bg-red-100 px-4 py-2 rounded-2xl">
                  <span className="text-red-600 text-xs font-semibold font-['Inter'] leading-5">Unlock at Team Lead level</span>
                </div>
              </div>
            </div>

            {/* Card 3: Culinary Mastery */}
            <div className="w-96 left-[913.33px] top-[169.19px] absolute bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">🍳</span>
                <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8">
                  Culinary Mastery
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-green-600 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Knife Skills &amp; Prep</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-green-600 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Ginger Flavor Profiles</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-blue-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Advanced Spice Blending</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">Menu Innovation Workshop</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <div className="w-full h-1.5 bg-neutral-200 rounded-[3px] overflow-hidden mb-2">
                  <div className="w-3/4 h-1.5 bg-gradient-to-r from-red-600 to-amber-500 rounded-[3px]"></div>
                </div>
                <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">3 of 4 modules complete</span>
              </div>
            </div>

            {/* AI Recommendations Header */}
            <div className="w-96 h-7 left-[494px] top-[578.35px] absolute text-center justify-center text-zinc-800 text-2xl font-bold font-['Inter'] leading-8">
              AI Learning Recommendations
            </div>

            {/* Bottom Card 1 */}
            <div className="w-[625px] h-52 left-[40px] top-[638.53px] absolute bg-gradient-to-r from-red-600 to-amber-500 rounded-xl p-8 flex flex-col justify-between shadow-md">
              <div>
                <h4 className="text-white text-lg font-semibold font-['Inter'] leading-6 mb-2">
                  Recommended for you:
                </h4>
                <p className="text-white opacity-90 text-base font-normal font-['Inter'] leading-6">
                  Based on your role as Kitchen Crew, we suggest completing &quot;Advanced Spice Blending&quot; to prepare for Team Lead opportunities.
                </p>
              </div>
              <button className="w-36 h-11 bg-white rounded-md flex items-center justify-center hover:bg-neutral-100 transition-colors">
                <span className="text-red-600 text-base font-semibold font-['Inter']">Start Module</span>
              </button>
            </div>

            {/* Bottom Card 2 */}
            <div className="w-[625px] h-52 left-[695px] top-[638.53px] absolute bg-gradient-to-r from-red-600 to-amber-500 rounded-xl p-8 flex flex-col justify-between shadow-md">
              <div>
                <h4 className="text-white text-lg font-semibold font-['Inter'] leading-6 mb-2">
                  Skill Gap Analysis:
                </h4>
                <p className="text-white opacity-90 text-base font-normal font-['Inter'] leading-6">
                  To reach Store Manager level, consider developing your business operations knowledge and team management skills.
                </p>
              </div>
              <button className="w-48 h-12 rounded-md border-2 border-white flex items-center justify-center hover:bg-white/10 transition-colors">
                <span className="text-white text-base font-semibold font-['Inter']">View Learning Path</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}