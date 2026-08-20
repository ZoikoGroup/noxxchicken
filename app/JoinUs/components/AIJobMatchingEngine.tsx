// AIJobMatchingEngine.tsx
import React from "react";

export default function AIJobMatchingEngine() {
  return (
    <section className="w-full min-h-[1250px] flex justify-center items-center bg-[#FFF8F0] relative overflow-hidden py-12">
      <div className="w-[1440px] relative bg-[#FFF8F0]">
        <div className="w-[1360px] mx-auto relative">
          
          {/* Header Section */}
          <div className="w-full flex flex-col items-center justify-center text-center mb-12">
            <h2 className="text-zinc-800 text-3xl font-semibold font-['Inter'] leading-10 mb-2">
              AI Job Matching Engine
            </h2>
            <p className="text-stone-500 text-lg font-light font-['Inter'] leading-7">
              Tell us about yourself and we&apos;ll find the perfect role that matches your
              <br />
              skills and career goals
            </p>
          </div>

          {/* Main Grid/Container */}
          <div className="w-[1200px] mx-auto flex gap-10 relative pb-10">
            
            {/* Left Box: Build Your Profile */}
            <div className="w-[580px] min-h-[853.66px] bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-[30px] relative">
              <div className="text-red-600 text-2xl font-bold font-['Inter'] leading-8 mb-6">
                Build Your Profile
              </div>

              {/* Experience Level & Preferred Department */}
              <div className="flex gap-4 mb-6">
                <div className="flex-1">
                  <label className="block text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-2">
                    Experience Level
                  </label>
                  <div className="w-full h-12 bg-zinc-100 rounded-md outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center px-[21px]">
                    <span className="text-black text-base font-normal font-['Arial'] leading-4">
                      Entry Level (0-2 years)
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-2">
                    Preferred Department
                  </label>
                  <div className="w-full h-12 bg-zinc-100 rounded-md outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center px-[21px]">
                    <span className="text-black text-base font-normal font-['Arial'] leading-4">
                      Any Department
                    </span>
                  </div>
                </div>
              </div>

              {/* Location Preference & Schedule Preference */}
              <div className="flex gap-4 mb-6">
                <div className="flex-1">
                  <label className="block text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-2">
                    Location Preference
                  </label>
                  <div className="w-full h-11 bg-white rounded-md outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center px-[17px] overflow-hidden">
                    <span className="text-neutral-500 text-base font-normal font-['Arial'] truncate w-full block">
                      London, Manchester, Birmingham...
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-2">
                    Schedule Preference
                  </label>
                  <div className="w-full h-12 bg-zinc-100 rounded-md outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center px-[21px]">
                    <span className="text-black text-base font-normal font-['Arial'] leading-4">
                      Full-time
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills & Interests */}
              <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6 mb-4">
                Skills &amp; Interests
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Customer Service</span>
                </div>
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Food Preparation</span>
                </div>
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Team Leadership</span>
                </div>
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Marketing</span>
                </div>
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Sales</span>
                </div>
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Operations</span>
                </div>
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Training</span>
                </div>
                <div className="h-9 px-4 bg-zinc-100 rounded-[20px] outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center justify-center">
                  <span className="text-black text-sm font-normal font-['Arial']">Social Media</span>
                </div>
              </div>

              {/* Upload CV Box */}
              <div className="w-full h-24 bg-stone-50 rounded-lg outline outline-2 outline-offset-[-2px] outline-neutral-200 flex items-center px-[22px] gap-6 mb-8">
                <button className="w-52 h-12 rounded-md outline outline-2 outline-offset-[-2px] outline-red-600 flex items-center justify-center cursor-pointer hover:bg-red-50 transition-colors">
                  <span className="text-red-600 text-base font-semibold font-['Inter']">Upload CV (Optional)</span>
                </button>
                <span className="text-stone-500 text-sm font-normal font-['Inter'] leading-6">or connect with LinkedIn</span>
              </div>

              {/* Apply Button */}
              <button className="w-full h-12 bg-red-600 rounded-md flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
                <span className="text-white text-base font-semibold font-['Inter']">Apply</span>
              </button>
            </div>

            {/* Right Side: Your AI Matches */}
            <div className="w-[580px] flex flex-col gap-6">
              <div className="text-red-600 text-2xl font-bold font-['Inter'] leading-8 mb-2">
                Your AI Matches
              </div>

              {/* Match 1: Kitchen Team Lead */}
              <div className="w-full h-64 bg-white rounded-xl shadow-[0px_4px_15px_0px_rgba(0,0,0,0.10)] border-l-4 border-green-600 p-6 relative">
                <div className="absolute left-[29px] top-[25px] flex flex-col items-center">
                  <span className="text-red-600 text-2xl font-bold font-['Inter'] leading-10">95%</span>
                  <span className="text-stone-500 text-xs font-normal font-['Inter'] uppercase leading-5">Match</span>
                </div>
                <div className="absolute left-[129px] top-[27px] text-red-600 text-lg font-semibold font-['Inter'] leading-6">Kitchen Team Lead</div>
                <div className="absolute left-[129px] top-[60.19px] text-stone-500 text-sm font-normal font-['Inter'] leading-6">📍 London Oxford Street</div>
                <div className="absolute left-[129px] top-[87.58px] text-zinc-800 text-sm font-bold font-['Inter'] leading-6">💰 £28,000 - £32,000</div>
                <div className="absolute left-[129px] top-[114.97px] text-neutral-600 text-base font-normal font-['Inter'] leading-6">
                  Lead our ginger fusion kitchen team,<br />ensuring quality and training new<br />chefs in our signature techniques.
                </div>
                <div className="absolute left-[129px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Leadership</div>
                <div className="absolute left-[216.19px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Culinary</div>
                <div className="absolute left-[287.14px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Full-time</div>
                <button className="absolute left-[427.81px] top-[25px] w-32 h-11 bg-red-600 rounded-md flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
                  <span className="text-white text-base font-semibold font-['Inter']">Apply Now</span>
                </button>
              </div>

              {/* Match 2: Store Operations Manager */}
              <div className="w-full h-64 bg-white rounded-xl shadow-[0px_4px_15px_0px_rgba(0,0,0,0.10)] border-l-4 border-yellow-400 p-6 relative">
                <div className="absolute left-[29px] top-[25px] flex flex-col items-center">
                  <span className="text-red-600 text-2xl font-bold font-['Inter'] leading-10">87%</span>
                  <span className="text-stone-500 text-xs font-normal font-['Inter'] uppercase leading-5">Match</span>
                </div>
                <div className="absolute left-[129px] top-[27px] text-red-600 text-lg font-semibold font-['Inter'] leading-6">Store Operations Manager</div>
                <div className="absolute left-[129px] top-[60.19px] text-stone-500 text-sm font-normal font-['Inter'] leading-6">📍 Manchester City Centre</div>
                <div className="absolute left-[129px] top-[87.58px] text-zinc-800 text-sm font-bold font-['Inter'] leading-6">💰 £32,000 - £38,000</div>
                <div className="absolute left-[129px] top-[114.97px] text-neutral-600 text-base font-normal font-['Inter'] leading-6">
                  Oversee daily operations, manage<br />team schedules, and ensure<br />exceptional customer experience.
                </div>
                <div className="absolute left-[129px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Management</div>
                <div className="absolute left-[227.30px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Operations</div>
                <div className="absolute left-[313.53px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Full-time</div>
                <button className="absolute left-[420.36px] top-[25px] w-32 h-12 rounded-md outline outline-2 outline-offset-[-2px] outline-red-600 flex items-center justify-center cursor-pointer hover:bg-red-50 transition-colors">
                  <span className="text-red-600 text-base font-semibold font-['Inter']">Learn More</span>
                </button>
              </div>

              {/* Match 3: Brand Ambassador */}
              <div className="w-full h-64 bg-white rounded-xl shadow-[0px_4px_15px_0px_rgba(0,0,0,0.10)] border-l-4 border-cyan-600 p-6 relative">
                <div className="absolute left-[29px] top-[25px] flex flex-col items-center">
                  <span className="text-red-600 text-2xl font-bold font-['Inter'] leading-10">78%</span>
                  <span className="text-stone-500 text-xs font-normal font-['Inter'] uppercase leading-5">Match</span>
                </div>
                <div className="absolute left-[129px] top-[27px] text-red-600 text-lg font-semibold font-['Inter'] leading-6">Brand Ambassador</div>
                <div className="absolute left-[129px] top-[60.18px] text-stone-500 text-sm font-normal font-['Inter'] leading-6">📍 Birmingham &amp; Surrounding Areas</div>
                <div className="absolute left-[129px] top-[87.57px] text-zinc-800 text-sm font-bold font-['Inter'] leading-6">💰 £24,000 - £28,000 + bonuses</div>
                <div className="absolute left-[129px] top-[114.97px] text-neutral-600 text-base font-normal font-['Inter'] leading-6">
                  Represent Noxx Chicken at events,<br />social media content creation, and<br />community engagement.
                </div>
                <div className="absolute left-[129px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Marketing</div>
                <div className="absolute left-[209.89px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Creative</div>
                <div className="absolute left-[281.17px] top-[199.97px] px-3 py-1 bg-zinc-100 rounded-xl text-stone-500 text-xs font-normal font-['Inter']">Flexible</div>
                <button className="absolute left-[402.28px] top-[25px] w-40 h-12 rounded-md outline outline-2 outline-offset-[-2px] outline-red-600 flex items-center justify-center cursor-pointer hover:bg-red-50 transition-colors">
                  <span className="text-red-600 text-base font-semibold font-['Inter']">Save for Later</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}