"use client";

import React from "react";

export default function ContactMedia() {
  return (
    // Reduced bottom padding by 10px (py-20 -> pt-20 pb-[70px])
    <section className="w-full bg-[#F5F5F5] pt-20 pb-[70px] px-6">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-center text-[#333333] text-3xl font-semibold mb-[30px]">
          Contact Media Relations
        </h2>

        <div className="bg-white rounded-xl shadow-[0px_4px_12px_0px_rgba(0,0,0,0.05)] p-10">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            
            <div className="flex flex-col gap-2">
              <label className="text-[#333333] text-base font-semibold">Full Name</label>
              <input type="text" className="w-full h-12 border-2 border-[#F5F5F5] rounded-lg px-4" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[#333333] text-base font-semibold">Media Outlet</label>
              <input type="text" className="w-full h-12 border-2 border-[#F5F5F5] rounded-lg px-4" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[#333333] text-base font-semibold">Email Address</label>
              <input type="email" className="w-full h-12 border-2 border-[#F5F5F5] rounded-lg px-4" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[#333333] text-base font-semibold">Inquiry Type</label>
              <div className="w-full h-12 relative bg-zinc-100 rounded-lg outline outline-2 outline-offset-[-2px] outline-neutral-100 flex items-center px-5">
                <span className="text-black text-base font-normal leading-5">Select inquiry type</span>
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-[#333333] text-base font-semibold">Message</label>
              <textarea className="w-full h-32 border-2 border-[#F5F5F5] rounded-lg px-4 py-3" />
            </div>

            <div className="md:col-span-2 flex flex-col items-center gap-4 mt-4">
              <button className="bg-[#E31E24] text-white text-base font-semibold py-3 px-12 rounded-lg hover:bg-[#c21a1f] transition-colors">
                Send Request
              </button>
              <p className="text-[#666666] text-sm">
                Or email directly: <span className="text-[#E31E24]">media@noxxchicken.com</span>
              </p>
            </div>
          </form>
        </div>

        <p className="text-center text-[#666666] text-sm mt-6">
          We typically respond to media inquiries within 24 hours during business days.
        </p>
      </div>
    </section>
  );
}