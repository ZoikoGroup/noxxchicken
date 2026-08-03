import React from 'react';

export default function QuickAnswers() {
  const cards = [
    {
      iconUrl: "/a.png",
      altText: "Location Icon",
      title: "Where is my nearest Noxx Chicken?",
      description: "Use our store locator to find locations near you.",
      linkText: "Find Stores →",
      href: "#"
    },
    {
      iconUrl: "/bb.png",
      altText: "Allergen Warning Icon",
      title: "What allergens should I be aware of?",
      description: "Check our comprehensive nutrition and allergen guide.",
      linkText: "View Allergens →",
      href: "#"
    },
    {
      iconUrl: "/c.png",
      altText: "Rewards Star Icon",
      title: "How does NoxxRewards™ work?",
      description: "Learn about our loyalty program benefits and rewards.",
      linkText: "Join Rewards →",
      href: "#"
    }
  ];

  return (
    <section className="py-12 px-4 max-w-[1200px] mx-auto">
      {/* Section Header */}
      <h2 className="text-2xl font-bold text-center text-[#E53E3E] mb-10 tracking-tight">
        Quick Answers
      </h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-between text-center bg-white pt-10 pb-8 px-8 rounded-2xl border border-gray-100 shadow-sm"
          >
            {/* Top Content Area */}
            <div className="flex flex-col items-center w-full">
              {/* Icon */}
              <div className="h-12 flex items-center justify-center mb-5">
                <img 
                  src={card.iconUrl} 
                  alt={card.altText} 
                  className="h-10 w-auto object-contain" 
                />
              </div>

              {/* Title with relaxed line height matching Figma */}
              <h3 className="text-lg font-bold text-[#1A202C] leading-snug max-w-[240px] mb-3">
                {card.title}
              </h3>

              {/* Description with comfortable line height */}
              <p className="text-xs font-normal text-[#4A5568] leading-relaxed max-w-[260px] mb-8">
                {card.description}
              </p>
            </div>

            {/* Link Slot */}
            <div>
              <a
                href={card.href}
                className="text-xs font-semibold text-[#E53E3E] hover:underline"
              >
                {card.linkText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}