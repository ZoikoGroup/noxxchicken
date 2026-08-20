// components/Disclaimer.tsx
import React from 'react';

export default function Disclaimer() {
  return (
    <section className="w-full py-12 flex justify-center        ">
      <div className="w-[1360px] max-w-full px-4">
        <div className="w-full bg-[#FFF5F5] rounded-lg outline outline-2 outline-offset-[-2px] outline-red-600 h-24 flex items-center justify-center px-6 shadow-sm">
          <p className="text-center max-w-[798px]">
            <span className="text-red-600 text-sm font-bold         leading-5">Disclaimer:</span>
            <span className="text-zinc-800 text-sm font-normal         leading-5">
              {" "}This Whistleblowing Policy applies to Noxx Chicken under Zoiko Foods Corp., part of Zoiko Group Inc. It<br />
              complements statutory protections in each jurisdiction and does not replace them.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}