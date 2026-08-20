import React from 'react';
import Image from 'next/image';

export default function ScienceOfGingerFusion() {
  return (
    <section className="w-full bg-orange-50 py-[80px] px-[40px]                          ">
      <div className="w-full max-w-[1360px] mx-auto flex flex-col gap-12">
        
        {/* Main Section Header */}
        <h2 className="text-center text-[#333333] text-3xl font-semibold leading-10">
          The Science of Ginger Fusion
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Ginger */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] pt-[34px] px-8 pb-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 relative mb-6 flex items-center justify-center">
              <Image 
                src="/ginger.png" 
                alt="Ginger" 
                width={64} 
                height={64} 
                className="object-contain"
              />
            </div>
            <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-4">
              Why Ginger Is Our Core
            </h3>
            <p className="text-[#333333] text-base font-normal leading-6 mb-6">
              Ginger&apos;s unique compound, gingerol, creates the<br />
              perfect base for flavor amplification. It enhances<br />
              sweetness, balances heat, and adds depth to<br />
              every dish.
            </p>
            <button className="px-6 py-3 rounded-md border-2 border-[#E31E24] text-[#E31E24] text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-colors">
              Learn More
            </button>
          </div>

          {/* Card 2: Mango Sourcing */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] pt-[34px] px-8 pb-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 relative mb-6 flex items-center justify-center">
              <Image 
                src="/mango.png" 
                alt="Mango" 
                width={64} 
                height={64} 
                className="object-contain"
              />
            </div>
            <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-4">
              Sustainable Mango Sourcing
            </h3>
            <p className="text-[#333333] text-base font-normal leading-6 mb-6">
              Our mangoes come from Kenya&apos;s ethical farms,<br />
              supporting local communities while delivering<br />
              the brightest, most flavorful fruit for our Sweet-<br />
              Zesty palette.
            </p>
            <button className="px-6 py-3 rounded-md border-2 border-[#E31E24] text-[#E31E24] text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-colors">
              See Our Farms
            </button>
          </div>

          {/* Card 3: Spice Innovation Lab */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] pt-[34px] px-8 pb-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 relative mb-6 flex items-center justify-center">
              <Image 
                src="/garlic.png" 
                alt="Garlic / Spice Innovation" 
                width={64} 
                height={64} 
                className="object-contain"
              />
            </div>
            <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-4">
              Spice Innovation Lab
            </h3>
            <p className="text-[#333333] text-base font-normal leading-6 mb-6">
              Our chefs work with flavor scientists to create<br />
              unique spice blends that complement ginger&apos;s<br />
              natural properties, resulting in perfectly<br />
              balanced heat and flavor.
            </p>
            <button className="px-6 py-3 rounded-md border-2 border-[#E31E24] text-[#E31E24] text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-colors">
              Meet Our Chefs
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}