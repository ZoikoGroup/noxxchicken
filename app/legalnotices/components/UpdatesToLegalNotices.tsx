// components/UpdatesToLegalNotices.tsx
import React from 'react';
import Image from 'next/image';

export default function UpdatesToLegalNotices() {
  return (
    <section className="w-full py-12 flex justify-center                                                ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-8 text-center">
          Updates to Legal Notices
        </h2>

        {/* 2-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          
          {/* Card 1: Periodic Review */}
          <div className="bg-[#F5F5F5] rounded-xl p-10 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 relative mb-6 flex items-center justify-center">
              <Image 
                src="/blue.png" 
                alt="Periodic Review" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Periodic Review
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Reviewed periodically as laws or business practices evolve.
            </p>
          </div>

          {/* Card 2: Communication */}
          <div className="bg-[#F5F5F5] rounded-xl p-10 flex flex-col items-center text-center shadow-sm">
            <div className="w-10 h-10 relative mb-6 flex items-center justify-center">
              <Image 
                src="/sound.png" 
                alt="Communication" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Communication
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6">
              Significant updates communicated via website notice.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}