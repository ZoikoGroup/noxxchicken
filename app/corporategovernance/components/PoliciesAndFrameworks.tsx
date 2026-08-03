import React from "react";

export default function PoliciesAndFrameworks() {
  const policies = [
    {
      title: (
        <>
          Anti-Bribery &amp; Anti-<br />
          Corruption
        </>
      ),
      position: "left-[272px] top-[83px]",
    },
    {
      title: "Anti-Tax Evasion",
      position: "left-[552px] top-[83px]",
    },
    {
      title: (
        <>
          Supply Chain<br />
          Transparency
        </>
      ),
      position: "left-[832px] top-[83px]",
    },
    {
      title: "Sustainability",
      position: "left-[412px] top-[220px]",
    },
    {
      title: "Franchise Governance",
      position: "left-[692px] top-[220px]",
    },
  ];

  return (
    <div className="w-[1360px] h-80 relative mx-auto my-12">
      {/* Section Title */}
      <div className="w-[473.30px] h-10 left-[443px] top-[6px] absolute text-center flex items-center justify-center text-[#E31E24] text-3xl font-semibold                    leading-[51.20px]">
        Policies &amp; Related Frameworks
      </div>

      {/* Policy Cards */}
      {policies.map((item, index) => (
        <div
          key={index}
          className={`w-64 h-28 ${item.position} absolute bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 flex items-center shadow-sm`}
        >
          <div className="text-[#333333] text-base font-medium                    leading-6 pl-8">
            {item.title}
          </div>
        </div>
      ))}
    </div>
  );
}