// components/HowToReport.tsx
import React from 'react';
import Image from 'next/image';

export default function HowToReport() {
  return (
    <section className="w-full py-16 flex justify-center               ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-12 text-center">
          How to Report
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-12">
          
          {/* Card 1: Email */}
          <div className="bg-[#FFF5F5] rounded-xl p-8 flex flex-col items-center text-center outline outline-2 outline-offset-[-2px] outline-red-600 shadow-sm relative">
            <div className="w-12 h-12 relative mb-3 flex items-center justify-center">
              <Image 
                src="/E.png" 
                alt="Email icon" 
                width={48} 
                height={48} 
                className="object-contain w-full h-full"
                unoptimized
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold leading-9 mb-3">
              Email
            </h3>
            <p className="text-red-600 text-base font-semibold leading-6 mb-2">
              ethics@noxxchicken.com
            </p>
            <p className="text-stone-500 text-xs font-normal leading-5 italic">
              (confidential, reviewed by compliance)
            </p>
          </div>

          {/* Card 2: Direct Contact */}
          <div className="bg-[#F5F5F5] rounded-xl p-8 flex flex-col items-center text-center outline outline-2 outline-offset-[-2px] outline-amber-500 shadow-sm relative">
            <div className="w-12 h-12 relative mb-3 flex items-center justify-center">
              <Image 
                src="/person.png" 
                alt="Direct Contact icon" 
                width={48} 
                height={48} 
                className="object-contain w-full h-full"
                unoptimized
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold leading-9 mb-3">
              Direct Contact
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6 mb-2">
              Zoiko Foods Compliance Officer
            </p>
            <p className="text-stone-500 text-xs font-normal leading-5 italic">
              (contact details provided)
            </p>
          </div>

          {/* Card 3: Phase 2 */}
          <div className="bg-[#F5F5F5] rounded-xl p-8 flex flex-col items-center text-center opacity-70 outline outline-2 outline-offset-[-2px] outline-stone-500 shadow-sm relative">
            <div className="w-12 h-12 relative mb-3 flex items-center justify-center">
              <Image 
                src="/blue.png" 
                alt="Phase 2 icon" 
                width={48} 
                height={48} 
                className="object-contain w-full h-full"
                unoptimized
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold leading-9 mb-3">
              Phase 2
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6 mb-2">
              Anonymous digital reporting platform
            </p>
            <p className="text-stone-500 text-xs font-normal leading-5 italic">
              (introduced as we scale)
            </p>
          </div>

        </div>

        {/* Notice Banner */}
        <div className="w-full bg-red-600 rounded-lg p-5 flex items-center justify-center text-center">
          <p className="text-white text-base leading-6">
            <strong className="font-bold">Note:</strong> If an issue involves immediate danger to life or safety, contact local authorities first.
          </p>
        </div>

      </div>
    </section>
  );
}