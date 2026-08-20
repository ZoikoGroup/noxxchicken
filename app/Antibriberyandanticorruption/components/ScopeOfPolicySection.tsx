// components/ScopeOfPolicySection.tsx
import React from "react";
import Image from "next/image";

export default function ScopeOfPolicySection() {
  return (
    <section className="w-full flex justify-center py-10 bg-white">
      <div className="w-[1360px] h-96 relative mx-auto">
        
        {/* Section Header */}
        <div className="absolute left-[560px] top-[6px] text-center text-red-600 text-3xl font-semibold                      leading-[51.20px] whitespace-nowrap">
          Scope of Policy
        </div>

        {/* Content Box */}
        <div className="w-[1360px] h-80 left-0 top-[83.19px] absolute bg-[#FFF8F0] rounded-xl relative">
          
          {/* Applies to: */}
          <div className="w-20 h-6 left-[40px] top-[40px] absolute text-zinc-800 text-base font-normal                      leading-6">
            Applies to:
          </div>

          {/* Card 1: Employees */}
          <div className="w-72 h-44 left-[40px] top-[96px] absolute bg-white rounded-lg border-l-4 border-red-600 shadow-sm flex flex-col items-center justify-center pt-5 px-4 text-center">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/hug.png" 
                alt="Employees" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <div className="text-zinc-800 text-lg font-bold                      leading-7 mb-1">
              Employees
            </div>
            <div className="text-stone-500 text-xs font-normal                      leading-5">
              At all levels
            </div>
          </div>

          {/* Card 2: Franchisees */}
          <div className="w-72 h-44 left-[366px] top-[96px] absolute bg-white rounded-lg border-l-4 border-red-600 shadow-sm flex flex-col items-center justify-center pt-5 px-4 text-center">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/24.png" 
                alt="Franchisees" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <div className="text-zinc-800 text-lg font-bold                      leading-7 mb-1">
              Franchisees
            </div>
            <div className="text-stone-500 text-xs font-normal                      leading-5">
              And master franchise partners
            </div>
          </div>

          {/* Card 3: Suppliers */}
          <div className="w-72 h-44 left-[692px] top-[96px] absolute bg-white rounded-lg border-l-4 border-red-600 shadow-sm flex flex-col items-center justify-center pt-5 px-4 text-center">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/truck.png" 
                alt="Suppliers" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <div className="text-zinc-800 text-lg font-bold                      leading-7 mb-1">
              Suppliers
            </div>
            <div className="text-stone-500 text-xs font-normal                      leading-5">
              Contractors, and logistics partners
            </div>
          </div>

          {/* Card 4: Business Partners */}
          <div className="w-72 h-44 left-[1018px] top-[96px] absolute bg-white rounded-lg border-l-4 border-red-600 shadow-sm flex flex-col items-center justify-center pt-5 px-4 text-center">
            <div className="w-10 h-10 relative mb-4 flex items-center justify-center">
              <Image 
                src="/bag.png" 
                alt="Business Partners" 
                width={40} 
                height={40} 
                className="object-contain"
              />
            </div>
            <div className="text-zinc-800 text-lg font-bold                      leading-7 mb-1">
              Business Partners
            </div>
            <div className="text-stone-500 text-xs font-normal                      leading-5">
              Development agents and intermediaries
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}