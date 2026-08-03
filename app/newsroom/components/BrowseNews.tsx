"use client";

import { useState } from "react";

const FILTERS = [
  "All Stories",
  "Press Releases",
  "In the Media",
  "Stories & Culture",
  "Sustainability",
];

const NEWS_ITEMS = [
  {
    id: 1,
    imageLabel: "Press Release Image",
    category: "Press Release",
    region: "UK/EU",
    date: "March 12, 2024",
    title: "Noxx Chicken Announces Expansion Plans for 50 New UK Locations",
    description:
      "Building on successful pilot programs, Noxx Chicken reveals ambitious growth strategy targeting major UK metropolitan areas.",
    ctaLabel: "Read Full Release",
  },
  {
    id: 2,
    imageLabel: "The Guardian Feature",
    category: "In the Media",
    region: "USA",
    date: "March 10, 2024",
    title: 'The Guardian: "Caribbean Flavors Meet Fast-Casual Innovation"',
    description:
      "Feature article exploring how Noxx Chicken is bringing authentic Caribbean cuisine to the fast-casual dining sector.",
    ctaLabel: "View Article",
  },
  {
    id: 3,
    imageLabel: "Community Festival",
    category: "Stories & Culture",
    region: "Caribbean",
    date: "March 5, 2024",
    title: "Celebrating Carnival: Noxx Chicken Sponsors Kingston Food Festival",
    description:
      "Our Jamaica team partners with local community organizations to celebrate Caribbean culinary heritage.",
    ctaLabel: "Read Story",
  },
];

function NewsCard({ item }) {
  return (
    <div className="w-full max-w-96 bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col">
      {/* Image placeholder */}
      <div className="w-full h-44 bg-zinc-600 flex items-center justify-center">
        <span className="text-white text-base font-semibold                          leading-6 text-center px-4">
          {item.imageLabel}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-2 py-1.5 bg-red-600 rounded-xl text-white text-xs font-semibold                          leading-5 whitespace-nowrap">
            {item.category}
          </span>
          <span className="px-2 py-1.5 bg-amber-500 rounded-xl text-white text-xs font-semibold                          leading-5 whitespace-nowrap">
            {item.region}
          </span>
          <span className="px-2 py-1.5 bg-zinc-100 rounded-xl text-stone-500 text-xs font-semibold                          leading-5 whitespace-nowrap">
            {item.date}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-red-600 text-lg font-bold                          leading-6 mb-3">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-neutral-600 text-base font-normal                          leading-6 mb-6 flex-1">
          {item.description}
        </p>

        {/* CTA */}
        <button
          type="button"
          className="self-start inline-flex items-center justify-center whitespace-nowrap px-[18px] py-2.5 rounded-md outline outline-2 outline-offset-[-2px] outline-red-600 text-red-600 text-sm font-semibold                          hover:bg-red-50 transition-colors"
        >
          {item.ctaLabel}
        </button>
      </div>
    </div>
  );
}

export default function PressNewsGrid() {
  const [activeFilter, setActiveFilter] = useState("All Stories");

  return (
    <section className="w-full min-h-screen bg-orange-50 px-6 py-16">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <h2 className="text-center text-zinc-800 text-3xl font-semibold                          leading-10 mb-8">
          Browse News
        </h2>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center justify-center whitespace-nowrap px-6 py-3 rounded-3xl text-sm font-bold font-['Arial'] outline outline-2 outline-offset-[-2px] transition-colors ${
                  isActive
                    ? "bg-red-600 outline-red-600 text-white"
                    : "bg-white outline-neutral-200 text-black hover:bg-neutral-50"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* News cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {NEWS_ITEMS.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}