import React from 'react';

export default function TransparencyAccountability() {
  return (
    <section className="w-full bg-[#FFF8F0] pt-[53px] pb-[60px] px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Title */}
        <h2 className="text-[#333333] text-[32px] font-semibold text-center leading-[40px]">
          Transparency &amp; Accountability
        </h2>

        {/* 2-Column Grid */}
        <div className="mt-[61px] w-full max-w-[1024px] grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-[130px] items-start">
          {/* Left Column: Impact Report */}
          <div className="flex flex-col items-start max-w-[384px]">
            <h3 className="text-[#3FB057] text-[24px] font-bold leading-8">
              Impact Report
            </h3>
            <p className="mt-[10px] w-[600px] text-[#666666] text-base font-light leading-6">
              Our annual sustainability report provides detailed insights
              <br />
              into our progress, challenges and commitments.
            </p>
            <button
              type="button"
              className="mt-[21px] w-[224px] h-[44px] bg-[#3FB057] hover:bg-[#349448] text-white text-base font-semibold rounded-lg flex items-center justify-center transition-colors duration-200 shadow-sm"
            >
              Download Impact Report
            </button>
          </div>

          {/* Right Column: Future Phases */}
          <div className="flex flex-col items-start">
            <h3 className="text-[#3FB057] text-[24px] font-bold leading-8">
              Future Phases
            </h3>

            <div className="mt-[14px] space-y-[21px] w-full">
              {/* 2027 Tab Item */}
              <div className="flex items-center space-x-[30px]">
                <div className="w-[64px] h-[40px] bg-[#3FB057] rounded-[20px] flex items-center justify-center shrink-0">
                  <span className="text-white text-base font-semibold leading-6">
                    2027
                  </span>
                </div>
                <p className="text-[#666666] text-base font-light leading-6">
                  Interactive dashboard
                  <br />
                  launch with real-time data
                </p>
              </div>

              {/* 2028 Tab Item */}
              <div className="flex items-center space-x-[30px]">
                <div className="w-[64px] h-[40px] bg-[#3FB057] rounded-[20px] flex items-center justify-center shrink-0">
                  <span className="text-white text-base font-semibold leading-6">
                    2028
                  </span>
                </div>
                <p className="text-[#666666] text-base font-light leading-6">
                  Franchise quarterly sustainability
                  <br />
                  reporting mandatory
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}