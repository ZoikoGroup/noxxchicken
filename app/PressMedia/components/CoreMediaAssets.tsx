import React from 'react';

interface AssetProps {
  icon: string;
  title: string;
}

const assets: AssetProps[] = [
  { icon: '🎨', title: 'Logos & Brand Guidelines' },
  { icon: '📸', title: 'Product & Store Photography' },
  { icon: '📊', title: 'Fast Facts One-Pager' },
  { icon: '📰', title: 'Press Releases' },
  { icon: '👥', title: 'Leadership Profiles' },
];

export default function CoreMediaAssets() {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="text-center text-[#E31E24] text-3xl font-semibold font-sans mb-10 tracking-wide">
          Core Media Assets
        </h2>

        {/* Assets List */}
        <div className="space-y-4">
          {assets.map((asset, index) => (
            <div
              key={index}
              className="w-full bg-white rounded-xl p-6 flex items-center justify-between shadow-[0px_5px_20px_0px_rgba(0,0,0,0.06)] border border-gray-100/50 transition-all duration-200 hover:shadow-[0px_8px_25px_0px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 cursor-pointer"
            >
              {/* Left Side: Icon & Title */}
              <div className="flex items-center gap-5">
                <span className="text-2xl w-8 text-center select-none" role="img" aria-label={asset.title}>
                  {asset.icon}
                </span>
                <h3 className="text-zinc-800 text-lg sm:text-xl font-semibold font-sans">
                  {asset.title}
                </h3>
              </div>

              {/* Right Side: Plus Indicator */}
              <span className="text-[#E31E24] text-3xl font-light select-none leading-none">
                +
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}