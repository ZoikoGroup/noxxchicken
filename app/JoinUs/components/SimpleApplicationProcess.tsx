// components/SimpleApplicationProcess.tsx
import React from "react";
import Image from "next/image";

export default function SimpleApplicationProcess() {
  return (
    <section className="w-full bg-white flex justify-center items-center py-12 relative overflow-hidden">
      <div className="w-[1440px] relative bg-white mx-auto">
        <div className="w-[1360px] mx-auto relative px-10 flex flex-col items-center">
          
          <div className="w-[1360px] h-[532.70px] relative">
            
            {/* Header */}
            <div className="w-96 h-10 left-[468.86px] top-[1px] absolute text-center justify-center text-zinc-800 text-3xl font-semibold font-['Inter'] leading-10">
              Simple Application Process
            </div>

            {/* Step 1: Apply Online */}
            <div className="size-48 left-[158px] top-[91.59px] absolute">
              <div className="size-14 left-[70px] top-0 absolute bg-gradient-to-br from-red-600 to-amber-500 rounded-[30px] flex items-center justify-center">
                <span className="text-white text-2xl font-bold font-['Inter'] leading-10">1</span>
              </div>
              <div className="w-36 h-7 left-[27.77px] top-[82px] absolute text-center text-red-600 text-2xl font-bold font-['Inter'] leading-8 whitespace-nowrap">
                Apply Online
              </div>
              <div className="w-48 h-16 left-[0.94px] top-[129.19px] absolute text-center text-stone-500 text-sm font-normal font-['Inter'] leading-6">
                Complete our quick<br />application or let our AI match<br />you to suitable roles
              </div>
            </div>

            {/* Arrow 1 */}
            <div className="w-6 h-7 left-[388px] top-[173.58px] absolute flex items-center justify-center">
              <Image src="/redd.png" alt="Arrow" width={24} height={28} className="object-contain" />
            </div>

            {/* Step 2: Initial Chat */}
            <div className="size-48 left-[442px] top-[91.59px] absolute">
              <div className="size-14 left-[70px] top-0 absolute bg-gradient-to-br from-red-600 to-amber-500 rounded-[30px] flex items-center justify-center">
                <span className="text-white text-2xl font-bold font-['Inter'] leading-10">2</span>
              </div>
              <div className="w-32 h-7 left-[40.09px] top-[82px] absolute text-center text-red-600 text-2xl font-bold font-['Inter'] leading-8 whitespace-nowrap">
                Initial Chat
              </div>
              <div className="w-48 h-16 left-[0.47px] top-[129.19px] absolute text-center text-stone-500 text-sm font-normal font-['Inter'] leading-6">
                Brief phone or video call to<br />discuss your interests and our<br />opportunities
              </div>
            </div>

            {/* Arrow 2 */}
            <div className="w-6 h-7 left-[672px] top-[173.58px] absolute flex items-center justify-center">
              <Image src="/redd.png" alt="Arrow" width={24} height={28} className="object-contain" />
            </div>

            {/* Step 3: Meet the Team */}
            <div className="size-48 left-[726px] top-[91.59px] absolute">
              <div className="size-14 left-[70px] top-0 absolute bg-gradient-to-br from-red-600 to-amber-500 rounded-[30px] flex items-center justify-center">
                <span className="text-white text-2xl font-bold font-['Inter'] leading-10">3</span>
              </div>
              <div className="w-40 h-7 left-[16.75px] top-[82px] absolute text-center text-red-600 text-2xl font-bold font-['Inter'] leading-8 whitespace-nowrap">
                Meet the Team
              </div>
              <div className="w-48 h-16 left-[3.44px] top-[129.19px] absolute text-center text-stone-500 text-sm font-normal font-['Inter'] leading-6">
                Visit one of our locations to<br />meet your potential team and<br />see our culture in action
              </div>
            </div>

            {/* Arrow 3 */}
            <div className="w-6 h-7 left-[956px] top-[173.58px] absolute flex items-center justify-center">
              <Image src="/redd.png" alt="Arrow" width={24} height={28} className="object-contain" />
            </div>

            {/* Step 4: Welcome Aboard */}
            <div className="size-14 left-[1073.30px] top-[88.61px] absolute bg-gradient-to-br from-red-600 to-amber-500 rounded-[30px] flex items-center justify-center">
              <span className="text-white text-2xl font-bold font-['Inter'] leading-10">4</span>
            </div>
            <div className="w-48 h-7 left-[1006.75px] top-[170.61px] absolute text-center text-red-600 text-2xl font-bold font-['Inter'] leading-8 whitespace-nowrap">
              Welcome Aboard
            </div>
            <div className="w-48 h-20 left-[1004px] top-[217.80px] absolute text-center text-stone-500 text-sm font-normal font-['Inter'] leading-6">
              Start your personalized<br />onboarding journey and begin<br />making an impact from day<br />one
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}