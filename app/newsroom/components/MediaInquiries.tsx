import React from 'react';

export default function MediaInquiries() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E52522] to-amber-500 py-16 px-6 md:px-12 flex items-center justify-center">
      <div className="max-w-4xl w-full flex flex-col items-center text-center">
        
        {/* Media Inquiries Title */}
        <h2 className="text-white text-3xl font-semibold                        leading-10 mb-3 select-none">
          Media Inquiries
        </h2>

        {/* Supporting Copy Description */}
        <p className="max-w-3xl opacity-90 text-white text-lg font-normal                        leading-7 mb-7">
          For press inquiries, interview requests, or additional information, please contact our media relations team.
        </p>

        {/* Interactive Button Anchor Elements */}
        <button 
          type="button" 
          className="h-11 px-6 bg-white rounded-md flex items-center justify-center hover:bg-neutral-50 active:scale-[0.99] transition-all shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)]"
        >
          <span className="text-[#E52522] text-base font-semibold                        whitespace-nowrap">
            Schedule Interview
          </span>
        </button>

      </div>
    </section>
  );
}