// components/ProtectionAndConfidentiality.tsx
import React from 'react';
import Image from 'next/image';

export default function ProtectionAndConfidentiality() {
  return (
    <section className="w-full py-16 flex justify-center                       ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-12 text-center">
          Protection &amp; Confidentiality
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          
          {/* Card 1: Retaliation Protection */}
          <div className="bg-[#F5F5F5] rounded-xl p-8 flex flex-col items-center text-center shadow-sm h-60 justify-center">
            <div className="w-12 h-12 relative mb-4 flex items-center justify-center">
              <Image 
                src="/increase.png" 
                alt="Retaliation Protection icon" 
                width={48} 
                height={48} 
                className="object-contain w-full h-full"
                unoptimized
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-2">
              Retaliation Protection
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Whistleblowers protected from retaliation.
            </p>
          </div>

          {/* Card 2: Confidentiality Respected */}
          <div className="bg-[#F5F5F5] rounded-xl p-8 flex flex-col items-center text-center shadow-sm h-60 justify-center">
            <div className="w-12 h-12 relative mb-4 flex items-center justify-center">
              <Image 
                src="/lock.png" 
                alt="Confidentiality Respected icon" 
                width={48} 
                height={48} 
                className="object-contain w-full h-full"
                unoptimized
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-2">
              Confidentiality Respected
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              With exceptions where law requires disclosure.
            </p>
          </div>

          {/* Card 3: Fair Handling */}
          <div className="bg-[#F5F5F5] rounded-xl p-8 flex flex-col items-center text-center shadow-sm h-60 justify-center">
            <div className="w-12 h-12 relative mb-4 flex items-center justify-center">
              <Image 
                src="/weight.png" 
                alt="Fair Handling icon" 
                width={48} 
                height={48} 
                className="object-contain w-full h-full"
                unoptimized
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-2">
              Fair Handling
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Reports handled with fairness and impartiality.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}