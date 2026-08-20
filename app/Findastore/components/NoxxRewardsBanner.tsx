import React from 'react';
import Image from 'next/image';

export default function NoxxRewardsBanner() {
  return (
    <section className="w-full bg-linear-77 from-red-600 to-amber-500 py-12 px-20 font-sans">
      <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Left Content Area */}
        <div className="flex flex-col gap-3">
          {/* Header */}
          <div className="flex items-center gap-3">
            <Image
              src="/target.png"
              alt="Target Icon"
              width={36}
              height={36}
              className="object-contain"
            />
            <h2 className="text-white text-3xl font-semibold leading-10                        ">
              NoxxRewards Members
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-white text-base font-normal leading-6                         opacity-90 py-[1px] whitespace-nowrap">
            Visit your nearest store today and earn double NoxxRewards points! You have 2 rewards ready to redeem.
          </p>

          {/* Badges Container */}
          <div className="flex flex-col gap-2.5 mt-2 w-full max-w-[750px]">
            {/* Badge 1 */}
            <div className="w-full h-10 bg-white/10 rounded-lg flex items-center px-[15px]">
              <p className="text-white text-sm                         leading-6">
                <span className="font-bold">Local Explorer Badge:</span>
                <span className="font-normal"> Visit 3 different stores to unlock</span>
              </p>
            </div>

            {/* Badge 2 */}
            <div className="w-full h-11 bg-white/10 rounded-lg flex items-center px-[15px]">
              <p className="text-white text-sm                         leading-6">
                <span className="font-bold">Today&apos;s Offer:</span>
                <span className="font-normal"> Free drink with every wrap ordered before 3 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Buttons Area */}
        <div className="flex flex-col gap-3.5 shrink-0 self-center md:self-center">
          {/* Redeem Rewards Button */}
          <button className="w-48 h-11 bg-white rounded-md flex items-center justify-center text-red-600 text-base font-semibold                         hover:bg-opacity-90 transition-all">
            Redeem Rewards
          </button>

          {/* Join NoxxRewards Button */}
          <button className="w-48 h-12 rounded-md outline outline-2 outline-offset-[-2px] outline-white flex items-center justify-center text-white text-base font-semibold                         hover:bg-white/10 transition-all">
            Join NoxxRewards
          </button>
        </div>

      </div>
    </section>
  );
}