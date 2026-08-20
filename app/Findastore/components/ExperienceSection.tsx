import React from 'react';

export default function ExperienceSection() {
  return (
    <section className="w-full bg-[#F5F5F5] pt-[81px] pb-[81px] px-[80px] font-sans">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-[#333333] text-3xl font-semibold         leading-10 text-center mb-[50.30px]">
          Experience Before You Visit
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] w-full">
          
          {/* AR Store Preview Card */}
          <div className="w-full h-64 bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] relative flex flex-col items-center pt-[67px] px-6">
            <h3 className="text-[#E31E24] text-2xl font-bold         leading-8 text-center">
              AR Store Preview
            </h3>
            
            <p className="text-[#333333] text-base font-normal         leading-6 text-center mt-[21px] max-w-[340px]">
              Tap a store pin to open AR view showing the storefront and current queue level
            </p>

            <div className="w-[144px] h-11 bg-[#FF8C00] rounded-md absolute left-[244.30px] top-[189px] flex items-center justify-center">
              <span className="text-white text-base font-semibold        ">Try AR View</span>
            </div>
          </div>

          {/* VR Flagship Tour Card */}
          <div className="w-full h-64 bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] relative flex flex-col items-center pt-[67px] px-6">
            <h3 className="text-[#E31E24] text-2xl font-bold         leading-8 text-center">
              VR Flagship Tour
            </h3>
            
            <p className="text-[#333333] text-base font-normal         leading-6 text-center mt-[21px] max-w-[400px]">
              Explore our flagship stores virtually - perfect for international visitors planning their visit
            </p>

            <div className="w-[112px] h-12 rounded-md outline outline-2 outline-offset-[-2px] outline-[#E31E24] absolute left-[256.63px] top-[185px] flex items-center justify-center">
              <span className="text-[#E31E24] text-base font-semibold        ">Start VR</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}