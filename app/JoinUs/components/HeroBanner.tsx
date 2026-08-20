import React from "react";

export default function HeroBanner() {
  return (
    <section className="relative w-full min-h-[480px] bg-gradient-to-r from-[#E41F24] to-[#FF8C00] overflow-hidden flex items-center">
      
      {/* Radial overlay effect */}
      <div className="absolute inset-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_50%)] pointer-events-none" />

      {/* Main Content Flex Container */}
      <div className="relative w-full max-w-[1360px] mx-auto px-10 flex flex-col lg:flex-row items-center justify-between gap-12 py-12">

        {/* Left Content */}
        <div className="w-full lg:w-[565px] flex flex-col justify-center">
          
          {/* Heading */}
          <h1 className="text-white text-5xl font-bold font-['Inter'] leading-[57.6px]">
            Your Next Flavorful
            <br />
            Opportunity Starts Here
          </h1>

          {/* Description */}
          <p className="mt-[25px] opacity-95 text-white text-lg font-normal font-['Inter'] leading-8">
            Jordan, explore roles aligned with your experience in Culinary &
            <br />
            Operations. Join the Noxx Chicken family — where innovation, flavor,
            <br />
            and career growth meet.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-[28px]">
            <button className="w-36 h-11 bg-white rounded-md flex items-center justify-center transition-colors hover:bg-gray-50 cursor-pointer shadow-sm">
              <span className="text-[#E41F24] text-base font-semibold font-['Inter']">
                Find Your Role
              </span>
            </button>

            <button className="w-44 h-11 bg-[#FF8C00] rounded-md flex items-center justify-center transition-colors hover:bg-amber-600 cursor-pointer shadow-sm">
              <span className="text-white text-base font-semibold font-['Inter']">
                Become a Partner
              </span>
            </button>
          </div>
        </div>

        {/* Image Container */}
        <div className="w-full lg:w-[637px] h-96 bg-white overflow-hidden rounded-lg shadow-lg shrink-0">
          <img
            src="/frnds.png"
            alt="Diverse multiracial coworkers"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}