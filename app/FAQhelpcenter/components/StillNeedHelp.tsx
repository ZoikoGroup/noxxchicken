import React from 'react';

export default function StillNeedHelp() {
  return (
    <section className="w-full min-h-[627px] bg-gradient-to-r from-[#E52422] to-[#FF8A00] relative py-16 px-4 flex justify-center font-sans">
      <div className="w-full max-w-[1280px] flex flex-col items-center">
        
        {/* Title */}
        <h2 className="text-white text-3xl font-semibold font-['Inter',sans-serif] leading-[51.20px] text-center">
          Still Need Help?
        </h2>

        {/* Subtitle */}
        <p className="text-white/90 text-lg font-normal font-['Inter',sans-serif] leading-7 text-center mt-2 max-w-[600px]">
          Our support team is here to assist you with any questions or concerns.
        </p>

        {/* Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[1200px] mt-10">
          
          {/* Card 1: Email Support */}
          <div className="h-[320px] bg-white/25 rounded-xl backdrop-blur-[5px] p-6 flex flex-col items-center justify-center border border-white/10 gap-[1.2px]">
            {/* Icon */}
            <div className="w-[56px] h-[56px] flex items-center justify-center mb-2">
              <img src="/d.png" alt="Email Icon" className="w-12 h-10 object-contain" />
            </div>
            {/* Card Title */}
            <h3 className="text-white text-2xl font-semibold font-['Inter',sans-serif] leading-9 text-center">
              Email Support
            </h3>
            {/* Card Description */}
            <p className="text-white/80 text-lg font-normal font-['Inter',sans-serif] leading-7 text-center">
              Get detailed help via email
            </p>

            {/* Button */}
            <button className="w-[144px] h-[40px] bg-white rounded-md flex items-center justify-center mt-4 hover:bg-white/90 transition-all">
              <span className="text-[#E52422] text-sm font-semibold font-['Inter',sans-serif]">
                Send Message
              </span>
            </button>
          </div>

          {/* Card 2: Phone Support */}
          <div className="h-[320px] bg-white/25 rounded-xl backdrop-blur-[5px] p-6 flex flex-col items-center justify-center border border-white/10 gap-[1.2px]">
            {/* Icon */}
            <div className="w-[56px] h-[56px] flex items-center justify-center mb-2">
              <img src="/ee.png" alt="Phone Icon" className="w-11 h-11 object-contain" />
            </div>
            {/* Card Title */}
            <h3 className="text-white text-2xl font-semibold font-['Inter',sans-serif] leading-9 text-center">
              Phone Support
            </h3>
            {/* Card Description */}
            <p className="text-white/80 text-lg font-normal font-['Inter',sans-serif] leading-7 text-center">
              Speak directly with our team
            </p>

            {/* Phone Numbers */}
            <div className="flex flex-col items-center mt-4">
              <p className="text-white text-sm font-normal font-['Inter',sans-serif] leading-6 text-center">
                USA: 1-800-NOXX-USA
              </p>
              <p className="text-white text-sm font-normal font-['Inter',sans-serif] leading-6 text-center">
                UK: +44-20-NOXX-UK
              </p>
            </div>
          </div>

          {/* Card 3: Live Chat */}
          <div className="h-[320px] bg-white/25 rounded-xl backdrop-blur-[5px] p-6 flex flex-col items-center justify-center border border-white/10 gap-[1.2px]">
            {/* Icon */}
            <div className="w-[56px] h-[56px] flex items-center justify-center mb-2">
              <img src="/f.png" alt="Live Chat Icon" className="w-14 h-14 object-contain" />
            </div>
            {/* Card Title */}
            <h3 className="text-white text-2xl font-semibold font-['Inter',sans-serif] leading-9 text-center">
              Live Chat
            </h3>
            {/* Card Description */}
            <p className="text-white/80 text-lg font-normal font-['Inter',sans-serif] leading-7 text-center">
              Quick answers to urgent questions
            </p>

            {/* Button */}
            <button className="w-[144px] h-[40px] bg-white rounded-md flex items-center justify-center mt-4 hover:bg-white/90 transition-all">
              <span className="text-[#E52422] text-sm font-semibold font-['Inter',sans-serif]">
                Start Chat
              </span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}