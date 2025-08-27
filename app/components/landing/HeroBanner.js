"use client";

import { useState } from "react";
import { Search, MapPin, Calendar, Filter } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const HeroBanner = () => {
  const [searchData, setSearchData] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const router = useRouter();

  // Popular services for quick search
  const popularServices = ["London", "York", "Manchester", "Leeds"];

  // Available locations
  const locations = [
    "London",
    "York",
    "Manchester",
    "Leeds",
    "Birmingham",
    "Nottingham",
    "Liverpool",
    "Sheffield",
    "Bristol",
    "Glasgow",
  ];

  // Available categories
  const categories = [{ name: "Premium" }, { name: "Basic" }];

  const handleSearch = () => {
    const params = new URLSearchParams();

    // Add search term if provided
    if (searchData.trim()) {
      params.append("q", searchData.trim());
    }

    // Add location filter if selected
    if (selectedLocation) {
      params.append("location", selectedLocation);
    }

    // Add date filter if selected
    if (selectedDate) {
      params.append("date", selectedDate);
    }

    // Add category filter if selected
    if (selectedCategory) {
      params.append("category", selectedCategory);
    }

    // Navigate to search results (you can uncomment if using Next.js router)
    router.push(`/search?${params.toString()}`);
    console.log("Search params:", params.toString());
  };

  const handlePopularServiceClick = (service) => {
    setSearchData(service);
    const params = new URLSearchParams();
    params.append("q", service);
    router.push(`/search?${params.toString()}`);
    console.log("Popular service search:", service);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const clearFilters = () => {
    setSearchData("");
    setSelectedLocation("");
    setSelectedDate("");
    setSelectedCategory("");
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="flex justify-center h-[400px] -mt-[8px] sm:h-[500px] md:h-[680px] lg:h-[600px] relative bg-gradient-to-r from-[#4419cd]  to-[#6635e2]">
      <div className="hero-car absolute bottom-[-50px] right-[80px] w-full h-[178px] z-100 flex justify-end">
        <Image
          width={400}
          height={178}
          src="/hero-car.png"
          alt="hero-car-spongee"
        />
      </div>
      <div className="hero-star-1 absolute bottom-[12px] right-[380px] w-full h-[178px]  flex justify-end">
        <Image
          className="opacity-50"
          width={35}
          height={35}
          src="/star.svg"
          alt="star"
        />
      </div>
      <div className="hero-star-2 absolute bottom-[15px] right-[430px] w-full h-[178px]  flex justify-end">
        <Image
          className="opacity-50"
          width={20}
          height={20}
          src="/star.svg"
          alt="star"
        />
      </div>
      {/* Content */}
      <div className="z-20 relative w-full max-w-4xl flex justify-center flex-col h-full gap-3 sm:gap-4 md:gap-5 px-4 sm:px-6 md:px-8 lg:px-0 lg:ml-20">
        <h1 className="text-white text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight sm:leading-snug font-bold drop-shadow-lg">
          Your Car&apos;s Cleanest Secret
        </h1>
        <h3 className="text-white text-center text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium drop-shadow-lg">
          Book with spongee and get 50% OFF for up to two cars
        </h3>

        {/* Advanced Search Container */}
        <div className="rounded-lg p-4 sm:p-6 max-w-4xl text-center">
          <button
            className="h-[55px] bg-[#fff] text-[#7338f1] py-4 uppercase px-4 sm:px-6 md:px-8 text-sm sm:text-xl font-extrabold rounded-md transition-colors cursor-pointer"
            onClick={handleSearch}
          >
            Book your wash
          </button>
          {/* Main Search Bar */}
          <div className="flex align-middle w-full mb-4">
            {/* <div className="relative flex-grow">
              <Search className="absolute text-gray-500 text-lg sm:text-xl left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                className="h-12 sm:h-14 !mt-0 w-full pl-10 sm:pl-12 bg-white rounded-md rounded-r-none text-left border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-[12px] sm:text-base"
                placeholder="Enter your location"
                value={searchData}
                onChange={(e) => setSearchData(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
            <button
              className="bg-[#7338f1] text-white  px-4 sm:px-6 md:px-8 text-sm sm:text-base font-semibold rounded-r-md transition-colors cursor-pointer"
              onClick={handleSearch}
            >
              Book your wash
            </button> */}
          </div>

          {/* Toggle Advanced Filters */}
          {/* <div className="flex justify-between items-center mb-4">
            <button
              className="flex items-center gap-2 text-[#7338f1] hover:text-purple-700 text-sm font-medium"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            >
              <Filter className="w-4 h-4" />
              {showAdvancedFilters
                ? "Hide Advanced Filters"
                : "Show Advanced Filters"}
            </button>

            {(selectedLocation || selectedDate || selectedCategory) && (
              <button
                onClick={clearFilters}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                Clear Filters
              </button>
            )}
          </div> */}

          {/* Advanced Filters */}
          {showAdvancedFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              {/* Location Filter */}
              <div className="relative">
                <MapPin className="absolute text-gray-400 w-4 h-4 left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full h-11 pl-10 bg-white border border-gray-200 rounded-md text-left focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                >
                  <option value="">Select Location</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Filter */}
              <div className="relative">
                <Calendar className="absolute text-gray-400 w-4 h-4 left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={today}
                  className="w-full h-11 pl-10 bg-white border border-gray-200 rounded-md text-left focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-11 pl-3 bg-white border border-gray-200 rounded-md text-left focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.name} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Active Filters Display */}
          {(selectedLocation || selectedDate || selectedCategory) && (
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs text-gray-600">Active filters:</span>
              {selectedLocation && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                  <MapPin className="w-3 h-3" />
                  {selectedLocation}
                  <button
                    onClick={() => setSelectedLocation("")}
                    className="ml-1 hover:text-purple-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedDate && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                  <Calendar className="w-3 h-3" />
                  {selectedDate}
                  <button
                    onClick={() => setSelectedDate("")}
                    className="ml-1 hover:text-purple-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedCategory && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                  {selectedCategory}
                  <button
                    onClick={() => setSelectedCategory("")}
                    className="ml-1 hover:text-purple-900"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Popular services */}
        {/* <div className="text-white flex gap-2 sm:gap-3 md:gap-4 items-start sm:flex-row sm:items-center max-w-4xl">
          <span className="font-medium whitespace-nowrap text-sm sm:text-base">
            Popular:
          </span>
          <ul className="flex flex-wrap gap-2 sm:gap-3">
            {popularServices.map((service, index) => (
              <li
                key={index}
                className="text-xs sm:text-sm py-1 px-2 sm:px-3 border border-white/50 rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300 cursor-pointer whitespace-nowrap backdrop-blur-sm"
                onClick={() => handlePopularServiceClick(service)}
              >
                {service}
              </li>
            ))}
          </ul>
        </div> */}
      </div>
    </div>
  );
};

export default HeroBanner;
