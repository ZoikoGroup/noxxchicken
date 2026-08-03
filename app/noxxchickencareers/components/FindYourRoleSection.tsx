'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface FilterOptions {
  keyword: string;
  location: string;
  roleType: string;
}

const LOCATIONS = [
  'All Locations',
  'New York, USA',
  'London, UK',
  'Kingston, Caribbean',
  'Remote',
];

const ROLE_TYPES = [
  'All Role Types',
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
];

export const FindYourRoleSection: React.FC = () => {
  const [filters, setFilters] = useState<FilterOptions>({
    keyword: '',
    location: 'All Locations',
    roleType: 'All Role Types',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching jobs with parameters:', filters);
  };

  return (
    <section className="w-full bg-[#FFF8F0] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="max-w-[1310px] w-full mx-auto flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-center text-[#333333] text-2xl sm:text-3xl font-semibold                    leading-10 mb-8 sm:mb-10">
          Find Your Perfect Role
        </h2>

        {/* Main Content Card Container */}
        <div className="w-full bg-white rounded-2xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] p-6 sm:p-10 flex flex-col items-center min-h-[500px] sm:min-h-[600px]">
          
          {/* Search Filters Bar */}
          <form
            onSubmit={handleSearch}
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 mb-12 sm:mb-16"
          >
            {/* Keyword Input */}
            <div className="lg:col-span-4 relative">
              <input
                type="text"
                placeholder="Job title or keyword"
                value={filters.keyword}
                onChange={(e) =>
                  setFilters({ ...filters, keyword: e.target.value })
                }
                className="w-full h-14 bg-white rounded-xl outline outline-2 outline-offset-[-2px] outline-[#E0E0E0] focus:outline-[#E31E24] px-5 text-[#333333] placeholder-[#757575] text-base font-normal                    transition-all"
              />
            </div>

            {/* Location Select Dropdown */}
            <div className="lg:col-span-3 relative">
              <select
                value={filters.location}
                onChange={(e) =>
                  setFilters({ ...filters, location: e.target.value })
                }
                className="w-full h-14 bg-white rounded-xl outline outline-2 outline-offset-[-2px] outline-[#E0E0E0] focus:outline-[#E31E24] px-5 text-[#000000] text-base font-normal                    leading-5 cursor-pointer appearance-none transition-all"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#757575]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            {/* Role Type Select Dropdown */}
            <div className="lg:col-span-3 relative">
              <select
                value={filters.roleType}
                onChange={(e) =>
                  setFilters({ ...filters, roleType: e.target.value })
                }
                className="w-full h-14 bg-white rounded-xl outline outline-2 outline-offset-[-2px] outline-[#E0E0E0] focus:outline-[#E31E24] px-5 text-[#000000] text-base font-normal                    leading-5 cursor-pointer appearance-none transition-all"
              >
                {ROLE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#757575]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            {/* Search Button */}
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full h-14 bg-[#E31E24] hover:bg-[#c2181d] text-white text-base font-semibold                    rounded-xl transition-colors flex items-center justify-center shadow-sm"
              >
                Search Jobs
              </button>
            </div>
          </form>

          {/* Empty State Graphic & Copy */}
          <div className="flex flex-col items-center justify-center my-auto py-6">
            {/* Image from /public/ll.png */}
            <div className="w-56 h-56 sm:w-72 sm:h-72 relative mb-6">
              <Image
                src="/ll.png"
                alt="Nothing to show"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Empty State Text */}
            <p className="text-[#757575] text-xl sm:text-2xl font-normal                    leading-8 text-center">
              Nothing to show here for now
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindYourRoleSection;