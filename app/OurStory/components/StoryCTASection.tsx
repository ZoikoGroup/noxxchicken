interface StoryCard {
  title: string;
  description: React.ReactNode;
  buttonText: string;
  buttonStyle: string;
}

const storyCards: StoryCard[] = [
  {
    title: 'Taste the Story',
    description: (
      <>
        Explore our menu and discover flavors inspired
        <br className="hidden sm:block" />
        by our journey.
      </>
    ),
    buttonText: 'Explore Menu',
    buttonStyle: 'bg-[#E31E24] text-white hover:bg-[#c9181d]',
  },
  {
    title: 'Join Our Story',
    description: (
      <>
        Become part of our growing family through
        <br className="hidden sm:block" />
        careers and partnerships.
      </>
    ),
    buttonText: 'View Opportunities',
    buttonStyle: 'bg-[#FF8C00] text-white hover:bg-[#e07b00]',
  },
  {
    title: 'See Our Impact',
    description: (
      <>
        Learn about our sustainability and community
        <br className="hidden sm:block" />
        programs.
      </>
    ),
    buttonText: 'Learn More',
    buttonStyle:
      'border-2 border-[#E31E24] text-[#E31E24] hover:bg-[#E31E24] hover:text-white',
  },
];

export default function StoryCTASection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#C41E3A] py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {storyCards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-center justify-between rounded-xl bg-white p-8 text-center shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)]"
            >
              <div>
                <h3 className="text-center text-2xl font-bold leading-8 text-[#E31E24]">
                  {card.title}
                </h3>
                <p className="mt-3 text-center text-base font-normal leading-6 text-[#333333]">
                  {card.description}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  className={`inline-flex h-11 items-center justify-center rounded-md px-6 text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${card.buttonStyle}`}
                >
                  {card.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}