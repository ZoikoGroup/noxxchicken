import React from 'react';
import Image from 'next/image';

export default function RewardsSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8A00] py-10 px-4 sm:px-8 lg:px-10 flex justify-center          ">
      {/* Changed justify-between to justify-start + controlled gap to close the space */}
      <div className="w-full max-w-[1360px] flex flex-col lg:flex-row items-start lg:items-center justify-start gap-8 lg:gap-16">
        
        {/* Left Container */}
        <div className="w-full max-w-[927px] flex flex-col gap-4">
          
          {/* Header Text */}
          <div>
            <h2 className="text-white text-2xl sm:text-3xl font-semibold leading-10          ">
              Faster Ordering, Exclusive Rewards
            </h2>
            <p className="text-white opacity-90 text-sm sm:text-base font-normal leading-6           mt-1">
              Download the Noxx app for faster ordering, exclusive deals, and loyalty points with every purchase.
            </p>
          </div>

          {/* White Promo Banner */}
          <div className="w-full max-w-[927px] h-16 bg-[#FFFFFF] rounded-xl px-4 flex items-center gap-3 shadow-xs">
            <div className="relative w-6 h-6 flex-shrink-0 flex items-center justify-center">
              <Image 
                src="/gif.png" 
                alt="Gift icon" 
                width={24} 
                height={24} 
                className="object-contain" 
                priority 
              />
            </div>
            <p className="text-[#E31E24] text-sm sm:text-base font-normal leading-6          ">
              Get a free side with your first app order
            </p>
          </div>

        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full sm:w-auto items-start">
          
          {/* Download App Button */}
          <button className="w-full sm:w-40 h-12 bg-[#FFFFFF] hover:bg-neutral-100 rounded-lg flex items-center justify-center transition-colors">
            <span className="text-[#E31E24] text-base font-semibold           text-center">
              Download App
            </span>
          </button>

          {/* Sign In Button */}
          <button className="w-full sm:w-56 h-12 rounded-lg outline outline-2 outline-offset-[-2px] outline-[#FFFFFF] hover:bg-white/10 flex items-center justify-center transition-colors">
            <span className="text-[#FFFFFF] text-base font-semibold           text-center">
              Sign in to NoxxRewards
            </span>
          </button>

        </div>

      </div>
    </section>
  );
}