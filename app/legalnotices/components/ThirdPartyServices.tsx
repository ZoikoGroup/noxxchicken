// components/ThirdPartyServices.tsx
import React from 'react';

export default function ThirdPartyServices() {
  return (
    <section className="w-full py-12 flex justify-center                                              ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-8 text-center">
          Third-Party Services &amp; Links
        </h2>

        {/* Main Wrapper Container */}
        <div className="w-full bg-yellow-50 rounded-xl p-10 flex flex-col gap-6 shadow-sm">
          
          {/* Top Banner Box */}
          <div className="w-full bg-white rounded-lg outline outline-2 outline-offset-[-2px] outline-amber-500 py-4 px-6 flex items-center justify-center text-center shadow-sm">
            <p className="text-zinc-800 text-base font-medium leading-6">
              Our website/app may link to third-party services (UberEats, DoorDash, Just Eat, etc.).
            </p>
          </div>

          {/* Bottom Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            
            {/* Card 1: Not Our Responsibility */}
            <div className="bg-white rounded-lg border-l-4 border-red-600 py-7 pl-[53px] pr-8 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-8">
              <h3 className="text-zinc-800 text-lg font-bold leading-7 shrink-0">
                Not Our<br />Responsibility
              </h3>
              <p className="text-zinc-800 text-sm font-normal leading-6 text-left">
                Noxx is not responsible for the content, practices, or data<br />handling of these third-party platforms.
              </p>
            </div>

            {/* Card 2: Review Separately */}
            <div className="bg-white rounded-lg border-l-4 border-red-600 py-7 pl-[53px] pr-8 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-8">
              <h3 className="text-zinc-800 text-lg font-bold leading-7 shrink-0">
                Review<br />Separately
              </h3>
              <p className="text-zinc-800 text-sm font-normal leading-6 text-left">
                Guests should review <span className="font-bold">Privacy Policy</span> and <span className="font-bold">Terms</span> of those<br />services separately.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}