import React from "react";

export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Join for Free",
      description: (
        <>
          Sign up through our app or website in
          <br />
          under 30 seconds.
        </>
      ),
    },
    {
      number: "2",
      title: "Order & Earn",
      description: (
        <>
          Earn 10 points per $1 spent on every
          <br />
          order.
        </>
      ),
    },
    {
      number: "3",
      title: "Redeem Rewards",
      description: (
        <>
          Use points for free food and exclusive
          <br />
          member offers.
        </>
      ),
    },
  ];

  return (
    <section className="w-full bg-neutral-100 py-20 px-6          ">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-12">
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold text-center leading-[51.20px]">
          How NoxxRewards™ Works
        </h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-[30px] flex items-start space-x-5 min-h-[176px]"
            >
              {/* Badge Number */}
              <div className="w-12 h-12 flex-shrink-0 bg-gradient-to-br from-red-600 to-amber-500 rounded-full flex items-center justify-center text-white text-lg font-bold leading-7">
                {step.number}
              </div>

              {/* Text Content */}
              <div className="space-y-2">
                <h3 className="text-red-600 text-2xl font-semibold leading-9">
                  {step.title}
                </h3>
                <p className="text-zinc-800 text-base font-normal leading-6">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote Banner */}
        <div className="w-full bg-gradient-to-r from-red-600/10 to-amber-500/10 rounded-xl py-10 px-6 text-center flex flex-col items-center justify-center space-y-4">
          <h3 className="text-red-600 text-3xl font-semibold italic leading-10">
            &quot;Flavor tastes better when it&apos;s free.&quot;
          </h3>
          <p className="text-stone-500 text-base font-normal leading-6">
            Turn cravings into rewards with every Noxx Chicken order.
          </p>
        </div>
      </div>
    </section>
  );
}