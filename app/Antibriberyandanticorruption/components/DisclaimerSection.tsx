// components/DisclaimerSection.tsx
import React from "react";

export default function DisclaimerSection() {
  return (
    <section className="w-full flex justify-center py-10 bg-white">
      <div className="w-[1360px] h-24 relative mx-auto bg-[#FFF5F5] rounded-lg outline outline-2 outline-offset-[-2px] outline-[#E31E24]">
        <div className="w-[1282.62px] h-9 left-[26px] top-[28px] absolute text-center justify-center">
          <span className="text-zinc-800 text-sm font-bold         leading-5">
            Disclaimer:
          </span>
          <span className="text-zinc-800 text-sm font-normal         leading-5">
            {" "}This Policy is issued on behalf of Noxx Chicken under Zoiko Foods Corp., part of Zoiko Group Inc. It is not a substitute for law. <br />
            All parties must comply with local anti-bribery and anti-corruption regulations.
          </span>
        </div>
      </div>
    </section>
  );
}