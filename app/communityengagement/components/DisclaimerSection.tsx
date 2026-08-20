// components/DisclaimerSection.tsx
import React from "react";

export default function DisclaimerSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 flex justify-center">
        <p className="max-w-[1336px] text-center text-sm font-bold leading-[21px] text-[#666666]">
          Community Engagement Disclaimer: Community engagement programs are
          managed by Noxx Chicken under Zoiko Foods Corp., part of Zoiko Group
          Inc. Programs vary by region. Impact will be tracked and reported
          transparently as initiatives expand.
        </p>
      </div>
    </section>
  );
}
