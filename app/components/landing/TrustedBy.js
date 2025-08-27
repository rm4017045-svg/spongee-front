export default function TrustedBySection() {
    const partners = [
      { name: "AutoCLEAN", logo: "🚗" },
      { name: "ShinePro", logo: "✨" },
      { name: "CocoWash", logo: "🥥" },
      { name: "QuickDetail", logo: "⚡" },
      { name: "FinishLine", logo: "🏁" }
    ];
  
    return (
      <section className="py-12 px-4 bg-[#7338f1] mt-[50px]">
        <div className="max-w-7xl mx-auto">
          {/* Container with white background */}
          <div className="bg-white rounded-2xl py-6 px-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              
              {/* Trusted By Text */}
              <div className="flex-shrink-0">
                <h3 className="text-black font-bold text-xl whitespace-nowrap">
                  Trusted By
                </h3>
              </div>
              
              {/* Partners Grid */}
              <div className="w-full flex flex-wrap items-center justify-evenly md:justify-evenly gap-6 md:gap-8">
                {partners.map((partner, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors duration-300"
                  >
                    <span className="text-xl">{partner.logo}</span>
                    <span className="font-semibold text-sm md:text-base whitespace-nowrap">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
              
            </div>
          </div>
        </div>
      </section>
    );
  }