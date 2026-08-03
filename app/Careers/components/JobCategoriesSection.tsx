"use client";

import React, { useState } from "react";

const CATEGORY_ROWS = [
  // First Row (4 items)
  [
    "All Positions",
    "Restaurant & Operations",
    "Franchise Development",
    "Business Development",
  ],
  // Second Row (3 items)
  ["Marketing & Digital", "Corporate Roles", "Graduate & Internships"],
];

interface Job {
  id: number;
  title: string;
  location: string;
  description: string;
  category: string;
}

const JOBS: Job[] = [
  {
    id: 1,
    title: "Kitchen Team Member",
    location: "Multiple Locations",
    description:
      "Join our kitchen team and help create amazing Noxx Chicken experiences.",
    category: "Restaurant & Operations",
  },
  {
    id: 2,
    title: "Franchise Territory Manager",
    location: "East Coast USA",
    description:
      "Build relationships with new and existing franchise partners.",
    category: "Franchise Development",
  },
  {
    id: 3,
    title: "Partnership Development Manager",
    location: "London, UK",
    description:
      "Develop strategic partnerships with suppliers and corporate clients.",
    category: "Business Development",
  },
  {
    id: 4,
    title: "Digital Marketing Specialist",
    location: "Remote",
    description: "Drive our social media and digital marketing initiatives.",
    category: "Marketing & Digital",
  },
];

export default function JobCategoriesSection() {
  const [selectedCategory, setSelectedCategory] = useState("All Positions");

  const filteredJobs =
    selectedCategory === "All Positions"
      ? JOBS
      : JOBS.filter((job) => job.category === selectedCategory);

  return (
    <section id="job-categories" className="w-full bg-white py-16 px-4 md:px-10">
      <div className="max-w-[1360px] mx-auto">
        {/* Section Heading */}
        <h2 className="text-center text-[#E31E24] text-3xl font-semibold                          leading-[51.20px] mb-8">
          Job Categories
        </h2>

        {/* Structured 2-Row Filter Buttons */}
        <div className="flex flex-col items-center gap-3 mb-12">
          {CATEGORY_ROWS.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-wrap justify-center items-center gap-3"
            >
              {row.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    type="button"
                    className={`px-5 py-2.5 rounded-md text-base font-medium                          transition-colors ${
                      isActive
                        ? "bg-[#E31E24] text-white"
                        : "bg-[#FFF8F0] text-[#000000] hover:bg-orange-100"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Job Listings Cards */}
        <div className="flex flex-col gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                className="w-full bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] border-l-4 border-[#FF8C00] p-6 sm:p-8 flex flex-col md:flex-row justify-between md:items-center gap-6"
              >
                {/* Job Info */}
                <div className="flex flex-col">
                  {/* Title */}
                  <h3 className="text-[#333333] text-2xl font-semibold                          leading-9">
                    {job.title}
                  </h3>

                  {/* Location */}
                  <p className="text-[#666666] text-sm font-normal                          leading-6 mt-1 mb-2">
                    {job.location}
                  </p>

                  {/* Description */}
                  <p className="text-[#333333] text-base font-normal                          leading-6">
                    {job.description}
                  </p>
                </div>

                {/* Apply Button */}
                <button
                  type="button"
                  className="bg-[#E31E24] hover:bg-red-700 text-white text-base font-medium                          leading-6 px-6 py-2.5 rounded-sm transition-colors shrink-0 self-start md:self-center"
                >
                  View &amp; Apply
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-[#666666] text-lg py-8">
              No positions currently available in this category.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}