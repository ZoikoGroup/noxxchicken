import React from 'react';

export default function PartnerWithUsCTASection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center space-y-3 sm:space-y-4">
        {/* Main Heading */}
        <h2 className="text-white text-2xl sm:text-3xl font-semibold leading-snug sm:leading-10">
          Partner With Us
        </h2>

        {/* Description Text */}
        <p className="text-white/90 text-base sm:text-lg font-normal leading-relaxed sm:leading-7 max-w-[1020px] mx-auto">
          Whether you&apos;re a nonprofit looking for partnership or a guest with a charity recommendation, we want to hear from you.
        </p>

        {/* CTA Button */}
        <div className="pt-2">
          <button
            type="button"
            className="h-12 px-6 bg-white hover:bg-gray-100 text-[#E31E24] text-base font-semibold rounded-lg transition-colors shadow-sm inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#E31E24]"
          >
            Apply as Partner
          </button>
        </div>
      </div>
    </section>
  );
}