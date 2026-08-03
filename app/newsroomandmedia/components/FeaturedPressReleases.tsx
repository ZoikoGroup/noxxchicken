"use client";

import React from "react";

const releases = [
  {
    category: "Corporate News",
    categoryColor: "bg-[#E31E24]",
    title: "Noxx Chicken Expands to 15 New Locations Across the UK",
    author: "PR Team",
    location: "London, UK",
    date: "March 15, 2024",
    excerpt: "Noxx Chicken announces major expansion across the UK market with 15 new franchise locations opening by Q4 2024...",
  },
  {
    category: "Product Launch",
    categoryColor: "bg-[#FF8C00]",
    title: "Introducing Caribbean Jerk Limited Edition",
    author: "PR Team",
    location: "New York, USA",
    date: "February 28, 2024",
    excerpt: "Our authentic Caribbean Jerk flavor brings the heat and heritage to Noxx Chicken locations nationwide...",
  },
  {
    category: "Community Impact",
    categoryColor: "bg-[#28A745]",
    title: "Zoiko Foundation Awards First 50 Scholarships",
    author: "PR Team",
    location: "Kingston, Jamaica",
    date: "January 20, 2024",
    excerpt: "The Zoiko Foundation reaches milestone with 50 educational scholarships awarded to Caribbean youth...",
  },
];

export default function FeaturedPressReleases() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 py-16 bg-white">
      {/* Section Title */}
      <h2 className="text-center text-[#333333] text-3xl font-semibold mb-12">Featured Press Releases</h2>

      {/* Filter Bar */}
      <div className="flex flex-wrap justify-center gap-6 mb-16">
        <div className="w-48 h-12 border-2 border-[#F5F5F5] rounded-lg flex items-center px-5 text-[#333333]">All Years</div>
        <div className="w-48 h-12 border-2 border-[#F5F5F5] rounded-lg flex items-center px-5 text-[#333333]">All Categories</div>
        <div className="w-72 h-12 border-2 border-[#F5F5F5] rounded-lg flex items-center px-5 text-[#757575]">Search press releases...</div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {releases.map((item, idx) => (
          <div key={idx} className="border border-[#F5F5F5] rounded-xl p-6 flex flex-col">
            <span className={`${item.categoryColor} text-white text-xs font-semibold px-4 py-1.5 rounded-[20px] w-fit mb-4`}>
              {item.category}
            </span>
            <h3 className="text-[#333333] text-2xl font-bold leading-8 mb-4 min-h-[64px]">{item.title}</h3>
            <div className="flex items-center text-xs text-[#666666] gap-2 mb-6">
              <span>{item.author}</span>
              <span className="text-[#CCCCCC]">•</span>
              <span>{item.location}</span>
              <span className="text-[#CCCCCC]">•</span>
              <span>{item.date}</span>
            </div>
            <p className="text-[#666666] mb-8 flex-grow">{item.excerpt}</p>
            
            {/* Button with correct width/styling */}
            <button className="w-[176px] h-12 border-2 border-[#E31E24] rounded-lg text-[#E31E24] font-semibold flex items-center justify-center hover:bg-[#E31E24] hover:text-white transition-colors">
              Read Full Release
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}