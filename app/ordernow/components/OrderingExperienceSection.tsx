import React from 'react';
import Image from 'next/image';

export default function OrderExperience() {
  return (
    <section className="w-full bg-white py-16 px-4 font-sans flex justify-center">
      <div className="max-w-[1200px] w-full mx-auto">
        {/* Section Title */}
        <h2 className="text-center text-[#333333] text-2xl sm:text-3xl font-bold leading-tight mb-10">
          Choose Your Ordering Experience
        </h2>

        {/* Cards Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center items-stretch">
          
          {/* CARD 1: PICKUP */}
          <div className="w-full max-w-[360px] bg-[#FFF8F0] rounded-2xl p-6 flex flex-col items-center text-center shadow-sm">
            <div className="relative w-10 h-10 mb-4 flex items-center justify-center">
              <Image src="/scc.png" alt="Pickup icon" width={40} height={40} className="object-contain" priority />
            </div>
            <h3 className="text-[#E31E24] text-xl font-bold mb-2">Pickup</h3>
            
            {/* Description 1 */}
            <div className="w-full mb-6 min-h-[42px] flex items-center justify-center">
              <p className="text-[#666666] text-xs sm:text-sm leading-relaxed text-center">
                <span className="whitespace-nowrap">Order ahead and skip the line. Get a QR code for</span>
                <br />
                <span className="whitespace-nowrap">fast pickup when you arrive.</span>
              </p>
            </div>

            {/* Checklist Container: Left Aligned */}
            <div className="w-full flex justify-start items-start px-6 mb-6 h-[100px]">
              <ul className="space-y-2.5 text-left">
                <li className="flex items-start gap-2 leading-6">
                  <span className="text-[#28A745] font-semibold text-sm leading-6 pt-[1px]">✓</span>
                  <span className="text-[#666666] text-xs sm:text-sm font-normal leading-6                      ">
                    Skip the line with mobile ordering
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-6">
                  <span className="text-[#28A745] font-semibold text-sm leading-6 pt-[1px]">✓</span>
                  <span className="text-[#666666] text-xs sm:text-sm font-normal leading-6                      ">
                    QR code for quick pickup
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-6">
                  <span className="text-[#28A745] font-semibold text-sm leading-6 pt-[1px]">✓</span>
                  <span className="text-[#666666] text-xs sm:text-sm font-normal leading-6                      ">
                    Real-time order tracking
                  </span>
                </li>
              </ul>
            </div>

            <button className="mt-auto w-[160px] bg-[#E31E24] hover:bg-red-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">
              Order for Pickup
            </button>
          </div>

          {/* CARD 2: DELIVERY */}
          <div className="w-full max-w-[360px] bg-[#FFF8F0] rounded-2xl p-6 flex flex-col items-center text-center shadow-sm">
            <div className="relative w-10 h-10 mb-4 flex items-center justify-center">
              <Image src="/sc.png" alt="Delivery icon" width={40} height={40} className="object-contain" priority />
            </div>
            <h3 className="text-[#E31E24] text-xl font-bold mb-2">Delivery</h3>
            
            {/* Description 2 */}
            <div className="w-full mb-6 min-h-[42px] flex items-center justify-center">
              <p className="text-[#666666] text-xs sm:text-sm leading-relaxed text-center">
                <span className="whitespace-nowrap">Get Noxx delivered straight to your door through</span>
                <br />
                <span className="whitespace-nowrap">our delivery partners or Noxx Direct.</span>
              </p>
            </div>

            <div className="w-full flex justify-center items-center mb-6 h-[100px]">
              <div className="flex flex-wrap justify-center items-center gap-2">
                <span className="bg-white border border-[#DDDDDD] text-[#333333] text-xs font-semibold py-2 px-3 rounded-lg shadow-xs">
                  UberEats
                </span>
                <span className="bg-white border border-[#DDDDDD] text-[#333333] text-xs font-semibold py-2 px-3 rounded-lg shadow-xs">
                  DoorDash
                </span>
                <span className="bg-white border border-[#DDDDDD] text-[#333333] text-xs font-semibold py-2 px-3 rounded-lg shadow-xs">
                  Noxx Direct
                </span>
              </div>
            </div>

            <button className="mt-auto w-[160px] bg-[#E31E24] hover:bg-red-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">
              Order Delivery
            </button>
          </div>

          {/* CARD 3: DRIVE-THRU */}
          <div className="w-full max-w-[360px] bg-[#FFF8F0] rounded-2xl p-6 flex flex-col items-center text-center shadow-sm">
            <div className="relative w-10 h-10 mb-4 flex items-center justify-center">
              <Image src="/car.png" alt="Drive-Thru icon" width={40} height={40} className="object-contain" priority />
            </div>
            <h3 className="text-[#E31E24] text-xl font-bold mb-2">Drive-Thru</h3>
            
            {/* Description 3 */}
            <div className="w-full mb-6 min-h-[42px] flex items-center justify-center">
              <p className="text-[#666666] text-xs sm:text-sm leading-relaxed text-center">
                <span className="whitespace-nowrap">Mobile order ahead and use our dedicated pickup</span>
                <br />
                <span className="whitespace-nowrap">lane to skip the main drive-thru line.</span>
              </p>
            </div>

            {/* Checklist Container: Left Aligned */}
            <div className="w-full flex justify-start items-start px-6 mb-6 h-[100px]">
              <ul className="space-y-2.5 text-left">
                <li className="flex items-start gap-2 leading-6">
                  <span className="text-[#28A745] font-semibold text-sm leading-6 pt-[1px]">✓</span>
                  <span className="text-[#666666] text-xs sm:text-sm font-normal leading-6                      ">
                    Order ahead on mobile
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-6">
                  <span className="text-[#28A745] font-semibold text-sm leading-6 pt-[1px]">✓</span>
                  <span className="text-[#666666] text-xs sm:text-sm font-normal leading-6                      ">
                    Dedicated pickup lane
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-6">
                  <span className="text-[#28A745] font-semibold text-sm leading-6 pt-[1px]">✓</span>
                  <span className="text-[#666666] text-xs sm:text-sm font-normal leading-6                      ">
                    No waiting in main line
                  </span>
                </li>
              </ul>
            </div>

            <button className="mt-auto w-[160px] bg-[#E31E24] hover:bg-red-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">
              Find Drive-Thru
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}