// components/OwnershipAndIP.tsx
import React from 'react';

export default function OwnershipAndIP() {
  return (
    <section className="w-full py-12 flex justify-center                                            ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-4 text-center">
          Ownership &amp; Intellectual Property
        </h2>

        {/* Main Card Container */}
        <div className="w-full bg-[#FFFAE8] rounded-xl p-10 flex flex-col gap-8 shadow-sm">
          
          {/* Top Banner */}
          <div className="w-full bg-red-600 rounded-lg p-6 flex items-center justify-center text-center shadow-sm">
            <p className="text-white text-base font-medium leading-6">
              All trademarks, logos, images, recipes, menus, and digital content are the property of{' '}
              <span className="font-semibold">Zoiko Foods Corp.</span>, part of{' '}
              <span className="font-semibold">Zoiko Group Inc.</span>
            </p>
          </div>

          {/* Bottom Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            
            {/* Card 1: Unauthorized Use Prohibited */}
            <div className="bg-white rounded-lg border-l-4 border-amber-500 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-4">
              <h3 className="text-zinc-800 text-lg font-bold leading-7">
                Unauthorized Use<br />Prohibited
              </h3>
              <p className="text-zinc-800 text-sm font-normal leading-6">
                Unauthorized use, reproduction, or distribution is<br />prohibited.
              </p>
            </div>

            {/* Card 2: Trademark Protection */}
            <div className="bg-white rounded-lg border-l-4 border-amber-500 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-4">
              <h3 className="text-zinc-800 text-lg font-bold leading-7">
                Trademark<br />Protection
              </h3>
              <p className="text-zinc-800 text-sm font-normal leading-6">
                &quot;Noxx Chicken&quot; and related marks are registered or<br />pending trademarks.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}