"use client";

import React, { useState, useRef } from "react";

export default function SubmitCorporateInquiry() {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    region: "",
    inquiryType: "",
    message: "",
    consentGdpr: false,
    receiveUpdates: false,
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="w-full bg-[#FFF8F0] py-12 md:py-20 px-4 md:px-8                              ">
      <div className="max-w-[800px] mx-auto bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-6 md:p-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-[#333333] text-3xl md:text-4xl font-semibold leading-10">
            Submit Corporate Inquiry
          </h2>
          <p className="text-[#666666] text-base font-normal leading-6 mt-2">
            Complete the form below and our corporate team will respond within 5 business days
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Row 1: Full Name & Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="fullName" className="text-[#333333] text-base font-semibold leading-6">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full h-12 px-4 bg-white rounded-md border-2 border-[#E0E0E0] text-[#333333] text-base focus:outline-none focus:border-[#E31E24] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="company" className="text-[#333333] text-base font-semibold leading-6">
                Company/Organization *
              </label>
              <input
                type="text"
                id="company"
                name="company"
                required
                value={formData.company}
                onChange={handleInputChange}
                className="w-full h-12 px-4 bg-white rounded-md border-2 border-[#E0E0E0] text-[#333333] text-base focus:outline-none focus:border-[#E31E24] transition-colors"
              />
            </div>
          </div>

          {/* Row 2: Email & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[#333333] text-base font-semibold leading-6">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full h-12 px-4 bg-white rounded-md border-2 border-[#E0E0E0] text-[#333333] text-base focus:outline-none focus:border-[#E31E24] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-[#333333] text-base font-semibold leading-6">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full h-12 px-4 bg-white rounded-md border-2 border-[#E0E0E0] text-[#333333] text-base focus:outline-none focus:border-[#E31E24] transition-colors"
              />
            </div>
          </div>

          {/* Row 3: Region & Inquiry Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="region" className="text-[#333333] text-base font-semibold leading-6">
                Region *
              </label>
              <select
                id="region"
                name="region"
                required
                value={formData.region}
                onChange={handleInputChange}
                className="w-full h-12 px-4 bg-[#F8F8F8] rounded-md border-2 border-[#E0E0E0] text-[#000000] text-base leading-5 appearance-none focus:outline-none focus:border-[#E31E24] transition-colors cursor-pointer"
              >
                <option value="" disabled>Select Region</option>
                <option value="North America">North America</option>
                <option value="United Kingdom & Europe">United Kingdom & Europe</option>
                <option value="Asia Pacific">Asia Pacific</option>
                <option value="Caribbean">Caribbean</option>
                <option value="Latin America">Latin America</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="inquiryType" className="text-[#333333] text-base font-semibold leading-6">
                Inquiry Type *
              </label>
              <select
                id="inquiryType"
                name="inquiryType"
                required
                value={formData.inquiryType}
                onChange={handleInputChange}
                className="w-full h-12 px-4 bg-[#F8F8F8] rounded-md border-2 border-[#E0E0E0] text-[#000000] text-base leading-5 appearance-none focus:outline-none focus:border-[#E31E24] transition-colors cursor-pointer"
              >
                <option value="" disabled>Select Type</option>
                <option value="Investor Relations">Investor Relations</option>
                <option value="Media/Press">Media/Press</option>
                <option value="Franchise Development">Franchise Development</option>
                <option value="Partnerships & Suppliers">Partnerships & Suppliers</option>
                <option value="Regulatory & Compliance">Regulatory & Compliance</option>
              </select>
            </div>
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[#333333] text-base font-semibold leading-6">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Please provide details about your inquiry..."
              value={formData.message}
              onChange={handleInputChange}
              className="w-full p-4 bg-white rounded-md border-2 border-[#E0E0E0] text-[#333333] text-base placeholder-[#757575] focus:outline-none focus:border-[#E31E24] transition-colors resize-y"
            />
          </div>

          {/* Attach Files */}
          <div className="flex flex-col gap-2">
            <label className="text-[#333333] text-base font-semibold leading-6">
              Attach Files (Optional)
            </label>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.ppt,.pptx"
              className="hidden"
            />

            <div className="w-full h-14 bg-[#F8F8F8] rounded-md border border-dashed border-[#CCCCCC] px-4 flex items-center gap-3">
              <button
                type="button"
                onClick={triggerFileInput}
                className="px-3 py-1.5 bg-[#FFFFFF] border border-[#CCCCCC] text-[#000000] text-sm font-normal rounded hover:bg-neutral-100 transition-colors shrink-0 font-['Arial']"
              >
                Choose Files
              </button>
              <span className="text-[#333333] text-sm font-normal truncate font-['Arial']">
                {selectedFile ? selectedFile.name : "No file chosen"}
              </span>
            </div>
            
            <p className="text-[#666666] text-xs font-normal leading-5">
              Accepted formats: PDF, DOC, DOCX, PPT, PPTX (Max 10MB)
            </p>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col gap-3 pt-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="consentGdpr"
                required
                checked={formData.consentGdpr}
                onChange={handleInputChange}
                className="size-5 rounded border-2 border-[#E0E0E0] text-[#E31E24] focus:ring-[#E31E24] shrink-0"
              />
              <span className="text-[#333333] text-sm font-normal leading-6">
                I consent to the processing of my personal data in accordance with GDPR/CCPA regulations *
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="receiveUpdates"
                checked={formData.receiveUpdates}
                onChange={handleInputChange}
                className="size-5 rounded border-2 border-[#E0E0E0] text-[#E31E24] focus:ring-[#E31E24] shrink-0"
              />
              <span className="text-[#333333] text-sm font-normal leading-6">
                I would like to receive updates about Zoiko Foods Corp. and Noxx Chicken
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full h-12 bg-[#E31E24] text-white text-base font-semibold rounded-md hover:bg-[#c0171d] transition-colors duration-150"
          >
            Submit Inquiry
          </button>

          {/* Auto-confirmation Banner (Always visible per Figma canvas design) */}
          <div className="w-full bg-[#E8F5E8] rounded-lg border-l-4 border-[#28A745] pt-[22px] pb-[23px] pl-[24px] pr-[44px]">
            <p className="text-[#28A745] text-sm font-semibold                               leading-6">
              Auto-confirmation: &quot;Thank you. A member of our Corporate Team will respond within 5 business<br className="hidden sm:inline" /> days.&quot;
            </p>
          </div>

        </form>

      </div>
    </section>
  );
}