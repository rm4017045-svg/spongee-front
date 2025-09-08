import Image from "next/image";
import React from "react";

export default function WhySpongee() {
  return (
    <section className="relative py-16 overflow-hidden bg-gradient-to-r from-[#fff] to-[#efeafa]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              <span className="text-main">Why Choose</span>
              <br />
              <span className="text-main">Spongee</span>
            </h2>

            {/* Feature List - Responsive Grid for mobile/tablet */}
            <div className="space-y-4 lg:space-y-4 grid grid-cols-1 sm:grid-cols-2 lg:block gap-4 lg:gap-0">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#a359e4] via-[#6b2adc] to-[#6b2adc] rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src={"/why-car-clean.svg"}
                    width={30}
                    height={30}
                    alt="car icon"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Trusted local
                  </h3>
                  <p className="text-lg font-semibold text-gray-900">
                    Car Washes
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#a359e4] via-[#6b2adc] to-[#6b2adc] rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src={"/why-tag.svg"}
                    width={25}
                    height={25}
                    alt="car icon"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    50% Off-Peak
                  </h3>
                  <p className="text-lg font-semibold text-gray-900">Prices</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#a359e4] via-[#6b2adc] to-[#6b2adc] rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src={"/why-lock.svg"}
                    width={25}
                    height={25}
                    alt="car icon"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Instant Booking
                  </h3>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#a359e4] via-[#6b2adc] to-[#6b2adc] rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src={"/why-earth.svg"}
                    width={35}
                    height={35}
                    alt="car icon"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Citywide Coverage
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Responsive Grid Layout */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-full p-4">
              {/* Desktop: 2x2 Grid with absolute logo, Mobile/Tablet: Auto columns without logo */}
              <div className="lg:relative lg:h-[400px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 lg:grid-rows-2 gap-4 lg:gap-x-[70px] lg:gap-y-4 lg:h-full">
                  {/* Customer */}
                  <div className="p-3 text-center flex flex-col justify-center bg-white rounded-xl shadow-card">
                    <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                      <Image
                        width={48}
                        height={48}
                        src="/why-car.svg"
                        alt="hand shake"
                      />
                    </div>
                    <h4 className="font-bold text-gray-800 text-xl mb-1">
                      Customer
                    </h4>
                    <p className="text-sm text-gray-900 leading-tight">
                      Drivers we serve, always at the center
                    </p>
                  </div>

                  {/* Partners */}
                  <div className="p-3 text-center flex flex-col justify-center bg-white rounded-xl shadow-card">
                    <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                      <Image
                        width={48}
                        height={48}
                        src="/why-hand.svg"
                        alt="hand shake"
                      />
                    </div>
                    <h4 className="font-bold text-gray-800 text-xl mb-1">
                      Partners
                    </h4>
                    <p className="text-sm text-gray-900 leading-tight">
                      Local car washes unlocked and empowered
                    </p>
                  </div>

                  {/* Connectors */}
                  <div className="p-3 text-center flex flex-col justify-center bg-white rounded-xl shadow-card">
                    <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center">
                      <svg
                        className="w-10 h-10 text-[#944fe9]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        />
                      </svg>
                    </div>
                    <h4 className="font-bold text-gray-800 text-xl mb-1">
                      Connectors
                    </h4>
                    <p className="text-sm text-gray-900 leading-tight">
                      Technology that offers effortless booking and access
                    </p>
                  </div>

                  {/* Platform */}
                  <div className="p-3 text-center flex flex-col justify-center bg-white rounded-xl shadow-card">
                    <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center">
                      <Image
                        width={40}
                        height={40}
                        src="/why-lap.svg"
                        alt="hand shake"
                      />
                    </div>
                    <h4 className="font-bold text-gray-800 text-xl mb-1">
                      Platform
                    </h4>
                    <p className="text-sm text-gray-900 leading-tight">
                      Digital fence that ties it all together
                    </p>
                  </div>
                </div>

                {/* Central Logo Overlay - Only visible on desktop (lg and up) */}
                <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-[#f6f2fc] backdrop-blur-sm w-[100px] h-[100px] justify-center items-center rotate-45">
                  {/* White radial effect background */}
                  <div 
                    className="absolute inset-0 rounded-lg z-11"  
                    style={{
                      background: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 30%, transparent 60%)'
                    }}
                  ></div>
                  
                  <div className="w-[90px] h-[90px] rounded-2xl flex items-center justify-center relative z-10">
                    {/* Cross shape */}
                    <div className="relative flex justify-center items-center w-[90px] h-[90px]">
                      <Image
                        className="-rotate-45"
                        width={70}
                        height={70}
                        src="/why-logo.png"
                        alt="spongee logo"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}