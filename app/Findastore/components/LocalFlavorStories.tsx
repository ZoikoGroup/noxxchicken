import React from 'react';

interface LocalStory {
  id: string;
  title: string;
  description: string;
  buttonText: string;
}

const STORIES: LocalStory[] = [
  {
    id: 'manchester',
    title: "Spicy-Savory is Manchester's\nTop Choice",
    description: "This week's trending flavor in your area. Local\nfood enthusiasts are loving the heat!",
    buttonText: "Try This Flavor",
  },
  {
    id: 'birmingham',
    title: "Chef Spotlight: Birmingham\nBranch",
    description: "Our Birmingham chef recommends the Ginger\nFusion Bowl - a local favorite that perfectly\ncaptures the city's diverse tastes.",
    buttonText: "Meet Our Chef",
  },
  {
    id: 'london-bridge',
    title: "Community Choice: London\nBridge",
    description: "The Sweet-Zesty palette has become the go-to\nchoice for busy professionals looking for a\nbright, energizing meal.",
    buttonText: "Explore Sweet-Zesty",
  },
];

export default function LocalFlavorStories() {
  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-12 font-sans">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center gap-8">
        
        {/* Section Heading */}
        <h2 className="text-[#333333] text-2xl sm:text-3xl font-semibold text-center leading-10">
          Local Flavor Stories
        </h2>

        {/* Stories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full items-stretch">
          {STORIES.map((story) => (
            <div
              key={story.id}
              className="w-full bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] pt-8 px-6 pb-10 flex flex-col items-center text-center transition-all duration-200 hover:shadow-xl h-[384px]"
            >
              {/* Title */}
              <h3 className="text-[#E31E24] text-2xl font-bold leading-8 whitespace-pre-line">
                {story.title}
              </h3>

              {/* Description */}
              <p className="text-[#333333] text-base font-normal leading-6 whitespace-pre-line mt-4">
                {story.description}
              </p>

              {/* Action Button - Centered in middle section with thick border & bold text */}
              <button className="mt-8 px-6 h-12 border-[3px] border-[#E31E24] text-[#E31E24] text-base font-bold rounded-md hover:bg-[#E31E24] hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0">
                {story.buttonText}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}