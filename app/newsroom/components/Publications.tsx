import React from 'react';

interface PublicationCard {
  publisher: string;
  quote: string;
}

const PUBLICATIONS_DATA: PublicationCard[] = [
  {
    publisher: 'The Guardian',
    quote: '"Revolutionary approach to fast-casual Caribbean cuisine"',
  },
  {
    publisher: 'New York Times',
    quote: '"Ginger fusion concept taking UK by storm"',
  },
  {
    publisher: 'Food Business News',
    quote: '"QSR startup to watch in 2024"',
  },
  {
    publisher: 'Caribbean Today',
    quote: '"Bringing authentic island flavors to global markets"',
  },
];

export default function Publications() {
  return (
    <section className="w-full bg-[#FFF7ED] py-16 md:py-20 px-6 md:px-12 flex flex-col items-center justify-center">
      <div className="w-full max-w-7xl">
        
        {/* Section Title */}
        <h2 className="text-center text-zinc-800 text-2xl md:text-3xl font-semibold                       leading-tight tracking-tight mb-12">
          Featured in Leading Publications
        </h2>

        {/* Responsive Flexbox/Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {PUBLICATIONS_DATA.map((item, index) => (
            <article
              key={index}
              className="w-full max-w-[256px] min-h-[240px] bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-6 flex flex-col items-center justify-center text-center transition-transform duration-200 hover:scale-[1.02]"
            >
              {/* Publisher Label Container */}
              <div className="h-14 flex items-center justify-center mb-4">
                <span className="text-stone-500 text-base font-extrabold                       leading-6 tracking-wide">
                  {item.publisher}
                </span>
              </div>
              
              {/* Quote Text */}
              <p className="text-red-600 text-lg font-bold                       leading-6">
                {item.quote}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}