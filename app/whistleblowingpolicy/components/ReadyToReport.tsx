// components/ReadyToReport.tsx
import React from 'react';

export default function ReadyToReport() {
  return (
    <section className="w-full py-16 flex justify-center                         ">
      <div className="w-[1360px] max-w-full px-4">
        <div className="w-full bg-[#F5F5F5] rounded-xl py-12 px-6 flex flex-col items-center relative shadow-sm">
          
          {/* Section Heading */}
          <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-8 text-center">
            Ready to Report a Concern?
          </h2>

          {/* Action Buttons Container */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            
            {/* Button 1: Email a Concern */}
            <a 
              href="mailto:ethics@noxxchicken.com" 
              className="bg-red-600 hover:bg-red-700 transition-colors rounded-lg px-6 py-3 flex items-center justify-center text-white text-base font-semibold shadow-sm"
            >
              Email a Concern
            </a>

            {/* Button 2: Contact Compliance Officer */}
            <a 
              href="#contact" 
              className="bg-amber-500 hover:bg-amber-600 transition-colors rounded-lg px-6 py-3 flex items-center justify-center text-white text-base font-semibold shadow-sm"
            >
              Contact Compliance Officer
            </a>

            {/* Button 3: Report Anonymously (Phase 2) */}
            <div className="bg-[#666666] opacity-90 rounded-lg px-6 py-3 flex items-center justify-center text-white text-base font-semibold shadow-sm cursor-not-allowed">
              Report Anonymously (Phase 2)
            </div>

          </div>

          {/* Note Pill */}
          <div className="rounded-full border border-zinc-300 px-8 py-3 flex items-center justify-center shadow-sm">
            <p className="text-red-600 text-base font-semibold leading-6 text-center">
              No retaliation. All reports confidential.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}