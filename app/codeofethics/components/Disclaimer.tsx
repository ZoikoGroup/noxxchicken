import React from 'react';

export default function Disclaimer() {
  return (
    <section className="w-full px-4 md:px-10 py-6">
      <div className="max-w-[1360px] mx-auto bg-red-50 rounded-lg border-2 border-red-600 p-6 flex items-center justify-center text-center">
        <p className="text-sm font-normal                leading-5 text-center">
          <span className="text-zinc-800 font-bold">Disclaimer:</span>{' '}
          <span className="text-zinc-800">
            This Code of Ethics applies across Noxx Chicken under Zoiko Foods Corp. and Zoiko Group Inc. It serves as an umbrella framework,<br />complemented by detailed policies such as Anti-Bribery, Anti-Tax Evasion, and Supply Chain Transparency.
          </span>
        </p>
      </div>
    </section>
  );
}
