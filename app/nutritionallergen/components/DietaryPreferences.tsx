'use client';

import React, { useState } from 'react';

interface DietaryOption {
  id: string;
  label: string;
}

const DIETARY_OPTIONS: DietaryOption[] = [
  { id: 'gluten-free', label: 'Gluten-Free Options' },
  { id: 'dairy-free', label: 'Dairy-Free Options' },
  { id: 'vegetarian', label: 'Vegetarian-Friendly' },
  { id: 'halal', label: 'Halal-Certified' },
];

export default function DietaryPreferences() {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);

  const togglePreference = (id: string) => {
    setSelectedPreferences((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="w-full bg-[#FFF8F0] min-h-[478.98px] py-16 px-6 md:px-10 flex flex-col justify-center font-sans">
<div className="max-w-[1360px] w-full mx-auto space-y-8">
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-[#E31E24] text-3xl font-semibold leading-[51.20px]">
            Dietary Preferences
          </h2>
        </div>

        {/* Preferences Card */}
        <div className="bg-white rounded-xl p-8 sm:p-10 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] space-y-8">
          <h3 className="text-[#E31E24] text-2xl font-semibold leading-9">
            Find items that meet your needs:
          </h3>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DIETARY_OPTIONS.map((option) => {
              const isChecked = selectedPreferences.includes(option.id);

              return (
                <label
                  key={option.id}
                  onClick={() => togglePreference(option.id)}
                  className="flex items-center gap-3 p-4 h-14 rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer select-none border border-transparent hover:border-[#E5E5E5]"
                >
                  {/* Custom Checkbox */}
                  <div
                    className={`size-5 rounded-sm border-2 flex items-center justify-center transition-colors shrink-0 ${
                      isChecked
                        ? 'border-[#E31E24] bg-[#E31E24]'
                        : 'border-[#E5E5E5] bg-white'
                    }`}
                  >
                    {isChecked && (
                      <svg
                        className="w-3.5 h-3.5 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Label Text */}
                  <span className="text-[#333333] text-base font-normal leading-6">
                    {option.label}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}