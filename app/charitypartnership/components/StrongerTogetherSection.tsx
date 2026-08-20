import React from 'react';

export default function StrongerTogetherSection() {
  return (
    <section className="w-full h-80 bg-gradient-to-r from-red-600/90 to-amber-500/80 relative overflow-hidden flex flex-col items-center justify-center px-4 font-['Inter',sans-serif]">
      {/* Heading */}
      <h2 className="text-white text-5xl font-bold leading-[57.60px] text-center mb-4 max-w-[900px]">
        Stronger Together
      </h2>

      {/* Description with reduced thickness (font-light / font-normal with opacity) */}
      <p className="text-white/90 text-xl font-light leading-6 text-center max-w-[843px] mb-8">
        Noxx Chicken partners with trusted charities to fight hunger, empower youth, and uplift communities — starting with the Caribbean and diaspora, and expanding worldwide.
      </p>

      {/* Action Button */}
      <button
        type="button"
        className="w-60 h-11 bg-white hover:bg-gray-50 rounded-lg text-[#E6373A] text-base font-semibold shadow-sm transition-colors flex items-center justify-center"
      >
        Apply to Become a Partner
      </button>
    </section>
  );
}