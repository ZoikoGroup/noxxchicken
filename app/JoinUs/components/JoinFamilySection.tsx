// components/JoinFamilySection.tsx
import React from "react";

export default function JoinFamilySection() {
  return (
    <section className="w-full bg-gradient-to-r from-red-600 to-rose-700 flex justify-center items-center pt-16 pb-[69px] relative overflow-hidden">
      <div className="w-[1440px] relative mx-auto flex flex-col items-center">
        <div className="w-[1360px] mx-auto relative px-10 flex flex-col items-center pb-0">
          
          <div className="w-full max-w-[1220px] relative flex flex-col items-center pb-0">
            
            {/* Header */}
            <div className="text-center text-white text-3xl font-semibold font-['Inter'] leading-10 mb-3">
              Ready to Join Our Flavorful Family?
            </div>
            
            {/* Subheader */}
            <div className="max-w-[792.5px] opacity-90 text-center text-white text-lg font-normal font-['Inter'] leading-7 mb-10">
              Whether you&apos;re looking for your next career move or want to partner with us, we&apos;re excited to<br />hear from you
            </div>

            {/* Cards Container */}
            <div className="w-full relative mb-8 flex justify-center items-center gap-6 flex-wrap lg:flex-nowrap">
              
              {/* Card 1: Job Seekers */}
              <div className="w-[385px] h-[227px] bg-white rounded-xl shadow-lg pt-6 px-6 pb-6 flex flex-col items-center text-center">
                <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8 mb-2">
                  Job Seekers
                </h3>
                <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6 mb-5">
                  Find your perfect role with our AI matching<br />system
                </p>
                <button className="w-40 h-11 bg-red-600 hover:bg-red-700 transition-colors rounded-md flex items-center justify-center text-white text-base font-semibold font-['Inter'] mt-auto">
                  Browse All Jobs
                </button>
              </div>

              {/* Card 2: Franchise Partners */}
              <div className="w-[385px] h-[227px] bg-white rounded-xl shadow-lg pt-6 px-6 pb-6 flex flex-col items-center text-center">
                <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8 mb-2">
                  Franchise Partners
                </h3>
                <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6 mb-5">
                  Own your own Noxx Chicken and build your<br />business
                </p>
                <button className="w-56 h-11 bg-amber-500 hover:bg-amber-600 transition-colors rounded-md flex items-center justify-center text-white text-base font-semibold font-['Inter'] mt-auto">
                  Learn About Franchising
                </button>
              </div>

              {/* Card 3: Stay Connected */}
              <div className="w-[385px] h-[227px] bg-white rounded-xl shadow-lg pt-6 px-6 pb-6 flex flex-col items-center text-center">
                <h3 className="text-red-600 text-2xl font-bold font-['Inter'] leading-8 mb-2">
                  Stay Connected
                </h3>
                <p className="text-zinc-800 text-base font-normal font-['Inter'] leading-6 mb-5">
                  Get notified about new opportunities and<br />company updates
                </p>
                <button className="w-48 h-12 rounded-md border-2 border-red-600 hover:bg-red-50 transition-colors flex items-center justify-center text-red-600 text-base font-semibold font-['Inter'] mt-auto">
                  Join Talent Network
                </button>
              </div>

            </div>

            {/* Bottom Banner */}
            <div className="w-full max-w-[800px] h-16 bg-white/20 rounded-xl backdrop-blur-[5px] flex items-center justify-center px-6 mb-0">
              <p className="text-center">
                <span className="text-white text-base font-bold font-['Inter'] leading-6">
                  Join 2,000+ team members
                </span>
                <span className="text-white text-base font-normal font-['Inter'] leading-6">
                  {" "}already growing their careers with Noxx Chicken
                </span>
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}