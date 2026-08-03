'use client';

import React, { useState } from 'react';

type Region = 'Global' | 'USA' | 'UK/EU' | 'Caribbean';

interface Story {
  id: string;
  title: string;
  description: string;
  date: string;
  region: Region;
  category: string;
  buttonText: string;
  bgImagePlaceholder: string;
}

const STORIES_DATA: Story[] = [
  {
    id: '1',
    title: 'Noxx Chicken Introduces 100% Compostable Packaging Across All Locations',
    description:
      'Major sustainability milestone achieved with transition to eco-friendly packaging materials across our global network.',
    date: 'March 01, 2024',
    region: 'Global',
    category: 'Store Opening',
    buttonText: 'Read Update',
    bgImagePlaceholder: 'New London Flagship Store Opening',
  },
  {
    id: '2',
    title: 'Food Business News: "QSR Disruptor of the Year Finalist"',
    description:
      'Noxx Chicken recognized for innovative approach to fast-casual dining and cultural authenticity in menu development.',
    date: 'February 20, 2024',
    region: 'USA',
    category: 'In the Media',
    buttonText: 'View Coverage',
    bgImagePlaceholder: 'Food Business News',
  },
  {
    id: '3',
    title: 'Behind the Scenes: Training Our Ginger Fusion Specialists',
    description:
      'Meet the team members who master our signature cooking techniques and bring authentic flavors to every dish.',
    date: 'February 15, 2024',
    region: 'UK/EU',
    category: 'Stories & Culture',
    buttonText: 'Read Story',
    bgImagePlaceholder: 'Team Training',
  },
];

export default function FeaturedStories() {
  const [activeTab, setActiveTab] = useState<Region>('Global');

  const tabs: Region[] = ['Global', 'USA', 'UK/EU', 'Caribbean'];

  const filteredStories =
    activeTab === 'Global'
      ? STORIES_DATA
      : STORIES_DATA.filter((story) => story.region === activeTab);

  return (
    <section className="w-full bg-[#FFFBF7] py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-center text-zinc-800 text-3xl font-semibold leading-10 mb-6">
          Featured Stories
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full border-2 transition-all ${
                  isActive
                    ? 'bg-[#FF8C00] border-[#FF8C00] text-white'
                    : 'bg-white border-gray-200 text-black'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col"
            >
              {/* Image Placeholder */}
              <div className="relative h-44 bg-gray-500 flex items-center justify-center text-center p-4">
                <span className="text-white font-semibold">
                  {story.bgImagePlaceholder}
                </span>

                <span className="absolute top-4 right-4 bg-[#E31E24] text-white text-xs px-3 py-1 rounded-full">
                  {story.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 justify-between min-h-[288px]">
                <div>
                  <h3 className="text-[#E31E24] text-lg font-bold mb-3">
                    {story.title}
                  </h3>

                  <p className="text-gray-600 mb-6">
                    {story.description}
                  </p>
                </div>

                <div>
                  {/* Metadata Flags Row */}
                  <div className="flex gap-2 mb-4 flex-wrap items-center">
                    {/* Updated to exact Figma design specifications */}
                    <span className="bg-gray-100 text-[#666666] text-xs font-semibold                     leading-5 px-3 py-1 rounded-full">
                      {story.date}
                    </span>

                    <span className="bg-[#FF8C00] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {story.region}
                    </span>
                  </div>

                  <button className="border-2 border-[#E31E24] text-[#E31E24] px-5 py-2 rounded-md hover:bg-red-50 transition                     text-sm font-semibold">
                    {story.buttonText}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}