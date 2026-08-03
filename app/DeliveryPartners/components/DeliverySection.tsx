'use client';

import React from 'react';

export default function DeliverySection() {
  const deliveryPartners = [
    { name: 'Uber Eats' },
    { name: 'Door Dash' },
    { name: 'Just Eat' },
    { name: 'Deliveroo' },
  ];

  return (
    <section className="w-full bg-[linear-gradient(57deg,#E31E24_0%,#FF8C00_100%)] pt-[26px] pb-[72px] px-[20px] font-sans flex justify-center overflow-hidden">
      
      {/* 900px Content Container sitting centered within 1440px wrapper */}
      <div className="w-[900px] max-w-full flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        
        {/* Left Side: Phone Mockup Frame */}
        <div className="shrink-0 pt-4">
          <div className="w-[192px] h-[320px] bg-zinc-900 rounded-[24px] p-[8px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.30)] border border-zinc-800">
            <div className="w-full h-full bg-white rounded-[16px] flex flex-col items-center justify-between py-6 px-3 relative">
              
              {/* App Title */}
              <div className="text-[#E31E24] text-base font-bold leading-6 mt-4">
                Noxx App
              </div>

              {/* Order Now Gradient Button */}
              <button className="w-[112px] h-10 bg-gradient-to-r from-[#E31E24] to-[#FF8C00] rounded-xl flex items-center justify-center shadow-md hover:opacity-95 transition-opacity">
                <span className="text-white text-base font-semibold leading-6">
                  Order Now
                </span>
              </button>

              {/* NoxxRewards Badge */}
              <div className="w-[144px] h-9 bg-[#FFE4E1] rounded-full flex items-center justify-center mb-2">
                <span className="text-[#E31E24] text-xs font-semibold leading-5">
                  + NoxxRewards™
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Right Side: Header & Delivery Cards Container */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left pt-4">
          
          {/* Header Title */}
          <h2 className="text-white text-[36px] font-bold leading-[76.8px]">
            Delivered Hot &amp; Fresh.
          </h2>

          {/* Subtitle */}
          <p className="text-white/90 text-lg font-normal leading-7 max-w-[661px] mb-[30px]">
            Order with the Noxx App for rewards and exclusive deals
            <br className="hidden sm:inline" /> or choose a partner service near you.
          </p>

          {/* Delivery Partner Cards Grid (153px x 153px) */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 w-full">
            {deliveryPartners.map((partner) => (
              <div
                key={partner.name}
                className="w-[153px] h-[153px] bg-white/20 hover:bg-white/30 backdrop-blur-[5px] rounded-xl flex items-center justify-center p-4 transition-all duration-200 border border-white/10 cursor-pointer shrink-0"
              >
                <span className="text-white text-xl font-semibold leading-6 text-center">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}