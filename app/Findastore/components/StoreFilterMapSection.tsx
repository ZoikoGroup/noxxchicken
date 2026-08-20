'use client';

import { useState } from 'react';

interface ServicesState {
  driveThru: boolean;
  dineIn: boolean;
  delivery: boolean;
  twentyFourSeven: boolean;
  accessibility: boolean;
}

export default function StoreFilterMapSection() {
  const [services, setServices] = useState<ServicesState>({
    driveThru: true,
    dineIn: false,
    delivery: false,
    twentyFourSeven: false,
    accessibility: false,
  });

  const toggleService = (key: keyof ServicesState) => {
    setServices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const serviceOptions: { id: keyof ServicesState; label: string }[] = [
    { id: 'driveThru', label: 'Drive-Thru' },
    { id: 'dineIn', label: 'Dine-In' },
    { id: 'delivery', label: 'Delivery Available' },
    { id: 'twentyFourSeven', label: '24/7 Locations' },
    { id: 'accessibility', label: 'Accessibility' },
  ];

  return (
    <section className="w-full bg-white py-[50px] px-4 sm:px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6 items-start">
        
        {/* Left Sidebar: Filter Stores */}
        <aside className="w-full lg:w-[320px] bg-[#F8F8F8] rounded-xl p-[30px] flex flex-col gap-6 flex-shrink-0">
          {/* Section Heading */}
          <h2 className="text-[#E31E24] text-[24px] font-bold font-sans leading-[32px]">
            Filter Stores
          </h2>

          {/* Services Checklist */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[#757575] text-[16px] font-semibold font-sans leading-[24px]">
              Services
            </h3>

            <div className="flex flex-col gap-[14px]">
              {serviceOptions.map((service) => {
                const isChecked = services[service.id];
                return (
                  <label
                    key={service.id}
                    onClick={() => toggleService(service.id)}
                    className="flex items-center gap-3 cursor-pointer select-none group"
                  >
                    <div
                      className={`w-5 h-5 rounded-sm flex items-center justify-center transition-all ${
                        isChecked
                          ? 'bg-[#E31E24] border-2 border-[#E31E24]'
                          : 'bg-white border-2 border-[#D6D6D6] group-hover:border-[#E31E24]'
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
                    <span className="text-[#333333] text-[16px] font-normal font-sans leading-[24px]">
                      {service.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="flex flex-col gap-3 pt-2">
            <h3 className="text-[#E31E24] text-[18px] font-semibold font-sans leading-[24px]">
              AI Suggestions
            </h3>

            {/* AI Card 1 */}
            <div className="bg-white rounded-lg p-4 border-l-4 border-[#FF8C00] shadow-sm flex flex-col gap-1">
              <span className="text-[#E31E24] text-[14px] font-bold font-sans leading-[24px]">
                Closest with your favorites:
              </span>
              <p className="text-[#333333] text-[14px] font-normal font-sans leading-[20px]">
                Oxford Street store has Spicy Ginger Zinger in stock
              </p>
            </div>

            {/* AI Card 2 */}
            <div className="bg-white rounded-lg p-4 border-l-4 border-[#FF8C00] shadow-sm flex flex-col gap-1">
              <span className="text-[#E31E24] text-[14px] font-bold font-sans leading-[24px]">
                Weather Alert:
              </span>
              <p className="text-[#333333] text-[14px] font-normal font-sans leading-[20px]">
                Rain expected - delivery might be faster than pickup
              </p>
            </div>
          </div>
        </aside>

        {/* Right Main Content: Interactive Map Placeholder */}
        <div className="w-full lg:flex-1 h-[520px] bg-[#EFEFEF] rounded-xl overflow-hidden flex flex-col items-center justify-center text-center p-6 border border-[#E0E0E0]">
          <h3 className="text-[#333333] text-[24px] font-bold font-sans leading-[32px] mb-2">
            Interactive Store Map
          </h3>
          <p className="text-[#666666] text-[16px] font-normal font-sans leading-[24px]">
            Google Maps integration with real-time store clustering
          </p>
        </div>

      </div>
    </section>
  );
}