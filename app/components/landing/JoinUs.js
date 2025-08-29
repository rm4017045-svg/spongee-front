export default function JoinUs() {
  return (
    <div className="flex items-center justify-center mt-8 py-16 px-4">
      <div className="max-w-4xl w-full text-center lg:text-left flex flex-col lg:flex-row items-center justify-between lg:gap-12">
        {/* Left side - Content */}
        <div className="relative flex-1 max-w-xl lg:pl-8 lg:border-l border-gray-300">
          {/* Icon */}
          <div className="hidden lg:block absolute -top-[45px] -left-[14px]">
            <svg
              viewBox="0 0 48 48"
              id="a"
              xmlns="http://www.w3.org/2000/svg"
              className="relative align-middle w-[32px]"
              fill="#7338f1"
            >
              <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                <defs>
                  <style>{`.b{fill:none;stroke:#222;stroke-linecap:round;stroke-linejoin:round;}`}</style>
                </defs>
                <path
                  className="b"
                  d="M8.4,36.1457s-.1939,1.511,0,2.2286c.1347,.4981,.264,1.3371,.78,1.3371h2.8971c.516,0,.6453-.8391,.78-1.3371,.1939-.7172,0-2.2286,0-2.2286"
                ></path>
                <rect
                  className="b"
                  x="4.5"
                  y="21.66"
                  width="39"
                  height="14.4857"
                  rx="4.4571"
                  ry="4.4571"
                ></rect>
                <path
                  className="b"
                  d="M35.1429,36.1457s-.1939,1.511,0,2.2286c.1347,.4981,.264,1.3371,.78,1.3371h2.8971c.516,0,.6453-.8391,.78-1.3371,.1939-.7172,0-2.2286,0-2.2286"
                ></path>
                <circle
                  className="b"
                  cx="10.6286"
                  cy="29.46"
                  r="2.2286"
                ></circle>
                <path
                  className="b"
                  d="M8.9571,21.66l2.5629-10.0286c.438-1.7138,2.3534-3.3429,4.1229-3.3429h16.7143c1.7695,0,3.6849,1.6291,4.1229,3.3429l2.5629,10.0286"
                ></path>
                <circle
                  className="b"
                  cx="37.3714"
                  cy="29.46"
                  r="2.2286"
                ></circle>
              </g>
            </svg>
          </div>

          {/* Main heading */}
          <h2 className="text-[28px] md:text-[48px] md:text-5xl  font-bold text-blue-800 mb-6 leading-tight">
            Join the spongee revolution for car lovers!
          </h2>

          {/* Subheading */}
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Join Spongee, Wash Smarter.
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Sign up to unlock unbeatable off-peak prices and book trusted local
            car washes for half the cost. Smart. Seamless. Sparkling.
          </p>

          {/* Tagline */}
          <p className="text-gray-800 font-semibold text-lg mb-8">
            <strong>Spongee: your car&apos;s cleanest secret.</strong>
          </p>
        </div>

        {/* Right side - CTA */}
        <div className="flex flex-col items-center gap-4 min-w-[200px]">
          {/* Sign up button */}
          <button className="w-full bg-[#7338f1] text-white font-semibold rounded-[5px] py-4 px-8 text-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform">
            Sign up
          </button>

          {/* FAQ link */}
          <p className="text-gray-500 text-sm">
            Or visit our{" "}
            <a href="#" className="text-[#7338f1] underline">
              FAQs
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
