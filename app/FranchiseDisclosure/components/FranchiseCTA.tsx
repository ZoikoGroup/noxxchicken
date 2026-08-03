import React from 'react';

export default function FranchiseCTA() {
  return (
    <section className="w-full max-w-[1360px] mx-auto py-8 px-4">
      {/* Container with #FFF8F0 Background */}
      <div className="w-full bg-[#FFF8F0] rounded-xl p-8 md:p-12 flex flex-col items-center justify-center text-center">
        {/* Title */}
        <h2 className="text-[#E31E24] text-2xl sm:text-3xl font-semibold font-sans leading-[51.20px] mb-6">
          Ready to Start Your Franchise Journey?
        </h2>

        {/* Call to Action Button */}
        <a
          href="mailto:franchise@noxxchicken.com"
          className="inline-flex items-center justify-center w-full sm:w-80 h-12 bg-[#E31E24] hover:bg-[#c9181d] transition-colors duration-150 rounded-lg text-white text-base font-semibold font-sans shadow-sm mb-6"
        >
          Request Franchise Information &rarr;
        </a>

        {/* Contact Email Line */}
        <div className="flex items-center justify-center gap-1.5 text-base font-sans leading-6">
          <span className="text-[#333333] font-bold">Email:</span>
          <a
            href="mailto:franchise@noxxchicken.com"
            className="text-[#E31E24] font-semibold hover:underline"
          >
            franchise@noxxchicken.com
          </a>
        </div>
      </div>
    </section>
  );
}