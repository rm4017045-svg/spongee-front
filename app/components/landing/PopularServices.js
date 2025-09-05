"use client";
import { useRef, useEffect, useState } from "react";
import { ChevronRight, ChevronLeft, Star, Banknote, MapPin } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Sparkle Car Wash",
    location:"456 Elm St, Springfield",
    rating: 4.8,
    reviews: 124,
    price: "from €20",
    image: "/service-1.jpg",
  },
  {
    id: 2,
    title: "AutoShine",
    location:"123 Main St, Springfield",
    rating: 4.6,
    reviews: 98,
    price: "from €30",
    image: "/service-2.jpg",
  },
  {
    id: 3,
    title: "Quick Clean",
    location:"789 Oak St, Springfield",
    rating: 4.7,
    reviews: 156,
    price: "from €35",
    image: "/service-3.jpg",
  },
  {
    id: 4,
    title: "Creek Wash",
    location:"321 Pine St, Springfield",
    rating: 4.5,
    reviews: 87,
    price: "from €45",
    image: "/service-4.jpg",
  },
  {
    id: 5,
    title: "Eco Clean",
    location:"987 Cedar St, Springfield",
    rating: 4.9,
    reviews: 203,
    price: "from €25",
    image: "/service-5.jpg",
  },
  {
    id: 6,
    title: "Shiny Car",
    location:"654 Maple St, Springfield",
    rating: 4.4,
    reviews: 76,
    price: "from €35",
    image: "/service-6.jpg",
  },
];

const displayedServices = [...services];

function PopularServices() {
  const scrollRef = useRef(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const scrollLeft = () => {
    if (!scrollRef.current) return;
    const card = scrollRef.current.querySelector(".card");
    if (!card) return;

    const scrollWidth = card.offsetWidth + 32; // Card width + gap
    scrollRef.current.scrollBy({ left: -scrollWidth, behavior: "smooth" });

    // Use setTimeout to check position after the scroll animation completes
    setTimeout(checkScrollPosition, 500);
  };

  const scrollRight = () => {
    if (!scrollRef.current) return;
    const card = scrollRef.current.querySelector(".card");
    if (!card) return;

    const scrollWidth = card.offsetWidth + 32;
    scrollRef.current.scrollBy({ left: scrollWidth, behavior: "smooth" });

    // Use setTimeout to check position after the scroll animation completes
    setTimeout(checkScrollPosition, 500);
  };

  const checkScrollPosition = () => {
    if (!scrollRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    // Add a small buffer (5px) to handle rounding errors and browser variations
    setIsAtStart(scrollLeft <= 5);
    setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 5);
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const card = scrollContainer.querySelector(".card");
    if (!card) return;

    // Calculate scroll width (card width + gap; assuming gap-8 is 2rem = 32px)
    const scrollWidth = card.offsetWidth + 32;

    const interval = setInterval(() => {
      // Check if we've reached the end of the scrollable content
      if (
        scrollContainer.scrollLeft + scrollContainer.clientWidth >=
        scrollContainer.scrollWidth
      ) {
        scrollContainer.scrollLeft = 0; // Reset to start
      } else {
        scrollContainer.scrollBy({ left: scrollWidth, behavior: "smooth" }); // Scroll by one card
      }
      checkScrollPosition();
    }, 15000);

    // Initial check for scroll position
    checkScrollPosition();

    // Add scroll event listener to update arrow visibility
    scrollContainer.addEventListener("scroll", checkScrollPosition);

    return () => {
      clearInterval(interval); // Cleanup interval on unmount
      scrollContainer.removeEventListener("scroll", checkScrollPosition);
    };
  }, []);

  return (
    <section className="py-16 mt-[50px] px-4 md:px-12 bg-white relative">
      <h2 className="text-[28px] md:text-[48px] font-bold text-center text-main mb-12">Popular Washes</h2>

      <div className="relative max-w-7xl mx-auto">
        {/* Left Arrow */}
        <button
          onClick={scrollLeft}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all ${
            isAtStart ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          aria-label="Scroll left"
          aria-hidden={isAtStart}
        >
          <ChevronLeft size={24} className="text-second" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={scrollRight}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all ${
            isAtEnd ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          aria-label="Scroll right"
          aria-hidden={isAtEnd}
        >
          <ChevronRight size={24} className="text-second" />
        </button>

        {/* Scrollable container with hidden scrollbar */}
        <div
          ref={scrollRef}
          className="overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: "none" /* Firefox */,
            msOverflowStyle: "none" /* IE and Edge */,
          }}
        >
          <style jsx>{`
            /* Hide scrollbar for Chrome, Safari and Opera */
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          <div className="flex gap-4 py-4">
            {displayedServices.map((service, index) => (
              <div
                key={`${service.id}-${index}`}
                className="card flex-shrink-0 w-72 snap-start bg-white rounded-xl cursor-pointer"
              >
                <div className="h-40 bg-gray-100 relative rounded-lg overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  />
                </div>
                <div className="py-4">
                  <div className="flex items-center gap-1 mb-1">
                    <Star size={16} className="text-second fill-current" />
                    <span className="font-semibold text-sm text-second">
                      {service.rating}
                    </span>
                    <span className="text-gray-500 text-sm">
                      ({service.reviews} reviews)
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1 text-base">
                    {service.title}
                  </h3>
                  <div className="flex items-center gap-1">
                    <MapPin
                      size={16}
                      className="text-second"
                    />
                    <span className="text-gray-800 text-sm font-medium">
                      {service.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Banknote
                      size={16}
                      className="text-second"
                    />
                    <span className="text-gray-800 text-base font-semibold">
                      {service.price}
                    </span>
                  </div>
                  <button className="bg-third mt-2 px-4 py-2 text-white rounded-md">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PopularServices;
