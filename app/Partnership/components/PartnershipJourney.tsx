export default function PartnershipJourney() {
  const steps = [
    {
      id: 1,
      title: "Submit Proposal",
      description: "Share your partnership concept and business details.",
    },
    {
      id: 2,
      title: (
        <>
          Preliminary Fit &<br className="hidden sm:block" /> Call
        </>
      ),
      description: "Initial assessment and alignment discussion.",
    },
    {
      id: 3,
      title: (
        <>
          Due Diligence &<br className="hidden sm:block" /> Compliance
        </>
      ),
      description:
        "Anti-bribery, anti-corruption, and supplier standards verification.",
    },
    {
      id: 4,
      title: (
        <>
          Agreement &<br className="hidden sm:block" /> Terms
        </>
      ),
      description: "Finalize partnership structure and legal framework.",
    },
    {
      id: 5,
      title: (
        <>
          Launch &<br className="hidden sm:block" /> Co-Promotion
        </>
      ),
      description: "Activate partnership with joint marketing efforts.",
    },
  ];

  return (
    <section className="w-full py-16 px-4 bg-gray-50 flex flex-col items-center justify-center">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl sm:text-4xl font-semibold text-center mb-12">
          Partnership Journey
        </h2>

        {/* Steps Container */}
        <div className="flex flex-col gap-6 lg:gap-8 w-full items-center">
          {/* Top Row: Steps 1, 2, 3 */}
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8 w-full">
            {steps.slice(0, 3).map((step) => (
              <JourneyCard key={step.id} step={step} />
            ))}
          </div>

          {/* Bottom Row: Steps 4, 5 (Centered) */}
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8 w-full">
            {steps.slice(3, 5).map((step) => (
              <JourneyCard key={step.id} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

{/* Individual Card Component */}
function JourneyCard({
  step,
}: {
  step: {
    id: number;
    title: React.ReactNode;
    description: string;
  };
}) {
  return (
    <div className="w-full sm:w-[320px] min-h-[240px] bg-white rounded-xl p-7 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] flex gap-4 items-start transition-transform hover:-translate-y-1 duration-200">
      {/* Number Badge */}
      <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-[#E31E24] to-amber-500 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-sm">
        {step.id}
      </div>

      {/* Content */}
      <div className="flex flex-col pt-1">
        <h3 className="text-[#E31E24] text-xl sm:text-2xl font-semibold leading-snug mb-2">
          {step.title}
        </h3>
        <p className="text-[#333333] text-base font-normal leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  );
}