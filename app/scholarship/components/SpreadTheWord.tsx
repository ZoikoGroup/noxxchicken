import React from 'react';

export default function SpreadTheWord() {
  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6 lg:px-10 flex flex-col items-center">
      <div className="max-w-[1440px] w-full flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-[#333333] text-3xl font-semibold                                                              leading-10 mb-4 text-center">
          Spread the Word
        </h2>

        {/* Description */}
        <p className="text-[#666666] text-base font-normal                                                              leading-6 text-center max-w-[600px] mb-12">
          Help us reach more students who could benefit from educational opportunities.
        </p>

        {/* Buttons Grid */}
        <div className="w-full max-w-[1000px] flex flex-wrap justify-center items-center gap-4">
          {/* Facebook Button */}
          <button className="bg-[#1877F2] hover:bg-[#166fe5] transition-colors rounded-lg px-6 py-3 border border-[#DDDDDD] flex items-center justify-center shadow-sm">
            <span className="text-white text-base font-semibold                                                             ">
              Share on Facebook
            </span>
          </button>

          {/* Twitter Button */}
          <button className="bg-[#1DA1F2] hover:bg-[#1a94e0] transition-colors rounded-lg px-6 py-3 border border-[#DDDDDD] flex items-center justify-center shadow-sm">
            <span className="text-white text-base font-semibold                                                             ">
              Share on Twitter
            </span>
          </button>

          {/* LinkedIn Button */}
          <button className="bg-[#0077B5] hover:bg-[#00699f] transition-colors rounded-lg px-6 py-3 border border-[#DDDDDD] flex items-center justify-center shadow-sm">
            <span className="text-white text-base font-semibold                                                             ">
              Share on LinkedIn
            </span>
          </button>

          {/* Instagram Button */}
          <button className="bg-[#E4405F] hover:bg-[#d63855] transition-colors rounded-lg px-6 py-3 border border-[#DDDDDD] flex items-center justify-center shadow-sm">
            <span className="text-white text-base font-semibold                                                             ">
              Share on Instagram
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}