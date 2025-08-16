"use client";

import SearchGridItem from "../components/SearchGridItem";
import { SEARCH_GIGS_ROUTE } from "../utils/constants";
import axios from "axios";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Filter, MapPin, Calendar, X, ChevronDown, Search, Grid, List, SlidersHorizontal } from "lucide-react";
import { categories as mycategories } from "../utils/categories";
import { ukCities } from "../utils/ukCities";

function SearchResults() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();
  
  // Get search parameters from URL
  const searchTerm = searchParams.get("q") || "";
  const locationParam = searchParams.get("location") || "";
  const dateParam = searchParams.get("date") || "";
  const categoryParam = searchParams.get("category") || "";
  
  // State management
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  
  // Filter states
  const [filters, setFilters] = useState({
    gigName: searchTerm,
    location: locationParam,
    date: dateParam,
    category: categoryParam,
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });
  
  // Available options - using imported data
  const locations = ukCities;
  const categories = mycategories;
  
  const sortOptions = [
    { value: 'createdAt', label: 'Newest', order: 'desc' },
    { value: 'createdAt', label: 'Oldest', order: 'asc' },
    { value: 'price', label: 'Price: Low to High', order: 'asc' },
    { value: 'price', label: 'Price: High to Low', order: 'desc' },
    { value: 'rating', label: 'Highest Rated', order: 'desc' },
    { value: 'orders', label: 'Most Popular', order: 'desc' }
  ];

  // Fetch data from backend
  const fetchGigs = async (currentFilters = filters, page = 1) => {
    setLoading(true);
    setError(null);
    
    try {
      const queryParams = new URLSearchParams();
      
      // Add filters to query params
      if (currentFilters.gigName?.trim()) {
        queryParams.append("gigName", currentFilters.gigName.trim());
      }
      if (currentFilters.location?.trim()) {
        queryParams.append("location", currentFilters.location.trim());
      }
      if (currentFilters.date?.trim()) {
        queryParams.append("date", currentFilters.date.trim());
      }
      if (currentFilters.category?.trim()) {
        queryParams.append("category", currentFilters.category.trim());
      }
      
      // Add pagination and sorting
      queryParams.append("page", page.toString());
      queryParams.append("limit", "12");
      queryParams.append("sortBy", currentFilters.sortBy);
      queryParams.append("sortOrder", currentFilters.sortOrder);
      
      console.log("Search URL:", `${SEARCH_GIGS_ROUTE}?${queryParams.toString()}`);
      
      const response = await axios.get(`${SEARCH_GIGS_ROUTE}?${queryParams.toString()}`);
      
      console.log("Search response:", response.data);
      
      const gigsData = response.data?.gigs || [];
      setGigs(Array.isArray(gigsData) ? gigsData : []);
      setPagination(response.data?.pagination || {});
      
    } catch (err) {
      console.error("Search error:", err);
      
      if (err.response) {
        setError(`Search failed: ${err.response.data?.error || err.response.statusText}`);
      } else if (err.request) {
        setError("Network error. Please check your connection.");
      } else {
        setError("An unexpected error occurred.");
      }
      
      setGigs([]);
    } finally {
      setLoading(false);
    }
  };

  // Update URL with current filters
  const updateURL = (newFilters) => {
    const params = new URLSearchParams();
    
    if (newFilters.gigName?.trim()) params.append("q", newFilters.gigName.trim());
    if (newFilters.location?.trim()) params.append("location", newFilters.location.trim());
    if (newFilters.date?.trim()) params.append("date", newFilters.date.trim());
    if (newFilters.category?.trim()) params.append("category", newFilters.category.trim());
    
    const newURL = params.toString() ? `/search?${params.toString()}` : '/search';
    router.replace(newURL, { scroll: false });
  };

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...filters, [filterName]: value };
    setFilters(newFilters);
    updateURL(newFilters);
    fetchGigs(newFilters);
  };

  // Handle sorting change
  const handleSortChange = (sortBy, sortOrder) => {
    const newFilters = { ...filters, sortBy, sortOrder };
    setFilters(newFilters);
    fetchGigs(newFilters);
  };

  // Clear all filters
  const clearAllFilters = () => {
    const newFilters = {
      gigName: "",
      location: "",
      date: "",
      category: "",
      sortBy: 'createdAt',
      sortOrder: 'desc'
    };
    setFilters(newFilters);
    updateURL(newFilters);
    fetchGigs(newFilters);
  };

  // Remove specific filter
  const removeFilter = (filterName) => {
    handleFilterChange(filterName, "");
  };

  // Handle pagination
  const handlePageChange = (page) => {
    fetchGigs(filters, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Initial load
  useEffect(() => {
    const initialFilters = {
      gigName: searchTerm,
      location: locationParam,
      date: dateParam,
      category: categoryParam,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    };
    setFilters(initialFilters);
    fetchGigs(initialFilters);
  }, [searchTerm, locationParam, dateParam, categoryParam]);

  // Get active filters count
  const activeFiltersCount = [filters.location, filters.date, filters.category].filter(Boolean).length;

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  // Loading state
  if (loading) {
    return (
      <div className="mx-4 md:mx-24 mb-24 mt-16">
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mx-auto mb-6" style={{borderColor: '#7338f1', borderTopColor: 'transparent'}}></div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Loading results...</h2>
          <p className="text-gray-500">Please wait a moment</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="mx-4 md:mx-24 mb-24 mt-16">
        <div className="text-center py-16">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md mx-auto">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-semibold text-red-700 mb-2">An error occurred</h2>
            <p className="text-red-600 mb-6">{error}</p>
            <button 
              onClick={() => fetchGigs()} 
              className="text-white px-6 py-3 rounded-lg font-medium transition-colors hover:opacity-90"
              style={{backgroundColor: '#7338f1'}}
            >
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-4 md:mx-24 mb-24 mt-16">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            {filters.gigName ? (
              <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
                Results for <span style={{color: '#7338f1'}}>&quot;{filters.gigName}&quot;</span>
              </h1>
            ) : (
              <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
                All Services
              </h1>
            )}
            
            {/* Results count */}
            <p className="text-gray-600">
              {pagination.totalCount ? (
                <>Found <span className="font-semibold" style={{color: '#7338f1'}}>{pagination.totalCount}</span> results</>
              ) : (
                'Searching...'
              )}
            </p>
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              style={viewMode === 'grid' ? {color: '#7338f1'} : {}}
              title="Grid view"
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list' 
                  ? 'bg-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              style={viewMode === 'list' ? {color: '#7338f1'} : {}}
              title="List view"
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6 p-4 rounded-lg border" style={{backgroundColor: '#7338f1', opacity: 0.1, borderColor: '#7338f1'}}>
            <span className="text-sm font-medium flex items-center gap-1" style={{color: '#7338f1'}}>
              <SlidersHorizontal className="w-4 h-4" />
              Active filters:
            </span>
            {filters.location && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-sm border" style={{color: '#7338f1', borderColor: '#7338f1'}}>
                <MapPin className="w-3 h-3" />
                {filters.location}
                <button 
                  onClick={() => removeFilter('location')} 
                  className="ml-1 rounded-full p-0.5"
                  style={{color: '#7338f1'}}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.date && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-sm border" style={{color: '#7338f1', borderColor: '#7338f1'}}>
                <Calendar className="w-3 h-3" />
                {filters.date}
                <button 
                  onClick={() => removeFilter('date')} 
                  className="ml-1 rounded-full p-0.5"
                  style={{color: '#7338f1'}}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.category && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-sm border" style={{color: '#7338f1', borderColor: '#7338f1'}}>
                {filters.category}
                <button 
                  onClick={() => removeFilter('category')} 
                  className="ml-1 rounded-full p-0.5"
                  style={{color: '#7338f1'}}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={clearAllFilters}
              className="text-xs underline font-medium hover:opacity-80"
              style={{color: '#7338f1'}}
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8 shadow-sm">
        {/* Search Bar */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-grow">
            <Search className="absolute text-gray-400 w-5 h-5 left-4 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.gigName}
              onChange={(e) => handleFilterChange('gigName', e.target.value)}
              placeholder="Search for the beauty service you need..."
              className="w-full h-12 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm placeholder-gray-500"
              style={{focusRingColor: '#7338f1'}}
            />
          </div>
          <button
            className="md:hidden flex items-center gap-2 px-4 py-3 text-white rounded-lg text-sm font-medium transition-colors relative hover:opacity-90"
            style={{backgroundColor: '#7338f1'}}
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <Filter className="w-4 h-4" />
            Filter
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* Desktop Filters */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Location Filter */}
          <div className="relative">
            <MapPin className="absolute text-gray-400 w-4 h-4 left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            <select
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full h-11 pl-10 pr-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm appearance-none"
              style={{focusRingColor: '#7338f1'}}
            >
              <option value="">All Cities</option>
              {locations.map((location) => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>

          {/* Date Filter */}
          <div className="relative">
            <Calendar className="absolute text-gray-400 w-4 h-4 left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={filters.date}
              onChange={(e) => handleFilterChange('date', e.target.value)}
              min={today}
              className="w-full h-11 pl-10 pr-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm"
              style={{focusRingColor: '#7338f1'}}
            />
          </div>

          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="h-11 px-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm appearance-none"
            style={{focusRingColor: '#7338f1'}}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.name} value={category.name}>{category.name}</option>
            ))}
          </select>

          {/* Sort Filter */}
          <select
            value={`${filters.sortBy}-${filters.sortOrder}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split('-');
              handleSortChange(sortBy, sortOrder);
            }}
            className="h-11 px-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm appearance-none"
            style={{focusRingColor: '#7338f1'}}
          >
            {sortOptions.map((option) => (
              <option key={`${option.value}-${option.order}`} value={`${option.value}-${option.order}`}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Mobile Filters */}
        {showMobileFilters && (
          <div className="md:hidden space-y-4 mt-6 pt-6 border-t border-gray-200">
            <div className="relative">
              <MapPin className="absolute text-gray-400 w-4 h-4 left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full h-11 pl-10 pr-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm"
                style={{focusRingColor: '#7338f1'}}
              >
                <option value="">All Cities</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Calendar className="absolute text-gray-400 w-4 h-4 left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={filters.date}
                onChange={(e) => handleFilterChange('date', e.target.value)}
                min={today}
                className="w-full h-11 pl-10 pr-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm"
                style={{focusRingColor: '#7338f1'}}
              />
            </div>

            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full h-11 px-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm"
              style={{focusRingColor: '#7338f1'}}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.name} value={category.name}>{category.name}</option>
              ))}
            </select>

            <select
              value={`${filters.sortBy}-${filters.sortOrder}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split('-');
                handleSortChange(sortBy, sortOrder);
              }}
              className="w-full h-11 px-3 bg-gray-50 border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:border-transparent text-sm"
              style={{focusRingColor: '#7338f1'}}
            >
              {sortOptions.map((option) => (
                <option key={`${option.value}-${option.order}`} value={`${option.value}-${option.order}`}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Results */}
      {gigs.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-gray-50 rounded-2xl p-12 max-w-md mx-auto">
            <div className="text-gray-400 text-6xl mb-6">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-3">No results found</h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search criteria or removing some filters to get more results
            </p>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-white px-6 py-3 rounded-lg font-medium transition-colors hover:opacity-90"
                style={{backgroundColor: '#7338f1'}}
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Coming soon....</h2>
          {/* Results Grid/List */}
          {/* <div className={
            viewMode === 'grid' 
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12" 
              : "space-y-6 mb-12"
          }>
            {gigs.map((gig, index) => (
              <SearchGridItem 
                key={gig.id || index} 
                gig={gig} 
                viewMode={viewMode}
              />
            ))}
          </div> */}

          {/* Pagination */}

          
          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage <= 1}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              
              {/* Page numbers */}
              <div className="flex gap-1">
                {Array.from({ length: Math.min(pagination.totalPages, 5) }, (_, i) => {
                  const page = i + 1;
                  const isActive = page === pagination.currentPage;
                  
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                      }`}
                      style={isActive ? {backgroundColor: '#7338f1'} : {}}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage >= pagination.totalPages}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default SearchResults;