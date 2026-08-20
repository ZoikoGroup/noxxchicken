// components/CookiePolicy.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function CookiePolicy() {
  return (
    <section className="w-full py-12 flex justify-center                                  ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Main Wrapper Container */}
        <div className="w-full bg-[#FFFAE8] rounded-xl p-10 flex flex-col items-center shadow-sm">
          
          {/* Contact Section */}
          <div className="text-center mb-8">
            <h3 className="text-red-600 text-2xl font-semibold leading-[51.20px]">
              Contact For legal inquiries:
            </h3>
            <a 
              href="mailto:legal@zoikogroup.com" 
              className="text-red-600 text-xl font-normal leading-7 hover:underline block mt-1"
            >
              legal@zoikogroup.com
            </a>
          </div>

          {/* Related Policies Header */}
          <div className="text-center mb-8">
            <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px]">
              Related Policies
            </h2>
          </div>

          {/* 3-Column Policy Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            
            {/* Card 1: Privacy Policy */}
            <Link 
              href="/privacy-policy" 
              className="w-full bg-[#FFECED] rounded-lg border-l-4 border-[#FF8C00] p-6 flex items-center gap-3 shadow-sm transition hover:opacity-95"
            >
              <span className="text-red-600 text-base font-medium leading-6">
                Privacy Policy
              </span>
              <div className="w-3.5 h-3.5 relative flex items-center justify-center">
                <Image 
                  src="/redd.png" 
                  alt="Arrow" 
                  width={14} 
                  height={14} 
                  className="object-contain"
                />
              </div>
            </Link>

            {/* Card 2: Terms & Conditions */}
            <Link 
              href="/terms-and-conditions" 
              className="w-full bg-[#FFECED] rounded-lg border-l-4 border-[#FF8C00] p-6 flex items-center gap-3 shadow-sm transition hover:opacity-95"
            >
              <span className="text-red-600 text-base font-medium leading-6">
                Terms &amp; Conditions
              </span>
              <div className="w-3.5 h-3.5 relative flex items-center justify-center">
                <Image 
                  src="/redd.png" 
                  alt="Arrow" 
                  width={14} 
                  height={14} 
                  className="object-contain"
                />
              </div>
            </Link>

            {/* Card 3: Cookie Policy */}
            <Link 
              href="/cookie-policy" 
              className="w-full bg-[#FFECED] rounded-lg border-l-4 border-[#FF8C00] p-6 flex items-center gap-3 shadow-sm transition hover:opacity-95"
            >
              <span className="text-red-600 text-base font-medium leading-6">
                Cookie Policy
              </span>
              <div className="w-3.5 h-3.5 relative flex items-center justify-center">
                <Image 
                  src="/redd.png" 
                  alt="Arrow" 
                  width={14} 
                  height={14} 
                  className="object-contain"
                />
              </div>
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}