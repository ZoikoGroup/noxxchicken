import React from "react";

export default function ReadyToOrderSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-rose-700 py-14 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col items-center text-center">
        <h2 className="text-3xl font-semibold leading-10 text-white">
          Ready to Order?
        </h2>
        <p className="mt-4 max-w-[700px] text-lg font-light leading-7 text-white opacity-90">
          Your cart is empty - start with our AI recommendations or browse the
          full menu
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-8">
          <button
            type="button"
            className="inline-flex h-12 px-8 items-center justify-center bg-white rounded-md text-base font-semibold text-[#E31E24] hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            Start Your Order
          </button>
          <button
            type="button"
            className="inline-flex h-12 px-8 items-center justify-center bg-amber-500 rounded-md text-base font-semibold text-white hover:bg-amber-600 transition-colors cursor-pointer"
          >
            Find Nearest Store
          </button>
        </div>
      </div>
    </section>
  );
}
