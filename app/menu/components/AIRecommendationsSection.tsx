import React from "react";
import Image from "next/image";

const RECOMMENDED_DISHES = [
  {
    image: "/Background (17).png",
    alt: "Spicy Ginger Zinger",
    title: "Spicy Ginger Zinger",
    description: (
      <>
        Our signature dish with Caribbean-inspired
        <br />
        ginger heat blend
      </>
    ),
    price: "£8.99",
    cal: "520 cal",
    time: "8 min",
    badge: {
      text: "Trending",
      icon: "/fire.png",
      alt: "Fire icon",
      className: "bg-[#E31E24]",
    },
    button: "Customize",
  },
  {
    image: "/Background (18).png",
    alt: "Global Fusion Wrap",
    title: "Global Fusion Wrap",
    description: (
      <>
        African and global spices in a modern,
        <br />
        accessible format
      </>
    ),
    price: "£7.49",
    cal: "420 cal",
    time: "6 min",
    badge: {
      text: "Popular",
      icon: "/star.png",
      alt: "Star icon",
      className: "bg-amber-500",
    },
    button: "See AR View",
  },
  {
    image: "/Background (19).png",
    alt: "Warming Ginger Bowl",
    title: "Warming Ginger Bowl",
    description: (
      <>
        Perfect comfort food for Manchester&apos;s
        <br />
        chilly weather
      </>
    ),
    price: "£9.49",
    cal: "580 cal",
    time: "10 min",
    badge: { text: "❄️ Weather Pick", className: "bg-sky-500" },
    button: "Nutritional Info",
  },
];

export default function AIRecommendationsSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <h2 className="text-center text-3xl font-semibold leading-10 text-zinc-800">
          Today&apos;s AI Recommendations
        </h2>
        <p className="mt-3 text-center text-lg font-normal leading-7 text-stone-500">
          Curated based on Manchester weather, local trends, and your taste
          preferences.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center">
          {RECOMMENDED_DISHES.map((dish) => (
            <article
              key={dish.title}
              className="w-full max-w-[384px] bg-white rounded-2xl shadow-[0px_8px_25px_0px_rgba(0,0,0,0.10)] overflow-hidden"
            >
              <div className="relative w-full aspect-[407/200]">
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 384px"
                />
                <span
                  className={`absolute top-[15px] right-[15px] inline-flex h-7 px-3 items-center justify-center gap-1 rounded-2xl text-xs font-semibold leading-5 text-white ${dish.badge.className}`}
                >
                  {dish.badge.icon && (
                    <Image
                      src={dish.badge.icon}
                      alt={dish.badge.alt}
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5 object-contain"
                    />
                  )}
                  {dish.badge.text}
                </span>
              </div>
              <div className="px-6 pb-8">
                <h3 className="mt-5 text-2xl font-bold leading-8 text-zinc-800">
                  {dish.title}
                </h3>
                <p className="mt-3 -mr-6 text-base font-normal leading-6 text-stone-500">
                  {dish.description}
                </p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-lg font-bold leading-7 text-[#E31E24]">
                    {dish.price}
                  </span>
                  <span className="text-sm font-normal leading-6 text-stone-500">
                    {dish.cal}
                  </span>
                  <span className="text-sm font-normal leading-6 text-stone-500">
                    {dish.time}
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="h-12 rounded-md bg-[#E31E24] text-base font-semibold text-white hover:bg-[#c2181d] transition-colors cursor-pointer"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    className="h-12 rounded-md outline outline-2 outline-offset-[-2px] outline-[#E31E24] text-base font-semibold text-[#E31E24] hover:bg-[#E31E24]/5 transition-colors cursor-pointer"
                  >
                    {dish.button}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
