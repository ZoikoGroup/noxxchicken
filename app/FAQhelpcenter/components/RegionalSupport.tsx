import React from 'react';

export default function RegionalSupport() {
  const regions = [
    {
      title: "USA Support",
      delivery: "UberEats, DoorDash, Grubhub",
      hours: "9 AM - 11 PM EST",
      contactLabel: "Phone:",
      contactValue: "1-800-NOXX-USA",
    },
    {
      title: "UK/EU Support",
      delivery: "Just Eat, Deliveroo",
      hours: "9 AM - 11 PM GMT",
      contactLabel: "Phone:",
      contactValue: "+44-20-NOXX-UK",
    },
    {
      title: "Caribbean Support",
      delivery: "Local pickup, WhatsApp orders",
      hours: "10 AM - 9 PM AST",
      contactLabel: "WhatsApp:",
      contactValue: "+1-876-NOXX-JA",
    },
  ];

  return (
    <section className="w-full bg-[#FFFFFF] py-16 px-4 flex justify-center items-center">
      <div className="w-full max-w-[1200px] flex flex-col items-center gap-10">
        
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold                   leading-[51.20px] text-center">
          Regional Support
        </h2>

        {/* Regional Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {regions.map((region, index) => (
            <div
              key={index}
              className="bg-[#FFFFFF] rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] border-l-4 border-[#FF8C00] p-8 flex flex-col items-center text-center gap-3"
            >
              {/* Region Title */}
              <h3 className="text-[#333333] text-2xl font-semibold                   leading-9 mb-2">
                {region.title}
              </h3>

              {/* Delivery Info */}
              <p className="text-sm                   leading-6">
                <span className="text-[#E31E24] font-bold">Delivery: </span>
                <span className="text-[#333333] font-normal">{region.delivery}</span>
              </p>

              {/* Hours Info */}
              <p className="text-sm                   leading-6">
                <span className="text-[#E31E24] font-bold">Hours: </span>
                <span className="text-[#333333] font-normal">{region.hours}</span>
              </p>

              {/* Contact Info */}
              <p className="text-sm                   leading-6">
                <span className="text-[#E31E24] font-bold">{region.contactLabel} </span>
                <span className="text-[#333333] font-normal">{region.contactValue}</span>
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}