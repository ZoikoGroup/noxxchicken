import React from 'react';

// Optional: You can import Inter from 'next/font/google' in Next.js 13+
// import { Inter } from 'next/font/google';
// const inter = Inter({ subsets: ['latin'] });

export const CareersHero: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E83830]/90 to-[#FF8C00]/80 py-16 md:py-20 px-6">
      {/* Secondary Overlay Gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-bl from-[#E83830]/30 to-[#FF8C00]/30 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center text-center space-y-6">
        
        {/* Heading */}
        <h1 className="text-white text-3xl md:text-5xl font-bold            md:leading-[57.60px]">
          Your Growth is Our Secret Ingredient
        </h1>

        {/* Subheading */}
        <p className="max-w-2xl text-white text-lg md:text-xl font-normal            leading-6">
          From your first role in the kitchen to leadership in <br className="hidden md:block" /> 
          global expansion, Noxx Chicken is where ambition takes flight.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full">
          <button 
            type="button"
            className="w-full sm:w-auto px-8 py-3 bg-white text-[#E83830] text-base font-semibold            rounded-lg transition-colors hover:bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#E83830]"
          >
            Search Careers
          </button>
          
          <button 
            type="button"
            className="w-full sm:w-auto px-8 py-3 bg-[#FF8C00] text-white text-base font-semibold            rounded-lg transition-colors hover:bg-[#e67e00] shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#FF8C00]"
          >
            Discover Why Work With Us
          </button>
        </div>

      </div>
    </section>
  );
};

export default CareersHero;