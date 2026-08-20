// components/OurCommitment.tsx
import React from "react";

export default function OurCommitment() {
  return (
    <div className="w-full py-12 flex justify-center                     ">
      <div className="w-[1360px] max-w-full px-4">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px]">
            Our Commitment
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          
          {/* Card 1: Serious Investigation */}
          <div className="bg-[#FFFAE8] rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-sm h-52">
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Serious Investigation
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6 max-w-[240px]">
              We take reports seriously and investigate fairly.
            </p>
          </div>

          {/* Card 2: No Retaliation */}
          <div className="bg-[#FFFAE8] rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-sm h-52">
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              No Retaliation
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6 max-w-[240px]">
              Retaliation of any kind is strictly prohibited.
            </p>
          </div>

          {/* Card 3: Confidentiality */}
          <div className="bg-[#FFFAE8] rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-sm h-52">
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Confidentiality
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6 max-w-[240px]">
              Confidentiality maintained wherever legally possible.
            </p>
          </div>

          {/* Card 4: Professional Oversight */}
          <div className="bg-[#FFFAE8] rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-sm h-52">
            <h3 className="text-red-600 text-2xl font-bold leading-9 mb-3">
              Professional Oversight
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6 max-w-[250px]">
              Oversight by <span className="font-bold">Zoiko Foods Compliance Team</span>, under <span className="font-bold">Zoiko Group governance</span>.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}