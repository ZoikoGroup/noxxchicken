import React from "react";

export default function NoxxInYourPocket() {
  return (
    <div className="w-[1440px] h-96 relative bg-gradient-to-r from-[#E31E24] to-[#F6670C] mx-auto overflow-hidden">
      <div className="w-[1440px] h-96 left-0 top-[43px] absolute">
        {/* Heading */}
        <div className="w-[484.17px] h-20 left-[602px] top-0 absolute flex items-center text-white text-4xl font-bold font-['Inter'] leading-[76.80px]">
          Noxx in Your Pocket.
        </div>

        {/* Subtitle */}
        <div className="w-96 left-[602px] top-[68px] absolute opacity-90 text-white text-lg font-normal font-['Inter'] leading-8">
          Order faster, earn rewards, and unlock exclusive offers with the Noxx App.
        </div>

        {/* App Store Button */}
        <div className="w-44 h-16 left-[755px] top-[171px] absolute bg-[#FFFFFF] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#FFFFFF] backdrop-blur-[5px] flex items-center px-4 cursor-pointer">
          <div className="flex flex-col justify-center">
            <span className="opacity-80 text-[#F6670C] text-xs font-normal font-['Inter'] leading-4">
              Download on the
            </span>
            <span className="text-[#F6670C] text-base font-semibold font-['Inter'] leading-5">
              App Store
            </span>
          </div>
        </div>

        {/* Google Play Button */}
        <div className="w-40 h-16 left-[947.67px] top-[171px] absolute bg-[#FFFFFF] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#FFFFFF] backdrop-blur-[5px] flex items-center px-4 cursor-pointer">
          <div className="flex flex-col justify-center">
            <span className="opacity-80 text-[#F6670C] text-xs font-normal font-['Inter'] leading-4">
              Get it on
            </span>
            <span className="text-[#F6670C] text-base font-semibold font-['Inter'] leading-5">
              Google Play
            </span>
          </div>
        </div>

        {/* QR Code Box */}
        <div className="w-32 h-40 left-[600px] top-[147px] absolute rounded-lg overflow-hidden flex flex-col items-center">
          <div className="w-32 h-28 left-0 top-0 absolute bg-[#FFFFFF] rounded-lg flex items-center justify-center">
            <span className="text-[#666666] text-base font-semibold font-['Inter'] leading-4">
              QR CODE
            </span>
          </div>
        </div>

        {/* Scan Text */}
        <div className="left-[626px] top-[268px] absolute opacity-90 text-white text-xs font-semibold font-['Inter'] leading-4 text-center">
          Scan QR Code <br />to Download
        </div>

        {/* Mockup Phone 1 */}
        <div className="w-48 h-80 left-[152px] top-[15px] absolute bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-center text-[#E31E24] text-sm font-bold font-['Inter'] leading-6 mb-3">
              Noxx Chicken
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-20 bg-[#F8F9FA] rounded-lg flex flex-col items-center justify-center text-center p-1">
                <span className="text-[#333333] text-xs font-medium font-['Inter'] leading-4">
                  🍗 <br />Spicy<br />Wings
                </span>
              </div>
              <div className="h-20 bg-[#F8F9FA] rounded-lg flex flex-col items-center justify-center text-center p-1">
                <span className="text-[#333333] text-xs font-medium font-['Inter'] leading-4">
                  🍔<br />Chicken<br />Burger
                </span>
              </div>
              <div className="h-20 bg-[#F8F9FA] rounded-lg flex flex-col items-center justify-center text-center p-1">
                <span className="text-[#333333] text-xs font-medium font-['Inter'] leading-4">
                  🍟<br />Seasoned<br />Fries
                </span>
              </div>
              <div className="h-20 bg-[#F8F9FA] rounded-lg flex flex-col items-center justify-center text-center p-1">
                <span className="text-[#333333] text-xs font-medium font-['Inter'] leading-4">
                  🥤<br />Tropical<br />Drink
                </span>
              </div>
            </div>
          </div>
          <div className="w-full h-14 bg-gradient-to-r from-[#E31E24] to-[#F6670C] rounded-[20px] flex items-center justify-center text-center">
            <div>
              <span className="text-white text-xs font-bold font-['Inter'] leading-5">1,250 pts<br /></span>
              <span className="text-white text-xs font-normal font-['Inter'] leading-5">NoxxRewards™</span>
            </div>
          </div>
        </div>

        {/* Mockup Phone 2 */}
        <div className="w-48 h-80 left-[356px] top-[15px] absolute bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-center text-[#E31E24] text-sm font-bold font-['Inter'] leading-6 mb-2">
              Order Now
            </div>
            <div className="bg-[#FFFFFF] rounded-lg border border-slate-100 p-2 mb-2 text-center">
              <span className="text-[#333333] text-xs font-normal font-['Inter'] leading-5">
                2x Jerk Chicken
              </span>
            </div>
            <div className="bg-[#FFFFFF] rounded-lg border border-slate-100 p-2 mb-2 text-center">
              <span className="text-[#333333] text-xs font-normal font-['Inter'] leading-5">
                1x Rice &amp; Peas
              </span>
            </div>
            <div className="w-full h-12 bg-[#FFE4E1] rounded-lg flex items-center justify-center">
              <span className="text-[#E31E24] text-sm font-bold font-['Inter'] leading-6">
                $24.99
              </span>
            </div>
          </div>
          <div className="w-full h-12 bg-[#E31E24] rounded-lg flex items-center justify-center cursor-pointer">
            <span className="text-white text-sm font-semibold font-['Inter'] leading-6">
              Place Order
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}