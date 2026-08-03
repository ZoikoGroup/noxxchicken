import React from "react";
import Image from "next/image";

export default function JoinFreeNow() {
  const rewards = [
    {
      icon: "/ch.png",
      title: "Earn Points Every Order",
      description: (
        <>
          Get 10 points for every $1 spent
          <br />
          when you order through our app <br />
          or website.
        </>
      ),
    },
    {
      icon: "/gift.png",
      title: "Redeem for Free Meals",
      description: (
        <>
          Turn your points into free <br />
          sides, drinks, and complete <br />
          meals.
        </>
      ),
    },
    {
      icon: "/lock.png",
      title: "Unlock App-Only Offers",
      description: (
        <>
          Exclusive promotions and <br />
          early access to new menu <br />
          items.
        </>
      ),
    },
    {
      icon: "/cake.png",
      title: "Birthday Freebies",
      description: (
        <>
          Special birthday rewards and
          <br />
          surprise perks throughout the <br />
          year.
        </>
      ),
    },
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto py-12 px-6 flex flex-col items-center gap-10                  ">
      {/* Section Title */}
      <h2 className="text-red-600 text-3xl font-semibold text-center leading-[51.20px]">
        Join NoxxRewards™ and Start Earning
      </h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 w-full">
        {rewards.map((reward, index) => (
          <div
            key={index}
            className="w-full h-72 bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] px-6 pt-10 pb-8 flex flex-col items-center text-center"
          >
            {/* Image Icon */}
            <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
              <Image
                src={reward.icon}
                alt={reward.title}
                width={64}
                height={64}
                className="object-contain"
              />
            </div>

            {/* Heading */}
            <h3 className="text-zinc-800 text-2xl font-semibold leading-9 mb-2">
              {reward.title}
            </h3>

            {/* Description */}
            <p className="text-zinc-800 text-base font-normal leading-6">
              {reward.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="pt-2">
        <button className="w-48 h-14 bg-gradient-to-r from-red-600 to-amber-500 rounded-lg shadow-[0px_4px_15px_0px_rgba(227,30,36,0.30)] flex items-center justify-center text-white text-base font-bold hover:opacity-95 transition-opacity">
          Join Free Now
        </button>
      </div>
    </section>
  );
}