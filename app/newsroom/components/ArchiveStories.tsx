import React from 'react';

interface ArchiveCard {
  title: string;
  date: string;
  description: string;
  imageLabel: string;
  category: string;
  textVariant?: boolean; // Matches the zinc-800 text variation from Figma
}

const ARCHIVE_DATA: ArchiveCard[] = [
  {
    title: 'Noxx Chicken Partners with Uber Eats for Nationwide Delivery',
    date: 'February 28, 2024',
    description: "Strategic partnership brings our bold flavors directly to customers' doors across major UK cities.",
    imageLabel: 'Uber Eats Partnership',
    category: 'Partnership',
  },
  {
    title: 'Limited Edition Mango Habanero Fusion Wraps Launch Across UK',
    date: 'March 8, 2024',
    description: 'Celebrating Caribbean Heritage Month with a special menu item featuring authentic island flavors.',
    imageLabel: 'New Mango Habanero Launch',
    category: 'Product Launch',
  },
  {
    title: "Noxx Chicken Opens Flagship Store in London's Covent Garden",
    date: 'March 8, 2024',
    description: 'Our largest European location features an open kitchen concept, showcasing our signature ginger fusion techniques to guests.',
    imageLabel: 'New Mango Habanero Launch',
    category: 'Product Launch',
    textVariant: true,
  },
];

export default function ArchiveStories() {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-12 flex items-center justify-center">
      <div className="max-w-[1206px] w-full">
        
        {/* Responsive Flex / Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[24px] justify-items-center">
          {ARCHIVE_DATA.map((story, index) => (
            <article
              key={index}
              className="w-full max-w-[384px] h-[479px] bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Media Image Holder Component Frame */}
                <div className="w-full h-48 bg-zinc-600 relative flex flex-col items-center justify-center p-6 text-center select-none">
                  <span className="text-white text-base font-semibold                         leading-6">
                    {story.imageLabel}
                  </span>
                  
                  {/* Category Pill Tag */}
                  <div className="absolute top-[15px] right-[15px] bg-[#E31E24]/90 rounded-2xl px-3 py-1 flex items-center justify-center">
                    <span className="text-white text-xs font-semibold                         leading-5 whitespace-nowrap">
                      {story.category}
                    </span>
                  </div>
                </div>

                {/* Content Elements */}
                <div className="px-[25px] pt-[24px] flex flex-col gap-[7px]">
                  {/* Date Stamp */}
                  <span className="text-neutral-600 text-sm font-semibold                         leading-6">
                    {story.date}
                  </span>
                  
                  {/* Dynamic Title */}
                  <h3 className="text-[#E31E24] text-xl font-bold                         leading-7 line-clamp-2">
                    {story.title}
                  </h3>
                  
                  {/* Dynamic Description */}
                  <p className={`text-base font-normal                         leading-6 line-clamp-3 mt-1 ${
                    story.textVariant ? 'text-zinc-800' : 'text-neutral-600'
                  }`}>
                    {story.description}
                  </p>
                </div>
              </div>

              {/* Action Trigger Buttons Footer */}
              <div className="px-[25px] pb-[30px]">
                <button 
                  type="button" 
                  className="w-32 h-12 rounded-md border-2 border-[#E31E24] flex items-center justify-center bg-white hover:bg-red-50/50 active:scale-[0.98] transition-all"
                >
                  <span className="text-[#E31E24] text-base font-semibold                        ">
                    Read More
                  </span>
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}