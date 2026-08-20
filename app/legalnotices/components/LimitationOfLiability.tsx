// components/LimitationOfLiability.tsx
import React from 'react';
import Image from 'next/image';

export default function LimitationOfLiability() {
  return (
    <section className="w-full py-12 flex justify-center                                          ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-8 text-center">
          Limitation of Liability
        </h2>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          
          {/* Card 1: Indirect Damages */}
          <div className="bg-[#F5F5F5] rounded-xl p-[30px] flex flex-col items-start text-left shadow-sm">
            <div className="w-10 h-10 relative mb-[20px] flex items-center justify-center">
              <Image 
                src="/block.png" 
                alt="Indirect Damages" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-[20px]">
              Indirect Damages
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Noxx is not liable for indirect, incidental, or<br />consequential damages arising from use of our<br />site/app.
            </p>
          </div>

          {/* Card 2: Capped Liability */}
          <div className="bg-[#F5F5F5] rounded-xl p-[30px] flex flex-col items-start text-left shadow-sm">
            <div className="w-10 h-10 relative mb-[20px] flex items-center justify-center">
              <Image 
                src="/$.png" 
                alt="Capped Liability" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-[20px]">
              Capped Liability
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Liability for any direct damages is capped at the<br />value of the order (where applicable).
            </p>
          </div>

          {/* Card 3: Legal Protections */}
          <div className="bg-[#F5F5F5] rounded-xl p-[30px] flex flex-col items-start text-left shadow-sm">
            <div className="w-10 h-10 relative mb-[20px] flex items-center justify-center">
              <Image 
                src="/weight.png" 
                alt="Legal Protections" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-[20px]">
              Legal Protections
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Nothing in these notices excludes or limits liability<br />where prohibited by law.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}