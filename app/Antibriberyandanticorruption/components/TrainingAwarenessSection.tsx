// components/TrainingAwarenessSection.tsx
import React from "react";
import Image from "next/image";

export default function TrainingAwarenessSection() {
  return (
    <section className="w-full flex justify-center py-10 bg-white">
      <div className="w-[1360px] h-80 relative mx-auto">
        
        {/* Section Header */}
        <div className="absolute left-[513px] top-[6px] text-center text-red-600 text-3xl font-semibold                        leading-[51.20px] whitespace-nowrap">
          Training &amp; Awareness
        </div>

        {/* Content Box */}
        <div className="w-[1360px] h-80 left-0 top-[83.19px] absolute bg-white rounded-xl relative">
          
          {/* Card 1: Onboarding Training */}
          <div className="w-96 h-60 left-0 top-0 absolute bg-[#FFF8F0] rounded-xl flex flex-col items-center justify-center pt-6 px-6 text-center shadow-sm">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/00.png" 
                alt="Onboarding Training" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold                        leading-9 mb-4">
              Onboarding Training
            </h3>
            <p className="text-zinc-800 text-base font-normal                        leading-6">
              For employees and franchisees
            </p>
          </div>

          {/* Card 2: Supplier Onboarding */}
          <div className="w-96 h-60 left-[463.33px] top-0 absolute bg-[#FFF8F0] rounded-xl flex flex-col items-center justify-center pt-6 px-6 text-center shadow-sm">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/note.png" 
                alt="Supplier Onboarding" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold                        leading-9 mb-4">
              Supplier Onboarding
            </h3>
            <p className="text-zinc-800 text-base font-normal                        leading-6">
              Includes Code of Conduct acknowledgment
            </p>
          </div>

          {/* Card 3: Refresher Training */}
          <div className="w-96 h-60 left-[926.66px] top-0 absolute bg-[#FFF8F0] rounded-xl flex flex-col items-center justify-center pt-6 px-6 text-center shadow-sm">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/blue.png" 
                alt="Refresher Training" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold                        leading-9 mb-4">
              Refresher Training
            </h3>
            <p className="text-zinc-800 text-base font-normal                        leading-6">
              Conducted periodically as Noxx scales globally
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}