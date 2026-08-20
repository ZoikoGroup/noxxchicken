'use client';

import { useState } from 'react';

export default function StoreSearchSection() {
  const [searchQuery, setSearchQuery] = useState('');

  const popularCities = ['London', 'Manchester', 'Birmingham', 'Near Me'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleTagClick = (city: string) => {
    setSearchQuery(city);
  };

  return (
    <section className="w-full bg-[#F5F5F5] py-10 px-4 sm:px-6 m-0">
      <div className="max-w-[800px] mx-auto flex flex-col items-center gap-6">
        {/* Search Bar Form */}
        <form onSubmit={handleSearch} className="w-full flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter city, postcode, or landmark"
              className="w-full h-12 px-[22px] bg-white rounded-lg border-2 border-[#E0E0E0] text-black placeholder-[#666666] text-base font-normal font-sans outline-none focus:border-[#E31E24] transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto h-12 px-8 bg-[#E31E24] text-white text-base font-semibold font-sans rounded-md hover:bg-[#c8191e] transition-colors shadow-sm flex items-center justify-center flex-shrink-0"
          >
            Find Stores
          </button>
        </form>

        {/* Popular Locations */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-[#757575] text-base font-semibold font-sans leading-6">
            Popular:
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {popularCities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => handleTagClick(city)}
                className="h-9 px-[18px] bg-white text-black text-sm font-normal font-sans rounded-full border-2 border-[#E0E0E0] hover:border-[#E31E24] hover:text-[#E31E24] transition-all flex items-center justify-center"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}