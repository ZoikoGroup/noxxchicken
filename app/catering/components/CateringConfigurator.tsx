'use client';

import React, { useState } from 'react';

export default function CateringConfigurator() {
  const [eventType, setEventType] = useState('Office Lunch');
  const [guests, setGuests] = useState<number>(25);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [deliveryType, setDeliveryType] = useState('delivery');

  const toggleDietary = (item: string) => {
    setSelectedDietary((prev) =>
      prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]
    );
  };

  return (
    <section className="w-full pt-20 pb-20 px-4 md:px-8 bg-[#FFF8F0] font-['Inter',sans-serif]">
      {/* Section Heading & Subtitle */}
      <div className="max-w-[535px] mx-auto text-center mb-12">
        <h2 className="text-zinc-800 text-3xl md:text-4xl font-bold leading-10 mb-3 whitespace-nowrap">
          AI-Powered Catering Configurator
        </h2>
        <p className="text-stone-500 text-lg font-normal leading-7">
          Tell us about your event and we&apos;ll create the perfect menu with<br />
          predictive portion sizing
        </p>
      </div>

      {/* Main Container Grid */}
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Steps */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Step 1: Event Details */}
          <div className="bg-white rounded-xl shadow-[0px_8px_25px_0px_rgba(227,30,36,0.15)] border-l-4 border-red-600 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-base leading-none">
                1
              </div>
              <h3 className="text-zinc-800 text-2xl font-bold leading-8">
                Event Details
              </h3>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-zinc-800 text-base font-semibold mb-2">
                  Event Type
                </label>
                <div className="relative">
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full h-12 px-4 bg-zinc-100 rounded-md border border-neutral-200 text-zinc-900 text-base font-normal appearance-none focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    <option value="Office Lunch">Office Lunch</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Party">Party</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-500 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-zinc-800 text-base font-semibold mb-2">
                  Number of Guests
                </label>
                <input
                  type="number"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full h-11 px-4 bg-white rounded-md border border-neutral-200 text-zinc-800 text-base font-normal focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label className="block text-zinc-800 text-base font-semibold mb-2">
                  Event Date &amp; Time
                </label>
                <input
                  type="datetime-local"
                  className="w-full h-12 px-4 bg-white rounded-md border border-neutral-200 text-zinc-800 text-base font-normal focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Menu Selection */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-l-4 border-neutral-200 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-base leading-none">
                2
              </div>
              <h3 className="text-zinc-800 text-2xl font-bold leading-8">
                Menu Selection
              </h3>
            </div>

            {/* AI Recommendation Banner */}
            <div className="bg-[#FFF3E0] rounded-lg border-l-4 border-[#FF8C00] p-4 md:p-5 mb-6">
              <div className="text-red-600 text-base font-bold mb-1">
                🤖 AI Recommendation:
              </div>
              <p className="text-zinc-800 text-base font-normal leading-6">
                Most popular for office lunches in London: Ginger Fusion Wrap Platters + Spicy Wings
              </p>
            </div>

            {/* Dietary Requirements */}
            <div>
              <h4 className="text-zinc-800 text-lg font-semibold mb-3">
                Dietary Requirements
              </h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { id: 'vegan', label: '🌱 Vegan' },
                  { id: 'gluten-free', label: '🌾 Gluten-Free' },
                  { id: 'halal', label: '🥩 Halal' },
                  { id: 'keto', label: '⚡ Keto' },
                ].map((item) => {
                  const isActive = selectedDietary.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleDietary(item.id)}
                      className={`px-4 py-2 rounded-full text-sm font-normal border transition-colors ${
                        isActive
                          ? 'bg-red-50 border-red-600 text-red-600 font-medium'
                          : 'bg-zinc-100 border-neutral-200 text-zinc-800 hover:bg-zinc-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 3: Delivery & Setup */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-l-4 border-neutral-200 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-base leading-none">
                3
              </div>
              <h3 className="text-zinc-800 text-2xl font-bold leading-8">
                Delivery &amp; Setup
              </h3>
            </div>

            <div className="space-y-4">
              {[
                { id: 'delivery', label: '🚚 Delivery' },
                { id: 'pickup', label: '🏪 Pickup' },
                { id: 'full-setup', label: '🎪 Full Setup' },
              ].map((option) => (
                <label
                  key={option.id}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                >
                  <input
                    type="radio"
                    name="deliveryType"
                    value={option.id}
                    checked={deliveryType === option.id}
                    onChange={(e) => setDeliveryType(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      deliveryType === option.id
                        ? 'border-red-600 bg-white'
                        : 'border-neutral-500 group-hover:border-zinc-700'
                    }`}
                  >
                    {deliveryType === option.id && (
                      <div className="w-3 h-3 bg-red-600 rounded-full" />
                    )}
                  </div>
                  <span className="text-zinc-800 text-base font-normal">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Live Quote Calculator */}
        <div className="lg:col-span-4 sticky top-6">
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-red-600 p-6">
            <h3 className="text-red-600 text-2xl font-bold mb-6">
              Live Quote Calculator
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-zinc-100 text-zinc-800 text-base">
                <span>Ginger Fusion Wrap Platters (3)</span>
                <span>£89.97</span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-zinc-100 text-zinc-800 text-base">
                <span>Spicy Wings Selection (2 platters)</span>
                <span>£67.98</span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-zinc-100 text-zinc-800 text-base">
                <span>Fresh Sides &amp; Sauces</span>
                <span>£34.99</span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-zinc-100 text-stone-500 text-sm">
                <span>Delivery (within 5 miles)</span>
                <span>£12.00</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-red-600">
              <div className="flex justify-between items-baseline mb-1 text-zinc-800 font-bold text-base">
                <span>Total for {guests} guests</span>
                <span className="text-lg">£204.94</span>
              </div>
              <div className="text-stone-500 text-sm text-center mt-2">
                Per person: £8.20
              </div>
            </div>

            <button
              type="button"
              className="mt-6 w-full py-3 px-6 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-base font-semibold rounded-md transition-colors shadow-sm"
            >
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}