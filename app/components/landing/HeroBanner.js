"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";

const HeroBanner = () => {
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();

    // Navigate to search results (you can uncomment if using Next.js router)
    router.push(`/search?${params.toString()}`);
    console.log("Search params:", params.toString());
  };

  return (
    <div className="h-[500px] sm:h-[600px] lg:h-[600px] relative bg-gradient-to-r from-main to-seventh overflow-hidden">
      {/* Main container with responsive flex layout */}
      <div className="flex flex-col-reverse lg:flex-row h-full max-w-7xl mx-auto">
        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-12 order-2 lg:order-1 mt-10 lg:mt-0">
          <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <h1 className="text-white text-[36px] lg:text-5xl xl:text-6xl leading-tight !font-bold drop-shadow-lg mb-4 lg:mt-0">
              Your Car&apos;s Cleanest Secret
            </h1>
            <h3 className="font-open-sans text-white text-lg lg:text-xl xl:text-2xl !font-[400] drop-shadow-lg mb-6 lg:mb-8">
              Book with spongee and get 50% OFF for up to two cars
            </h3>

            {/* CTA Button */}
            <button
              className="bg-second text-white py-3 lg:py-4 uppercase px-6 sm:px-8 md:px-10 text-sm sm:text-base md:text-lg font-bold rounded-md transition-all duration-300 hover:shadow-lg cursor-pointer inline-block"
              onClick={handleSearch}
            >
              Book NOW
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 relative flex items-center justify-center lg:justify-end order-1 lg:order-2 min-h-[200px] lg:min-h-0">
          {/* Responsive Stars decoration */}
          

          {/* Car Image */}
          <div className="relative bottom-[-20px] lg:bottom-[-50px] w-full max-w-xs sm:max-w-sm lg:max-w-md xl:max-w-lg 2xl:max-w-xl">
            <Image
              width={500}
              height={224}
              src="/hero-car-water-star.png"
              alt="hero-car-spongee"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;