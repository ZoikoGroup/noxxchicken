import React from "react";
import Image from "next/image";

const CATEGORY_TABS = [
  { label: "All Items", active: true },
  { label: "Chicken", active: false },
  { label: "Wraps & Bowls", active: false },
  { label: "Sides", active: false },
  { label: "Drinks", active: false },
  { label: "Desserts", active: false },
];

const MENU_ITEMS = [
  {
    image: "/Background (21).png",
    alt: "Ginger Heat Wings",
    title: "Ginger Heat Wings",
    description: (
      <>
        Crispy wings with our signature
        <br />
        ginger-spice glaze
      </>
    ),
    price: "£6.99",
    rating: "4.8",
  },
  {
    image: "/Background (22).png",
    alt: "Mango Fusion Wrap",
    title: "Mango Fusion Wrap",
    description: (
      <>
        Sweet and zesty mango with grilled
        <br />
        chicken
      </>
    ),
    price: "£7.99",
    rating: "4.6",
  },
  {
    image: "/Background (23).png",
    alt: "Garlic Ginger Teriyaki Bowl",
    title: "Garlic Ginger Teriyaki Bowl",
    description: (
      <>
        Bold umami flavors with fresh
        <br />
        vegetables
      </>
    ),
    price: "£8.99",
    rating: "4.7",
  },
  {
    image: "/Background (24).png",
    alt: "Cooling Ginger Slushie",
    title: "Cooling Ginger Slushie",
    description: (
      <>
        Refreshing drink to balance spicy
        <br />
        flavors
      </>
    ),
    price: "£3.49",
    rating: "4.5",
  },
  {
    image: "/Background (25).png",
    alt: "Ginger Spiced Fries",
    title: "Ginger Spiced Fries",
    description: <>Crispy fries with our house spice blend</>,
    price: "£4.49",
    rating: "4.4",
  },
  {
    image: "/Background (26).png",
    alt: "Herbal Cucumber Dip",
    title: "Herbal Cucumber Dip",
    description: (
      <>
        Cool and refreshing with mint and
        <br />
        herbs
      </>
    ),
    price: "£2.99",
    rating: "4.3",
  },
];

export default function FullMenuSection() {
  return (
    <section className="w-full bg-orange-50">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <h2 className="text-center text-3xl font-semibold leading-10 text-zinc-800">
          Full Menu
        </h2>

        {/* Category tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.label}
              type="button"
              className={`h-11 px-6 rounded-3xl text-base font-bold transition-colors cursor-pointer ${
                tab.active
                  ? "bg-[#E31E24] outline outline-2 outline-offset-[-2px] outline-[#E31E24] text-white"
                  : "bg-white outline outline-2 outline-offset-[-2px] outline-neutral-200 text-black hover:outline-neutral-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product cards */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
          {MENU_ITEMS.map((item) => (
            <article
              key={item.title}
              className="w-full max-w-[288px] bg-white rounded-xl shadow-[0px_4px_15px_0px_rgba(0,0,0,0.10)] overflow-hidden"
            >
              <div className="relative w-full aspect-[301/150]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 288px"
                />
              </div>
              <div className="px-5 pb-6">
                <h3 className="mt-4 text-lg font-bold leading-6 text-zinc-800">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-normal leading-6 text-stone-500">
                  {item.description}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-base font-bold leading-6 text-[#E31E24]">
                    {item.price}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-normal leading-6 text-amber-500">
                    <Image
                      src="/star.png"
                      alt="Star icon"
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5 object-contain"
                    />
                    {item.rating}
                  </span>
                </div>
                <button
                  type="button"
                  className="mt-4 h-8 w-28 rounded-md bg-[#E31E24] text-sm font-semibold text-white hover:bg-[#c2181d] transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
