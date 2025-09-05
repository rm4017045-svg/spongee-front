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
    <div className="h-[400px] sm:h-[500px] md:h-[680px] lg:h-[600px] relative bg-gradient-to-r from-main to-seventh overflow-hidden">
      {/* Main container with flex layout */}
      <div className="flex h-full max-w-7xl mx-auto">
        {/* Left Half - Content */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="max-w-xl">
            <h1 className="text-white text-left text-[32px] sm:text-[40px] md:text-[48px] lg:text-5xl xl:text-6xl leading-tight !font-bold drop-shadow-lg mb-4">
              Your Car&apos;s Cleanest Secret
            </h1>
            <h3 className="font-open-sans text-white text-left text-base !font-[300] sm:text-lg md:text-xl lg:text-2xl drop-shadow-lg mb-8">
              Book with spongee and get 50% OFF for up to two cars
            </h3>

            {/* CTA Button */}
            <button
              className="bg-second text-white py-4 uppercase px-6 sm:px-8 md:px-10 text-sm sm:text-base md:text-lg font-bold rounded-md transition-all duration-300  hover:shadow-lg cursor-pointer inline-block"
              onClick={handleSearch}
            >
              Book NOW
            </button>
          </div>
        </div>

        {/* Right Half - Car Image */}
        <div className="flex-1 relative flex items-center justify-end">
          {/* Stars decoration */}
          <div className="absolute top-[225px] left-[50px]">
            <Image width={35} height={35} src="/star-2.svg" alt="star" />
          </div>
          <div className="absolute top-[280px] left-[20px]">
            <Image width={20} height={20} src="/star-2.svg" alt="star" />
          </div>
          <div className="absolute top-[158px] right-[130px]">
            <Image width={35} height={35} src="/star-2.svg" alt="star" />
          </div>
          <div className="absolute top-[280px] left-[unset]">
            <Image width={20} height={20} src="/star-2.svg" alt="star" />
          </div>

          {/* Car Image */}
          <div className="relative bottom-[-50px] w-full max-w-md lg:max-w-lg xl:max-w-xl">
            <Image
              width={400}
              height={178}
              src="/hero-car-water.png"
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
