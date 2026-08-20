import React from "react";
import Image from "next/image";

const SOURCE_CARDS = [
  {
    title: "Today's Chicken Source",
    icon: "/truck.png",
    iconAlt: "Truck icon",
    name: "Hillcrest Farm",
    detail: " - 24 miles away",
    description: (
      <>
        Free-range, ethically raised with sustainable
        <br />
        practices
      </>
    ),
    button: "View Farm Details",
  },
  {
    title: "Spice Origins",
    name: "Kerala, India",
    detail: " - Direct trade partnership",
    description: (
      <>
        Supporting local farming communities since
        <br />
        2018
      </>
    ),
    button: "Trace Ingredients",
  },
  {
    title: "Mango Sources",
    icon: "/mango.png",
    iconAlt: "Mango icon",
    name: "Kenya Ethical Farms",
    detail: " - Fair trade certified",
    description: (
      <>
        Blockchain verified sourcing and
        <br />
        authenticity
      </>
    ),
    button: "Verify Origin",
  },
];

export default function FarmToTableSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <h2 className="text-center text-3xl font-semibold leading-10 text-zinc-800">
          From Farm to Table
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center">
          {SOURCE_CARDS.map((card) => (
            <article
              key={card.title}
              className="w-full max-w-[384px] h-72 bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] px-6 pt-10 pb-8 flex flex-col items-center text-center"
            >
              <h3 className="inline-flex items-center gap-2 text-2xl font-bold leading-8 text-[#E31E24]">
                {card.icon && (
                  <Image
                    src={card.icon}
                    alt={card.iconAlt}
                    width={24}
                    height={24}
                    className="w-6 h-6 object-contain"
                  />
                )}
                {card.title}
              </h3>
              <p className="mt-4 text-base leading-6 text-zinc-800">
                <span className="font-bold">{card.name}</span>
                <span className="font-normal">{card.detail}</span>
              </p>
              <p className="mt-4 text-base font-normal leading-6 text-zinc-800">
                {card.description}
              </p>
              <button
                type="button"
                className="mt-auto h-12 px-6 rounded-md outline outline-4 outline-offset-[-2px] outline-[#E31E24] text-base font-bold text-[#E31E24] hover:bg-[#E31E24]/5 transition-colors cursor-pointer"
              >
                {card.button}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
