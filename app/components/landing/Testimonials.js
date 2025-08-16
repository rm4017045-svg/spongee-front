'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function CustomerTestimonials() {
  const testimonials = [
    {
      quote: "My car has never looked better! Booking took 10 seconds.",
      author: "Alex P.",
      rating: 5
    },
    {
      quote: "Superb service and eco-friendly options. Highly recommend.",
      author: "Priya S.",
      rating: 5
    },
    {
      quote: "Professional team and amazing results. Will definitely use again!",
      author: "Mark T.",
      rating: 5
    },
    {
      quote: "Best car wash service I've ever used. Transparent pricing and quality work.",
      author: "Sarah M.",
      rating: 5
    },
    {
      quote: "Quick booking, excellent service, and my car looks brand new!",
      author: "David K.",
      rating: 5
    },
    {
      quote: "Love the water-saving options. Great for the environment and my car!",
      author: "Emma L.",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerPage = 2;
  const maxIndex = Math.max(0, testimonials.length - testimonialsPerPage);

  const nextTestimonials = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevTestimonials = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const currentTestimonials = testimonials.slice(currentIndex, currentIndex + testimonialsPerPage);

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Customer Testimonials
        </h2>
        
        {/* Carousel Container */}
        <div className="relative">
          
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonials}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:bg-purple-50"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-6 h-6 text-purple-600" />
          </button>
          
          <button
            onClick={nextTestimonials}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:bg-purple-50"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-6 h-6 text-purple-600" />
          </button>
          
          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-8 transition-all duration-500 ease-in-out">
            {currentTestimonials.map((testimonial, index) => (
              <div
                key={currentIndex + index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                {/* Quote */}
                <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  {testimonial.quote}
                </blockquote>
                
                {/* Author and Rating */}
                <div className="flex items-center justify-between">
                  <cite className="text-gray-900 font-semibold not-italic">
                    — {testimonial.author}
                  </cite>
                  
                  {/* Star Rating */}
                  <div className="flex gap-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === currentIndex 
                    ? 'bg-purple-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}