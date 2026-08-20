// components/CorePrinciplesSection.tsx
import React from "react";
import Image from "next/image";

export default function CorePrinciplesSection() {
  return (
    <section className="w-full flex justify-center py-10 bg-white">
      <div className="w-[1360px] h-[450px] relative mx-auto">
        
        {/* Section Heading */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[18px] text-center text-red-600 text-3xl font-semibold     leading-[51.20px] whitespace-nowrap">
          Core Principles
        </div>

        {/* Cards Container */}
        <div className="absolute top-[83.18px] left-0 w-[1360px] flex justify-between gap-[27.5px]">
          
          {/* Card 1: Zero Tolerance */}
          <div className="w-80 h-80 bg-[#FFD9AE] rounded-xl outline outline-2 outline-offset-[-2px] outline-neutral-100 relative flex flex-col items-center pt-8 px-6 text-center">
            <div className="w-16 h-16 relative mb-4 flex items-center justify-center">
              <Image 
                src="/block.png" 
                alt="Zero Tolerance" 
                width={64} 
                height={64} 
                className="object-contain"
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold     leading-9 mb-2">
              Zero Tolerance
            </h3>
            <p className="text-zinc-800 text-base font-normal     leading-6">
              No bribes, facilitation payments, or<br />kickbacks.
            </p>
          </div>

          {/* Card 2: Third-Party Compliance */}
          <div className="w-80 h-80 bg-[#FFD9AE] rounded-xl outline outline-2 outline-offset-[-2px] outline-neutral-100 relative flex flex-col items-center pt-8 px-6 text-center">
            <div className="w-16 h-16 relative mb-4 flex items-center justify-center">
              <Image 
                src="/hand.png" 
                alt="Third-Party Compliance" 
                width={64} 
                height={64} 
                className="object-contain"
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold     leading-9 mb-2">
              Third-Party<br />Compliance
            </h3>
            <p className="text-zinc-800 text-base font-normal     leading-6">
              Franchisees, suppliers, and agents<br />must follow the same standards.
            </p>
          </div>

          {/* Card 3: Transparency */}
          <div className="w-80 h-80 bg-[#FFD9AE] rounded-xl outline outline-2 outline-offset-[-2px] outline-neutral-100 relative flex flex-col items-center pt-8 px-6 text-center">
            <div className="w-16 h-16 relative mb-4 flex items-center justify-center">
              <Image 
                src="/diamond.png" 
                alt="Transparency" 
                width={64} 
                height={64} 
                className="object-contain"
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold     leading-9 mb-2">
              Transparency
            </h3>
            <p className="text-zinc-800 text-base font-normal     leading-6">
              All financial dealings recorded<br />honestly and accurately.
            </p>
          </div>

          {/* Card 4: Accountability */}
          <div className="w-80 h-80 bg-[#FFD9AE] rounded-xl outline outline-2 outline-offset-[-2px] outline-neutral-100 relative flex flex-col items-center pt-8 px-6 text-center">
            <div className="w-16 h-16 relative mb-4 flex items-center justify-center">
              <Image 
                src="/weight.png" 
                alt="Accountability" 
                width={64} 
                height={64} 
                className="object-contain"
              />
            </div>
            <h3 className="text-zinc-800 text-2xl font-bold     leading-9 mb-2">
              Accountability
            </h3>
            <p className="text-zinc-800 text-base font-normal     leading-6">
              Breaches may result in termination<br />of employment, contracts, or<br />franchise rights.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}