"use client";

import React, { useState } from "react";
import Image from "next/image";

interface AccordionItem {
  id: string;
  title: string;
  content: string;
  hasPrivacyLink?: boolean;
  isEmailContact?: boolean;
}

export default function TermsAndConditions() {
  // Track open states for accordions (pre-open the first one)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    eligibility: true,
  });

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const summaryItems = [
    "You must be 18+ (or local age of majority) to order online",
    "Orders are binding only once confirmed and paid",
    "Rewards points have no cash value and may change at any time",
    "Delivery is fulfilled by third-party partners — delays are outside our control",
    "Refunds are processed in line with delivery platform or store policy",
    "Our liability is limited to the value of your order",
    "Local consumer protection rights always apply",
  ];

  const termsData: AccordionItem[] = [
    {
      id: "eligibility",
      title: "Eligibility & Account Use",
      content: "Guests must be 18+ or local majority age. Account holder is responsible for all activity and keeping login credentials secure."
    },
    {
      id: "orders",
      title: "Orders & Payments",
      content: "Orders are valid only once confirmed and payment is authorized. Prices include applicable taxes and fees at checkout. Noxx reserves the right to refuse or cancel fraudulent or abusive orders."
    },
    {
      id: "refunds",
      title: "Refunds & Cancellations",
      content: "In-store refunds follow local laws. Online and delivery refunds are handled via third-party platforms (UberEats, DoorDash, Just Eat). Guests must follow platform-specific refund procedures."
    },
    {
      id: "rewards",
      title: "Rewards Program",
      content: "Points are earned on eligible purchases and have no cash value. Noxx may amend or terminate rewards at any time with notice. Fraudulent use may result in account termination."
    },
    {
      id: "delivery",
      title: "Delivery & Third-Party Services",
      content: "Delivery is fulfilled by approved partners. Noxx is not liable for delays, damages, or service failures caused by third parties. Guests must review delivery partner terms separately."
    },
    {
      id: "ip",
      title: "Intellectual Property",
      content: "All content, trademarks, menus, and materials are property of Zoiko Foods Corp. Guests may not copy, modify, or distribute for commercial purposes."
    },
    {
      id: "liability",
      title: "Limitation of Liability",
      content: "Noxx is not liable for indirect, incidental, or consequential damages. Maximum liability equals the value of the order. No liability for force majeure events (events beyond control, e.g., pandemics, strikes, natural disasters)."
    },
    {
      id: "law",
      title: "Governing Law & Jurisdiction",
      content: "These Terms are governed by California law (primary jurisdiction). Guests in UK/EU and Caribbean retain mandatory local consumer rights. Disputes are resolved under local courts where consumer protection applies."
    },
    {
      id: "privacy",
      title: "Privacy & Data",
      content: "Data use is governed separately by the Privacy Policy.",
      hasPrivacyLink: true
    },
    {
      id: "updates",
      title: "Updates to Terms",
      content: "Noxx may update Terms periodically. Guests are notified of significant changes by app or email. Continued use equals acceptance of updated Terms."
    },
    {
      id: "contact",
      title: "Contact for Legal Inquiries",
      content: "",
      isEmailContact: true
    }
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 py-10                        flex flex-col gap-10">
      
      {/* 1. Guest-Friendly Summary Section */}
      <section className="w-full bg-[#FFFAE8] rounded-xl shadow-[0px_4px_12px_0px_rgba(255,140,0,0.08)] border-l-[6px] border-[#FF8C00] p-8 md:p-12 flex flex-col gap-6">
        <h2 className="text-[#E31E24] text-3xl font-semibold leading-10">
          Guest-Friendly Summary
        </h2>
        
        <ul className="flex flex-col gap-4">
          {summaryItems.map((text, idx) => (
            <li key={idx} className="flex items-start gap-4 text-base font-bold leading-6 text-[#333333]">
              {/* Customized Image Bullet Icon */}
              <div className="shrink-0 pt-0.5">
                <Image 
                  src="/clipboard.png" 
                  alt="Summary Point" 
                  width={24} 
                  height={24} 
                  className="object-contain"
                />
              </div>
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <p className="text-[#333333] text-base font-normal leading-6 mt-2">
          See below for full terms.
        </p>
      </section>

      {/* 2. Full Terms Accordion Setup */}
      <section className="w-full flex flex-col gap-6">
        <h2 className="text-[#E31E24] text-3xl font-semibold leading-10">
          Full Terms
        </h2>

        <div className="flex flex-col gap-4">
          {termsData.map((item) => {
            const isOpen = !!openSections[item.id];
            return (
              <div 
                key={item.id} 
                className="w-full bg-[#F8F8F8] rounded-lg border border-[#E0E0E0] overflow-hidden transition-all duration-200"
              >
                {/* Accordion Header Trigger */}
                <button
                  onClick={() => toggleSection(item.id)}
                  className="w-full flex justify-between items-center p-6 bg-[#FFFAE8] hover:bg-[#fff9e0] transition-colors text-left focus:outline-none"
                >
                  <span className="text-[#333333] text-2xl font-bold leading-8">
                    {item.title}
                  </span>
                  <span 
                    className={`text-[#FF8C00] text-base font-bold transition-transform duration-250 select-none ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {/* Accordion Content Area */}
                <div 
                  className={`transition-all duration-200 ease-in-out ${
                    isOpen ? "max-h-96 border-t border-[#EFEFEF]" : "max-h-0 pointer-events-none"
                  } overflow-hidden bg-white`}
                >
                  <div className="p-6 md:px-8 text-[#333333] text-base font-normal leading-6">
                    {item.isEmailContact ? (
                      <div className="flex items-center gap-1">
                        <span className="text-[#E31E24] font-bold">Email:</span>
                        <a 
                          href="mailto:legal@zoikofoods.com" 
                          className="text-[#E31E24] font-semibold hover:underline"
                        >
                          legal@zoikofoods.com
                        </a>
                      </div>
                    ) : (
                      <p>{item.content}</p>
                    )}

                    {item.hasPrivacyLink && (
                      <div className="mt-4 inline-block border-b-2 border-[#FF8C00] pb-0.5">
                        <a 
                          href="/privacy-policy" 
                          className="text-[#FF8C00] text-sm font-semibold uppercase tracking-wide hover:opacity-80"
                        >
                          See Privacy Policy
                        </a>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Footer Consumer Rights Banner */}
      <footer className="w-full bg-gradient-to-r from-[#E8F4E8] to-[#F0F8F0] rounded-lg border-l-[6px] border-t border-[#28A745] p-6 md:px-10 md:py-8 flex flex-col gap-2">
        <h3 className="text-[#28A745] text-xl font-bold leading-7">
          Consumer Rights
        </h3>
        <p className="text-[#2D5A2D] text-sm font-bold leading-6">
          These Terms do not affect your statutory consumer rights. Region-specific terms are available for USA, UK/EU, and Caribbean markets.
        </p>
      </footer>

    </div>
  );
}