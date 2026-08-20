import Image from 'next/image';

interface Metric {
  label: string;
  fillPercentage: string;
}

interface FlavorFamily {
  title: string;
  subtitle: string;
  iconSrc: string;
  borderColor: string;
  metrics: Metric[];
  dishes: string[];
}

const flavorFamilies: FlavorFamily[] = [
  {
    title: 'Spicy-Savory',
    subtitle: 'Heat Meets Depth',
    iconSrc: '/fire.png',
    borderColor: 'border-[#FF4500]',
    metrics: [
      { label: 'Heat Level', fillPercentage: 'w-[80%]' },
      { label: 'Richness', fillPercentage: 'w-[88%]' },
      { label: 'Complexity', fillPercentage: 'w-[80%]' },
    ],
    dishes: ['Ginger Heat Wings', 'Spicy Zinger Sandwich', 'Smoky Ginger Bowl'],
  },
  {
    title: 'Sweet-Zesty',
    subtitle: 'Bright & Balanced',
    iconSrc: '/lemon.png',
    borderColor: 'border-[#FFD700]',
    metrics: [
      { label: 'Sweetness', fillPercentage: 'w-[75%]' },
      { label: 'Tanginess', fillPercentage: 'w-[80%]' },
      { label: 'Freshness', fillPercentage: 'w-[94%]' },
    ],
    dishes: ['Mango Ginger Wrap', 'Citrus Ginger Slaw', 'Tropical Fusion Bowl'],
  },
  {
    title: 'Bold-Umami',
    subtitle: 'Rich & Savory',
    iconSrc: '/garlic.png',
    borderColor: 'border-[#8B4513]',
    metrics: [
      { label: 'Umami', fillPercentage: 'w-[88%]' },
      { label: 'Depth', fillPercentage: 'w-[80%]' },
      { label: 'Boldness', fillPercentage: 'w-[94%]' },
    ],
    dishes: ['Garlic Ginger Tenders', 'Teriyaki Fusion Bowl', 'Umami Bomb Sandwich'],
  },
  {
    title: 'Herbal-Refreshing',
    subtitle: 'Cool & Crisp',
    iconSrc: '/leaves.png',
    borderColor: 'border-[#32CD32]',
    metrics: [
      { label: 'Freshness', fillPercentage: 'w-[94%]' },
      { label: 'Herbaceous', fillPercentage: 'w-[80%]' },
      { label: 'Cooling', fillPercentage: 'w-[88%]' },
    ],
    dishes: ['Mint Ginger Lemonade', 'Cucumber Herb Dip', 'Garden Fresh Wrap'],
  },
];

export default function FlavorFamilies() {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1360px] mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-[47px] sm:mb-[63px]">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#333333] leading-10">
            Signature Flavor Families
          </h2>
          <p className="mt-[13.6px] text-base sm:text-lg text-[#666666] leading-7 font-light">
            Explore our four core flavor profiles, each built around our signature ginger fusion
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-[820px] mx-auto">
          {flavorFamilies.map((family) => (
            <div
              key={family.title}
              className={`bg-white rounded-2xl shadow-[0px_8px_25px_0px_rgba(0,0,0,0.10)] border-t-[5px] ${family.borderColor} p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl`}
            >
              <div>
                {/* Icon Container */}
                <div className="w-12 h-12 mx-auto mb-[14px] flex items-center justify-center">
                  <Image
                    src={family.iconSrc}
                    alt={`${family.title} icon`}
                    width={48}
                    height={48}
                    className="w-12 h-12 object-contain"
                  />
                </div>

                {/* Title & Subtitle */}
                <div className="text-center mb-[22px]">
                  <h3 className="text-2xl font-bold text-[#333333] leading-8">
                    {family.title}
                  </h3>
                  <p className="mt-[13px] text-base text-[#666666] font-normal italic leading-6">
                    {family.subtitle}
                  </p>
                </div>

                {/* Flavor Metrics */}
                <div className="space-y-3.5 mb-7">
                  {family.metrics.map((metric) => (
                    <div key={metric.label} className="flex items-center justify-between gap-3 text-xs font-semibold text-[#666666]">
                      <span className="w-20 flex-shrink-0">{metric.label}</span>
                      <div className="flex-1 bg-[#E0E0E0] h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full bg-gradient-to-r from-[#E31E24] to-amber-500 rounded-full ${metric.fillPercentage}`} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Featured Dishes */}
                <div className="mb-6">
                  <h4 className="text-base font-semibold text-[#333333] mb-3">
                    Featured Dishes:
                  </h4>
                  <ul className="space-y-2">
                    {family.dishes.map((dish) => (
                      <li key={dish} className="flex items-center gap-2 text-sm">
                        <span className="text-[#E31E24] text-[11px] font-black leading-none select-none">➔</span>
                        <span className="text-[#666666] font-normal">{dish}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div>
                <button
                  type="button"
                  className="w-fit h-9 px-4 bg-[#E31E24] text-white font-medium text-xs sm:text-sm rounded hover:bg-[#c4171d] transition-colors cursor-pointer shadow-sm flex items-center justify-center"
                >
                  Explore This Palette
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}