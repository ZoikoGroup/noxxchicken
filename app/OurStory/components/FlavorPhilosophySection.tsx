import Image from 'next/image';

interface Dish {
  title: string;
  badgeText: string;
  description: React.ReactNode;
  buttonText: string;
  imageSrc?: string;
}

const dishes: Dish[] = [
  {
    title: 'Spicy Ginger Zinger',
    badgeText: 'Spicy Ginger\nZinger',
    description: (
      <>
        Inspired by Caribbean street food traditions,
        <br className="hidden sm:block" />
        featuring our signature ginger-heat blend.
      </>
    ),
    buttonText: 'Try AR View',
  },
  {
    title: 'Fusion Wraps',
    badgeText: 'Fusion Wraps',
    description: (
      <>
        Blending African and global spices in a modern,
        <br className="hidden sm:block" />
        accessible format for every palate.
      </>
    ),
    buttonText: 'Explore Flavors',
  },
  {
    title: 'Community Bowl',
    badgeText: 'Ginger Bowl',
    description: (
      <>
        A hearty combination reflecting the diversity and
        <br className="hidden sm:block" />
        warmth of our community roots.
      </>
    ),
    buttonText: 'See Ingredients',
  },
];

export default function FlavorPhilosophySection() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold leading-10 text-[#333333]">
            Our Flavor Philosophy
          </h2>
          {/* Reduced thickness using font-extralight (200 weight) */}
          <p className="mt-3 text-lg font-extralight leading-7 text-[#666666]">
            Explore signature dishes and their cultural inspiration that defines our
            <br className="hidden sm:block" />
            unique approach to fast-casual dining.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {dishes.map((dish) => (
            <div
              key={dish.title}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)]"
            >
              {/* Top Banner with Circular Badge */}
              <div className="relative flex h-48 w-full items-center justify-center bg-gradient-to-r from-[#FF8C00] to-[#FF8C00]">
                <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#E31E24] bg-gradient-to-br from-neutral-100 to-neutral-200 text-center shadow-sm">
                  {dish.imageSrc ? (
                    <Image
                      src={dish.imageSrc}
                      alt={dish.title}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="whitespace-pre-line text-xs font-semibold leading-5 text-[#666666]">
                      {dish.badgeText}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-col p-6">
                <h3 className="text-2xl font-bold leading-8 text-[#333333]">
                  {dish.title}
                </h3>
                <p className="mt-[12px] text-base font-normal leading-6 text-[#333333]">
                  {dish.description}
                </p>

                <div className="mt-[18px]">
                  <button
                    type="button"
                    className="inline-flex h-8 items-center justify-center rounded-md bg-[#EFEFEF] px-4 text-sm font-semibold text-[#000000] transition hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    {dish.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 