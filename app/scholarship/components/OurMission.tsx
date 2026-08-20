import React from 'react';

export default function OurMission() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
      <div className="max-w-[1440px] w-full flex flex-col items-center">
        {/* Title */}
        <h2 className="text-[#333333] text-3xl font-semibold                                                        leading-10 mb-6">
          Our Mission
        </h2>

        {/* Paragraph Quote */}
        <p className="text-[#666666] text-lg font-normal                                                        leading-8 max-w-[750px]">
          &ldquo;We believe that every student deserves access to opportunity. The Zoiko Foundation
          <br className="hidden sm:inline" /> supports students in the Caribbean, U.S., UK, and Africa with scholarships, training, and
          <br className="hidden sm:inline" /> mentorship. We start small, grow responsibly, and measure every impact.&rdquo;
        </p>
      </div>
    </section>
  );
}