import React from 'react';

// Data array for clean iteration and maintenance
const SPECIALS = [
  {
    id: 1,
    title: 'Caribbean Jerk Special',
    description: (
      <>
        <span className="whitespace-nowrap">Our signature jerk seasoning with authentic island</span>
        <br />
        <span className="whitespace-nowrap">heat</span>
      </>
    ),
    price: '$12.99',
    badge: 'Limited Edition',
    imageBg: 'bg-black/80',
  },
  {
    id: 2,
    title: 'Family Feast',
    description: '12 pieces of chicken, 4 sides, and 4 drinks',
    price: '$39.99',
    badge: 'Family Deal',
    imageBg: 'bg-black/80',
  },
  {
    id: 3,
    title: 'Spicy Combo',
    description: '3 pieces, fries, coleslaw, and a drink',
    price: '$9.99',
    badge: 'Best Value',
    imageBg: 'bg-black/80',
  },
];

export default function TodaysSpecialsSection() {
  return (
    <section className="w-full bg-[#FFF8F0] py-12 px-4 sm:px-8               flex justify-center">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-[#333333] text-2xl sm:text-3xl font-semibold leading-10 text-center mb-8              ">
          Today&apos;s Specials
        </h2>

        {/* Specials Cards Grid: gap increased to 26px */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[26px] w-full justify-items-center">
          {SPECIALS.map((item) => (
            <div
              key={item.id}
              className="w-full max-w-[384px] bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
            >
              {/* Card Header / Image Placeholder with Badge */}
              <div className={`relative w-full h-48 ${item.imageBg} flex items-start justify-end p-4`}>
                <span className="bg-[#FF8C00] text-[#FFFFFF] text-xs font-semibold leading-5 px-3 py-1 rounded-full               shadow-xs">
                  {item.badge}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-[#E31E24] text-2xl font-bold leading-8              ">
                    {item.title}
                  </h3>
                  <p className="text-[#666666] text-base font-normal leading-6               min-h-[48px]">
                    {item.description}
                  </p>
                </div>

                {/* Price and CTA Button */}
                <div className="flex flex-col gap-3 pt-2">
                  <span className="text-[#E31E24] text-xl font-bold leading-8              ">
                    {item.price}
                  </span>
                  <button className="w-32 h-11 bg-[#E31E24] hover:bg-red-700 text-[#FFFFFF] text-base font-semibold               rounded-lg transition-colors flex items-center justify-center">
                    Add to Cart
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}