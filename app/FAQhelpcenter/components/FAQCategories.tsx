import React from 'react';

export default function FAQCategories() {
  const categories = [
    "Ordering & Delivery",
    "NoxxRewards™ Loyalty",
    "Menu & Nutrition",
    "Stores & Locations",
  ];

  return (
    <section className="w-full bg-[#FFF8F0] py-20 px-4 flex justify-center items-center">
      <div className="w-full max-w-[1122px] flex flex-col items-center gap-7">
        
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold       leading-[51.20px] text-center mb-2">
          FAQ Categories
        </h2>

        {/* Category Accordion Item List */}
        <div className="w-full flex flex-col gap-5">
          {categories.map((category, index) => (
            <div
              key={index}
              className="w-full bg-[#FFFFFF] rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] px-10 py-6 flex items-center justify-between cursor-pointer transition-all hover:shadow-md"
            >
              {/* Category Title */}
              <span className="text-[#333333] text-2xl font-semibold       leading-9">
                {category}
              </span>

              {/* Arrow Indicator */}
              <span className="text-[#E31E24] text-lg font-bold       leading-7 select-none">
                ▼
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}