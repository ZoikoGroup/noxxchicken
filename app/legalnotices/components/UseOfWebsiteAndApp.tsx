// components/UseOfWebsiteAndApp.tsx
import React from 'react';
import Image from 'next/image';

export default function UseOfWebsiteAndApp() {
  return (
    <section className="w-full py-12 flex justify-center                                                  ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-8 text-center">
          Use of Website &amp; App
        </h2>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          
          {/* Card 1: Information Purpose */}
          <div className="bg-[#F5F5F5] rounded-xl pt-12 px-8 pb-8 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/i.png" 
                alt="Information Purpose" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Information Purpose
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Content provided for general information only — not<br />professional advice.
            </p>
          </div>

          {/* Card 2: Regular Updates */}
          <div className="bg-[#F5F5F5] rounded-xl pt-12 px-8 pb-8 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/blue.png" 
                alt="Regular Updates" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Regular Updates
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              While updated regularly, accuracy or completeness<br />cannot be guaranteed.
            </p>
          </div>

          {/* Card 3: Use at Own Risk */}
          <div className="bg-[#F5F5F5] rounded-xl pt-12 px-8 pb-8 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/dis.png" 
                alt="Use at Own Risk" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Use at Own Risk
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Guests use the site and app at their own risk.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}