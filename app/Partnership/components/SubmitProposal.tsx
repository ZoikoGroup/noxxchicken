'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function SubmitProposal() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    region: '',
    partnershipType: '',
    summary: '',
    file: null as File | null,
  });

  const [fileName, setFileName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFormData((prev) => ({ ...prev, file: selectedFile }));
      setFileName(selectedFile.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Add submit logic / API call here
  };

  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] via-[#EA4025] to-[#F58220] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* Section Header */}
        <h2 className="text-white text-3xl sm:text-[32px] font-semibold text-center leading-tight mb-2">
          Submit Your Partnership Proposal
        </h2>
        <p className="text-white text-base font-normal text-center leading-6 mb-10 max-w-[720px]">
          Ready to build flavor together? Share your partnership concept with our Business Development team.
        </p>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="w-full max-w-[600px] flex flex-col gap-6">
          {/* Row 1: Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-white text-base font-medium leading-6">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-11 px-4 bg-white rounded-md text-zinc-800 text-base font-normal focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>

            {/* Company */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="company" className="text-white text-base font-medium leading-6">
                Company
              </label>
              <input
                type="text"
                id="company"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full h-11 px-4 bg-white rounded-md text-zinc-800 text-base font-normal focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
          </div>

          {/* Row 2: Region & Partnership Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Region */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="region" className="text-white text-base font-medium leading-6">
                Region
              </label>
              <div className="relative">
                <select
                  id="region"
                  required
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full h-11 px-4 bg-white rounded-md text-zinc-800 text-base font-normal leading-5 focus:outline-none focus:ring-2 focus:ring-white/50 appearance-none cursor-pointer"
                >
                  <option value="" disabled hidden>
                    Select Region
                  </option>
                  <option value="usa">USA</option>
                  <option value="uk">UK</option>
                  <option value="caribbean">Caribbean</option>
                  <option value="global">Global / Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-800">
                  ▼
                </div>
              </div>
            </div>

            {/* Partnership Type */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="partnershipType" className="text-white text-base font-medium leading-6">
                Partnership Type
              </label>
              <div className="relative">
                <select
                  id="partnershipType"
                  required
                  value={formData.partnershipType}
                  onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                  className="w-full h-11 px-4 bg-white rounded-md text-zinc-800 text-base font-normal leading-5 focus:outline-none focus:ring-2 focus:ring-white/50 appearance-none cursor-pointer"
                >
                  <option value="" disabled hidden>
                    Select Type
                  </option>
                  <option value="delivery">Delivery Partner</option>
                  <option value="supplier">Supplier / Packaging</option>
                  <option value="catering">Corporate Catering</option>
                  <option value="franchise">Franchise Opportunities</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-800">
                  ▼
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Partnership Proposal Summary */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="summary" className="text-white text-base font-medium leading-6">
              Partnership Proposal Summary
            </label>
            <textarea
              id="summary"
              rows={3}
              required
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              placeholder="Describe your partnership concept and how it aligns with Noxx Chicken's growth objectives..."
              className="w-full p-3 bg-white rounded-md text-zinc-800 text-base font-normal placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
            />
          </div>

          {/* Row 4: Upload Proposal Document */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="file-upload" className="text-white text-base font-medium leading-6">
              Upload Proposal Document (Optional)
            </label>
            <label
              htmlFor="file-upload"
              className="w-full h-12 bg-white rounded-md px-6 flex items-center cursor-pointer hover:bg-neutral-50 transition-colors"
            >
              <span className="text-neutral-500 text-base font-medium leading-6 truncate">
                {fileName || 'Choose File (PDF, Word, PowerPoint)'}
              </span>
              <input
                type="file"
                id="file-upload"
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Row 5: Submit Button */}
          <button
            type="submit"
            className="w-full h-12 bg-[#E31E24] hover:bg-[#c9181d] text-white rounded-md font-semibold text-base flex items-center justify-center gap-2 transition-colors duration-200 shadow-md active:scale-[0.99] mt-2"
          >
            <Image
              src="/rocket.png"
              alt="Rocket icon"
              width={20}
              height={20}
              className="w-5 h-5 object-contain"
            />
            <span>Submit Proposal</span>
          </button>
        </form>

        {/* Follow-Up Notification Card */}
        <div className="w-full max-w-[1000px] mt-12 bg-white/10 backdrop-blur-sm rounded-lg py-5 px-6 text-center">
          <p className="text-white text-base leading-6">
            <span className="font-bold">Follow-Up:</span>{' '}
            <span className="font-normal">
              Automated confirmation email + BD team contact within 7 business days.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}