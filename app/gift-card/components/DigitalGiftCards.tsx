'use client';

import React, { useState } from 'react';

const CARD_TEMPLATES = [
  { id: 'holiday', name: 'Holiday', bg: 'from-red-600 to-orange-500' },
  { id: 'birthday', name: 'Birthday', bg: 'from-purple-800 to-pink-600' },
  { id: 'thankyou', name: 'Thank You', bg: 'from-green-700 to-lime-600' },
  { id: 'classic', name: 'Classic', bg: 'from-red-600 to-amber-500' },
];

export default function GiftCardCustomizer() {
  const [selectedTemplate, setSelectedTemplate] = useState('holiday');
  const [amount, setAmount] = useState('10');
  const [customAmount, setCustomAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
      
      {/* Figma Specified Heading */}
      <h2 className="text-center text-red-600 text-3xl font-semibold font-sans leading-[51.20px] mb-12">
        Digital Gift Cards
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Interactive Gift Card Templates Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {CARD_TEMPLATES.map((card) => {
            const isSelected = selectedTemplate === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSelectedTemplate(card.id)}
                className={`group relative w-full aspect-[3/2] rounded-xl bg-gradient-to-br ${card.bg} p-6 flex items-center justify-center shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] focus:outline-none ${
                  isSelected ? 'ring-4 ring-red-600 ring-offset-2' : ''
                }`}
              >
                <span className="text-white text-lg sm:text-2xl font-semibold font-sans drop-shadow-sm select-none">
                  {card.name}
                </span>
                {isSelected && (
                  <span className="absolute top-3 right-3 bg-red-600 text-white rounded-full p-1 text-xs shadow-md">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Side: Customizer Form Card */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.08)] border border-neutral-100/50 max-w-2xl mx-auto lg:w-full">
          <h3 className="text-zinc-800 text-2xl font-bold font-sans mb-6">
            Customize Your Gift Card
          </h3>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            
            {/* Amount Selection Section */}
            <div>
              <span className="block text-zinc-800 text-base font-semibold font-sans mb-3">
                Amount
              </span>
              <div className="flex flex-wrap gap-3">
                {['10', '25', '50', '100'].map((val) => {
                  const isAmountSelected = amount === val && !customAmount;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmount(val);
                        setCustomAmount('');
                      }}
                      className={`h-11 px-5 rounded-md text-sm font-semibold transition-all duration-200 ${
                        isAmountSelected
                          ? 'bg-red-600 text-white border-2 border-red-600 shadow-md'
                          : 'bg-white text-zinc-800 border-2 border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
                      }`}
                    >
                      ${val}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Amount Input Field */}
            <div>
              <input
                type="number"
                placeholder="Custom Amount"
                value={customAmount}
                onChange={(e) => {
                  setAmount('');
                  setCustomAmount(e.target.value);
                }}
                className="w-full h-12 px-4 bg-white border-2 border-neutral-200 rounded-md text-zinc-800 placeholder-neutral-400 font-sans text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/20 transition-all"
              />
            </div>

            {/* Recipient & Sender Input Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-800 text-sm font-semibold font-sans mb-2">
                  Recipient Name
                </label>
                <input
                  type="text"
                  placeholder="Who's this for?"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full h-12 px-4 bg-white border-2 border-neutral-200 rounded-md text-zinc-800 placeholder-neutral-400 font-sans text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-zinc-800 text-sm font-semibold font-sans mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="From"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full h-12 px-4 bg-white border-2 border-neutral-200 rounded-md text-zinc-800 placeholder-neutral-400 font-sans text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/20 transition-all"
                />
              </div>
            </div>

            {/* Next Action Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-36 h-14 bg-red-600 hover:bg-red-700 active:scale-95 text-white rounded-full font-bold font-sans text-base shadow-md hover:shadow-lg transition-all duration-200"
              >
                Next
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}