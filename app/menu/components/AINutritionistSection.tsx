import React from "react";

const QUICK_CHIPS = [
  "High Protein Options",
  "Under 500 Calories",
  "Gluten-Free Menu",
];

export default function AINutritionistSection() {
  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] rounded-2xl px-6 lg:px-12 py-10 lg:py-14 flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold leading-8 text-white">
            Ask Our AI Nutritionist
          </h2>
          <p className="mt-4 max-w-[640px] text-base font-normal leading-6 text-white opacity-90">
            Get personalized recommendations based on your dietary goals and
            preferences.
          </p>

          {/* Search input */}
          <div className="mt-8 w-full max-w-[600px] flex items-center gap-3">
            <input
              type="text"
              placeholder="e.g., I'm keto, what works for me?"
              className="flex-1 h-11 rounded-3xl bg-white px-5 text-base font-normal text-neutral-500 placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-white/60"
            />
            <button
              type="button"
              className="h-11 px-6 rounded-md bg-white text-base font-semibold text-orange-500 hover:bg-zinc-50 transition-colors cursor-pointer"
            >
              Ask
            </button>
          </div>

          {/* Quick chips */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                className="h-8 px-4 rounded-[20px] bg-white/20 text-sm font-normal text-white outline outline-1 outline-offset-[-1px] outline-white/30 hover:bg-white/30 transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
