import Image from 'next/image';

interface ValueCard {
  title: string;
  imageSrc: string;
  description: React.ReactNode;
}

const valueCards: ValueCard[] = [
  {
    title: 'Flavor Innovation',
    imageSrc: '/paint.png',
    description: (
      <>
        Culture drives our menu creation, inspiring new
        <br className="hidden sm:block" />
        dishes that honor tradition while embracing bold
        <br className="hidden sm:block" />
        creativity.
      </>
    ),
  },
  {
    title: 'Community Engagement',
    imageSrc: '/hand.png',
    description: (
      <>
        Partnerships with local farms, chefs, and
        <br className="hidden sm:block" />
        community initiatives strengthen the fabric of
        <br className="hidden sm:block" />
        where we operate.
      </>
    ),
  },
  {
    title: 'Diversity & Inclusion',
    imageSrc: '/globe.png',
    description: (
      <>
        Stories of employees, partners, and customers
        <br className="hidden sm:block" />
        worldwide showcase the strength found in our
        <br className="hidden sm:block" />
        differences.
      </>
    ),
  },
  {
    title: 'Sustainability',
    imageSrc: '/plant.png',
    description: (
      <>
        From eco-packaging to responsible ingredient
        <br className="hidden sm:block" />
        sourcing, we&apos;re committed to reducing our
        <br className="hidden sm:block" />
        environmental impact.
      </>
    ),
  },
];

export default function WhatDrivesUsSection() {
  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <h2 className="text-center text-3xl font-semibold leading-10 text-[#333333]">
          What Drives Us Forward
        </h2>

        {/* Cards Grid */}
        <div className="mx-auto mt-12 grid max-w-[880px] grid-cols-1 gap-8 md:grid-cols-2">
          {valueCards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-center justify-center rounded-xl border border-[#E31E24]/30 bg-white p-8 text-center shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] transition-shadow duration-200 hover:shadow-lg"
            >
              {/* Reduced Image Icon Container (40px x 40px) */}
              <div className="relative h-10 w-10 shrink-0">
                <Image
                  src={card.imageSrc}
                  alt={card.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="mt-4 text-2xl font-bold leading-8 text-[#333333]">
                {card.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-base font-normal leading-6 text-[#333333]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}