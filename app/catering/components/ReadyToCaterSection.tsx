import React from 'react';

export default function ReadyToCaterSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#C41E3A] py-[80px] px-4 md:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[800px] mx-auto flex flex-col items-center text-center space-y-8">
        {/* Section Heading */}
        <h2 className="text-white text-3xl md:text-4xl font-semibold leading-10">
          Ready to Cater Your Next Event?
        </h2>

        {/* Subtitle with reduced font weight and opacity thickness */}
        <p className="text-white/80 text-lg font-light leading-7 max-w-[770px]">
          Get started with our AI configurator or speak with a catering specialist for custom planning
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-4 w-full">
          <button
            type="button"
            className="bg-white text-[#E31E24] hover:bg-gray-100 px-6 py-3 rounded-md text-base font-semibold transition-colors shadow-sm"
          >
            Start Planning Your Event
          </button>
          <button
            type="button"
            className="bg-[#FF8C00] text-white hover:bg-[#e07b00] px-6 py-3 rounded-md text-base font-semibold transition-colors shadow-sm"
          >
            Talk to Specialist
          </button>
          <button
            type="button"
            className="bg-white text-[#E31E24] hover:bg-gray-50 border-2 border-[#E31E24] px-6 py-3 rounded-md text-base font-semibold transition-colors shadow-sm"
          >
            Download Menu Guide
          </button>
        </div>

        {/* Pro Tip Banner */}
        <div className="w-full bg-white/10 backdrop-blur-[5px] rounded-xl py-4 px-6 flex items-center justify-center text-white text-base">
          <span className="font-bold mr-1">💡 Pro Tip:</span>
          <span className="font-normal">Order 48 hours in advance and get free dessert platters!</span>
        </div>
      </div>
    </section>
  );
}