// components/GuestEngagementSection.tsx
import React from "react";

const roundUpPoints = [
  "Digital Orders: Round up to nearest dollar",
  "Full Transparency: Annual disclosure of funds raised and distributed",
  "Local Impact: Funds support projects in your area",
];

const stories = [
  {
    title: "Jefferson Elementary School",
    description: "Nutrition education program reached 200 students",
  },
  {
    title: "Community Leaders Network",
    description: "Micro-grant supported youth entrepreneurship workshop",
  },
  {
    title: "Caribbean Cultural Center",
    description: "Food sponsorship for annual heritage festival",
  },
];

export default function GuestEngagementSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-12 pb-16">
        <h2 className="text-[32px] font-semibold leading-[41.6px] text-[#333333] text-center">
          Guest Engagement
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 items-start">
          {/* Suggest a Community Project */}
          <div className="flex flex-col rounded-2xl border border-[#FFF8F0] bg-[#FFF8F0] p-7">
            <span className="text-5xl leading-[76.8px]" aria-hidden="true">
              💡
            </span>
            <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
              Suggest a Community Project
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-[#666666]">
              Know of a local organization or cause that could use our support?
              We want to hear from you.
            </p>
            <form className="mt-6 rounded-xl border border-[#F0F0F0] bg-white p-5 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="project-name"
                  className="block text-sm font-semibold leading-[22.4px] text-[#333333] mb-1.5"
                >
                  Project/Organization Name
                </label>
                <input
                  id="project-name"
                  type="text"
                  placeholder="Project or organization name"
                  className="w-full h-[45px] rounded-lg border-2 border-[#F5F5F5] bg-white px-4 text-sm leading-[16.9px] text-[#333333] placeholder:text-[#757575] outline-none focus:border-[#E31E24]"
                />
              </div>
              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-semibold leading-[22.4px] text-[#333333] mb-1.5"
                >
                  Location
                </label>
                <input
                  id="location"
                  type="text"
                  placeholder="City, State/Country"
                  className="w-full h-[45px] rounded-lg border-2 border-[#F5F5F5] bg-white px-4 text-sm leading-[16.9px] text-[#333333] placeholder:text-[#757575] outline-none focus:border-[#E31E24]"
                />
              </div>
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold leading-[22.4px] text-[#333333] mb-1.5"
                >
                  Brief Description
                </label>
                <textarea
                  id="description"
                  rows={3}
                  placeholder="Tell us about this project and why it matters"
                  className="w-full rounded-lg border-2 border-[#F5F5F5] bg-white px-4 py-3 text-sm leading-[16.9px] text-[#333333] placeholder:text-[#757575] outline-none focus:border-[#E31E24] resize-none"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold leading-[22.4px] text-[#333333] mb-1.5"
                >
                  Your Contact Information
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  className="w-full h-[45px] rounded-lg border-2 border-[#F5F5F5] bg-white px-4 text-sm leading-[16.9px] text-[#333333] placeholder:text-[#757575] outline-none focus:border-[#E31E24]"
                />
              </div>
              <button
                type="submit"
                className="w-full h-[43px] rounded-lg bg-[#E31E24] text-[15px] font-semibold leading-[18px] text-white hover:bg-[#c2181d] transition-colors"
              >
                Submit Suggestion
              </button>
            </form>
          </div>

          {/* Round-up Donations */}
          <div className="flex flex-col rounded-2xl border border-[#FFF8F0] bg-[#FFF8F0] p-7">
            <span className="text-5xl leading-[76.8px]" aria-hidden="true">
              💰
            </span>
            <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
              Round-up Donations
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-[#666666]">
              Round up your digital orders to support local charities and
              community projects.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {roundUpPoints.map((point) => (
                <li
                  key={point}
                  className="text-sm font-bold leading-[22.4px] text-[#E31E24]"
                >
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 inline-flex self-start items-center rounded-full bg-[#17A2B8] px-4 h-[31px]">
              <span className="text-xs font-semibold leading-[19.2px] text-white">
                Phase 2 - Coming Soon
              </span>
            </div>
          </div>

          {/* Guest Spotlight Stories */}
          <div className="flex flex-col rounded-2xl border border-[#FFF8F0] bg-[#FFF8F0] p-7">
            <span className="text-5xl leading-[76.8px]" aria-hidden="true">
              📖
            </span>
            <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
              Guest Spotlight Stories
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-[#666666]">
              Celebrating local leaders, schools, and organizations benefiting
              from Noxx programs.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {stories.map((story) => (
                <div
                  key={story.title}
                  className="rounded-lg border border-[#F0F0F0] bg-white p-4"
                >
                  <h4 className="text-base font-semibold leading-[22.4px] text-[#E31E24]">
                    {story.title}
                  </h4>
                  <p className="mt-1 text-sm leading-[22.4px] text-[#666666]">
                    {story.description}
                  </p>
                </div>
              ))}
            </div>
            <a
              href="#"
              className="mt-7 inline-flex h-[47px] self-start items-center justify-center rounded-lg border-2 border-[#E31E24] px-6 text-[15px] font-semibold leading-[18px] text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors"
            >
              Read More Stories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
