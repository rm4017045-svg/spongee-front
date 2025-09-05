import Image from "next/image";

export default function JoinUs() {
  return (
    <div className="flex items-center justify-center py-16 px-4 bg-gradient-to-r from-fifth to-seventh">
      <div className="max-w-4xl w-full text-center lg:text-left flex flex-col lg:flex-row items-center justify-between lg:gap-12">
        {/* Left side - Content */}
        <div className="relative flex-1 max-w-xl">

          {/* Main heading */}
          <h2 className="text-[28px] md:text-[48px] md:text-5xl font-bold text-white mb-6 leading-tight">
            Join the spongee revolution for car lovers!
          </h2>

          {/* Subheading */}
          <h3 className="text-xl font-medium text-white mb-4">
            Join spongee, Wash Smarter.
          </h3>

          {/* Description */}
          <p className="text-white font-light text-lg mb-6 leading-relaxed">
            Sign up to unlock unbeatable off-peak prices and book trusted local
            car washes for half the cost. Smart. Seamless. Sparkling.
          </p>

          {/* Tagline */}
          <p className="text-white font-medium text-lg mb-8">
            <strong>spongee: your car&apos;s cleanest secret.</strong>
          </p>
        </div>

        {/* Right side - CTA */}
        <div className="flex flex-col items-center gap-4 min-w-[200px]">
          {/* Sign up button */}
          <button className="w-full bg-[#6b1cf3] text-white font-semibold rounded-[5px] py-4 px-8 text-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform">
            Sign up
          </button>

          {/* FAQ link */}
          <p className="text-white text-sm">
            Or visit our{" "}
            <a href="#" className="text-white underline">
              FAQs
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
