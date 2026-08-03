import React from 'react';

interface SocialCard {
  platform: 'Twitter' | 'Instagram' | 'LinkedIn';
  content: string;
  metrics: string;
}

const HIGHLIGHTS_DATA: SocialCard[] = [
  {
    platform: 'Twitter',
    content: '"Just tried the new Mango Habanero wrap at @NoxxChicken and WOW! 🔥🥭 The perfect balance of sweet and heat!"',
    metrics: '2.3K likes • 487 retweets',
  },
  {
    platform: 'Instagram',
    content: 'Behind the scenes at our London flagship kitchen! Watch our chefs prepare the signature ginger glaze ✨',
    metrics: '5.7K likes • 234 comments',
  },
  {
    platform: 'LinkedIn',
    content: 'Proud to announce our partnership with local suppliers supporting sustainable agriculture across the Caribbean region 🌱',
    metrics: '1.8K likes • 156 shares',
  },
];

const TRENDING_HASHTAGS = [
  '#TasteTheMovement',
  '#NoxxForTheFuture',
  '#GingerFusion',
  '#CaribbeanFlavors',
];

export default function SocialHighlights() {
  return (
    <section className="w-full bg-white py-16 md:py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="text-center text-[#1F1F1F] text-2xl md:text-3xl font-bold                      mb-12 tracking-tight">
          Social Media Highlights
        </h2>

        {/* Responsive Grid Flow Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 justify-items-center">
          {HIGHLIGHTS_DATA.map((card, index) => (
            <article
              key={index}
              className="w-full max-w-[360px] h-56 bg-white p-6 md:p-8 rounded-xl border border-neutral-100 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:shadow-[0px_4px_24px_0px_rgba(0,0,0,0.10)] transition-shadow duration-200"
            >
              <div>
                <h3 className="text-[#1F1F1F] text-base md:text-lg font-bold                      mb-3">
                  {card.platform}
                </h3>
                <p className="text-[#4A4A4A] text-sm md:text-base font-normal                      leading-relaxed line-clamp-4">
                  {card.content}
                </p>
              </div>
              
              <div className="text-[#757575] text-xs md:text-sm font-semibold                      tracking-wide">
                {card.metrics}
              </div>
            </article>
          ))}
        </div>

        {/* Trending Tags Element Segment */}
        <div className="mt-16 text-center">
          <h4 className="text-[#E11D48] text-lg font-bold                      mb-6 tracking-wide">
            Trending Hashtags
          </h4>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {TRENDING_HASHTAGS.map((tag) => (
              <span
                key={tag}
                className="px-5 py-2 rounded-full border border-neutral-300 bg-white text-[#E11D48] text-sm font-semibold                      hover:bg-neutral-50 transition-colors cursor-default select-none"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}