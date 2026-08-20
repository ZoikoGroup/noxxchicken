'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function EventConciergeAssistant() {
  const [inputValue, setInputValue] = useState('');

  const quickHelpOptions = [
    'Do you provide utensils?',
    'Multiple delivery locations?',
    'Cancellation policy?',
  ];

  return (
    <section className="w-full py-[80px] px-4 md:px-8 bg-[#FFF8F0] font-['Inter',sans-serif]">
      {/* Container with linear gradient matching Figma */}
      <div className="max-w-[800px] mx-auto bg-gradient-to-r from-[#E31E24] to-[#FF8C00] rounded-2xl shadow-[0px_8px_30px_0px_rgba(227,30,36,0.20)] p-6 md:p-10 text-white">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-white text-3xl font-semibold leading-10 mb-1">
            Event Concierge Assistant
          </h2>
          <p className="text-white/80 text-base font-light leading-6">
            Get instant help planning your perfect catering order
          </p>
        </div>

        {/* Glassmorphism Chat Container */}
        <div className="bg-white/10 rounded-xl backdrop-blur-[5px] p-4 md:p-6 mb-8">
          
          {/* Chat Messages */}
          <div className="space-y-4 mb-6">
            
            {/* Bot Message 1 */}
            <div className="flex items-start justify-start gap-3">
              <div className="w-9 h-9 shrink-0 bg-white/20 rounded-2xl flex items-center justify-center overflow-hidden p-1.5">
                <Image
                  src="/bot.png"
                  alt="Bot"
                  width={24}
                  height={24}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="bg-white/20 rounded-xl p-3 md:p-4 text-white text-sm font-normal leading-5 max-w-[476px]">
                Hi! I&apos;m here to help with your catering needs. How many people<br className="hidden sm:inline" /> are you serving?
              </div>
            </div>

            {/* User Message (Person Avatar on Left of message bubble, aligned to right side) */}
            <div className="flex items-start justify-end gap-3 sm:pl-28">
              <div className="w-9 h-9 shrink-0 bg-white/20 rounded-2xl flex items-center justify-center overflow-hidden p-1.5">
                <Image
                  src="/person.png"
                  alt="User"
                  width={24}
                  height={24}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="bg-white/30 rounded-xl p-3 md:p-4 text-white text-sm font-normal leading-5 max-w-[476px]">
                We&apos;re having an office party for about 30 people
              </div>
            </div>

            {/* Bot Message 2 */}
            <div className="flex items-start justify-start gap-3">
              <div className="w-9 h-9 shrink-0 bg-white/20 rounded-2xl flex items-center justify-center overflow-hidden p-1.5">
                <Image
                  src="/bot.png"
                  alt="Bot"
                  width={24}
                  height={24}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="bg-white/20 rounded-xl p-3 md:p-4 text-white text-sm font-normal leading-5 max-w-[476px]">
                Perfect! For 30 people, I recommend our Corporate Fuel Bundle. Is<br className="hidden sm:inline" /> this a lunch event or evening party?
              </div>
            </div>

          </div>

          {/* Chat Input Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-full bg-white/90 rounded-3xl overflow-hidden px-4 py-2.5 flex items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="w-full bg-transparent text-zinc-800 placeholder:text-[#757575] text-sm font-normal focus:outline-none"
              />
            </div>
            <button
              type="button"
              className="w-full sm:w-auto bg-[#E31E24] hover:bg-[#c9181d] active:bg-[#b01318] text-white text-base font-semibold px-6 py-2.5 rounded-md transition-colors shadow-sm shrink-0"
            >
              Send
            </button>
          </div>
        </div>

        {/* Quick Help Pills */}
        <div className="text-center">
          <h3 className="text-white text-lg font-semibold leading-6 mb-3">
            Quick Help:
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {quickHelpOptions.map((option, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setInputValue(option)}
                className="bg-white/20 hover:bg-white/30 border border-white/30 rounded-full px-4 py-2 text-white text-sm font-normal transition-colors"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}