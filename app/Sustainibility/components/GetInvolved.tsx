import React from 'react';

export default function GetInvolved() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-16 px-4">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center justify-center text-center space-y-3">
        {/* Title */}
        <h2 className="text-white text-3xl font-semibold font-sans leading-[51.20px]">
          Get Involved
        </h2>

        {/* Description */}
        <p className="text-white text-base font-normal font-sans leading-6 max-w-lg">
          In-store recycling prompts: "Please recycle your Noxx cup or box."
        </p>

        {/* Hashtag & Call to Action */}
        <div className="pt-2 space-y-1">
          <div className="text-[#FFE4E1] text-2xl font-semibold font-sans leading-10">
            #NoxxForTheFuture
          </div>
          <p className="text-white text-base font-normal font-sans leading-6">
            Share your sustainability actions with us!
          </p>
        </div>
      </div>
    </section>
  );
}