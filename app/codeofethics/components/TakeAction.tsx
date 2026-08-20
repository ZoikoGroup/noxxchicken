import React from 'react';

export default function TakeAction() {
  return (
    <section className="max-w-[1360px] mx-auto bg-red-50 rounded-xl px-4 md:px-10 py-12">
      <div className="flex flex-col items-center">
        <h2 className="text-red-600 text-3xl font-semibold                                  leading-[51.20px] text-center mb-8">
          Take Action
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-red-600 text-white text-base font-semibold                                  px-8 py-3 rounded-lg hover:bg-red-700 transition-colors">
            Report Concern →
          </button>
          <button className="bg-amber-500 text-white text-base font-semibold                                  px-8 py-3 rounded-lg hover:bg-amber-600 transition-colors">
            Download Code of Ethics (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
