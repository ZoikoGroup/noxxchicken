import React from "react";
import Image from "next/image";

export default function EarnPointsEverywhere() {
  const cards = [
    {
      icon: "/mob.png",
      title: "Direct App Orders",
      description: (
        <>
          Earn 10 points per $1 spent when ordering through
          <br />
          the Noxx app.
        </>
      ),
      badge: (
        <div className="px-4 py-1.5 bg-emerald-100 rounded-full flex items-center justify-center">
          <span className="text-green-600 text-xs font-semibold leading-5">
            Available Now
          </span>
        </div>
      ),
    },
    {
      icon: "/gift.png",
      title: "Gift Card Reloads",
      description: (
        <>
          Earn points when you reload your Noxx gift card
          <br />
          balance.
        </>
      ),
      badge: (
        <div className="px-4 py-1.5 bg-amber-100 rounded-full flex items-center justify-center">
          <span className="text-yellow-800 text-xs font-semibold leading-5">
            Phase 2
          </span>
        </div>
      ),
    },
    {
      icon: "/mob.png",
      title: "In-Store Scanning",
      description: (
        <>
          Scan QR codes on receipts to claim points from in-
          <br />
          store purchases.
        </>
      ),
      badge: (
        <span className="text-stone-500 text-sm font-normal italic leading-6">
          Caribbean stores, expanding globally
        </span>
      ),
    },
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto py-12 px-6 flex flex-col items-center gap-10                      ">
      {/* Section Title */}
      <h2 className="text-red-600 text-3xl font-semibold text-center leading-[51.20px]">
        Earn Points Everywhere
      </h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {cards.map((card, index) => (
          <div
            key={index}
            className="w-full h-80 bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] px-6 pt-10 pb-8 flex flex-col items-center text-center justify-between"
          >
            {/* Top Content */}
            <div className="flex flex-col items-center text-center">
              {/* Image Icon */}
              <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-zinc-800 text-2xl font-semibold leading-9 mb-2">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-zinc-800 text-base font-normal leading-6">
                {card.description}
              </p>
            </div>

            {/* Bottom Badge / Subtitle */}
            <div className="flex justify-center items-center">
              {card.badge}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}