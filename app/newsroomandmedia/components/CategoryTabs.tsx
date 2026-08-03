import React from 'react';

const PressHero = () => {
  return (
    <section className="w-full py-16 px-4 bg-gradient-to-r from-brand-red to-brand-orange text-white">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
          The Latest from Noxx Chicken: <br />
          Press & Media
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl font-normal leading-6 mb-10 max-w-2xl">
          Explore our press releases, media coverage, and company updates. 
          Get the stories behind our innovation, community impact, and award-winning flavors.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-6 py-3 bg-white text-brand-red rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Subscribe to Press Releases
          </button>
          <button className="px-6 py-3 bg-brand-orange text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors">
            Contact Media Relations
          </button>
        </div>
      </div>
    </section>
  );
};

export default PressHero;