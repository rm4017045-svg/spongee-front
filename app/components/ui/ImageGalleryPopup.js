import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Grid3X3 } from 'lucide-react';

const ImageGalleryPopup = ({ images, isOpen, onClose, initialIndex = 0, getImageUrl }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showGrid, setShowGrid] = useState(false);

  // Update current index when initialIndex changes
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Handle body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const nextImage = () => {
    if (!images || images.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    if (!images || images.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToImage = (index) => {
    if (index >= 0 && index < images.length) {
      setCurrentIndex(index);
      setShowGrid(false);
    }
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevImage();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, images]);

  // Don't render if not open or no images
  if (!isOpen || !images || images.length === 0) return null;

  // Ensure currentIndex is within bounds
  const safeCurrentIndex = Math.max(0, Math.min(currentIndex, images.length - 1));

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between p-6">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
          >
            <X size={24} />
            <span className="hidden sm:inline">إغلاق</span>
          </button>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowGrid(!showGrid)}
              className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
            >
              <Grid3X3 size={20} />
              <span className="hidden sm:inline">عرض الشبكة</span>
            </button>
            <div className="text-white text-sm">
              {safeCurrentIndex + 1} / {images.length}
            </div>
          </div>
        </div>
      </div>

      {/* Main Image View */}
      {!showGrid && (
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src={getImageUrl(images[safeCurrentIndex])}
            alt={`صورة ${safeCurrentIndex + 1}`}
            className="max-w-full max-h-full object-contain"
            style={{ maxHeight: 'calc(100vh - 200px)' }}
          />
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all z-20"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all z-20"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>
      )}

      {/* Grid View */}
      {showGrid && (
        <div className="absolute inset-0 pt-20 pb-6 px-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`relative aspect-square cursor-pointer rounded-lg overflow-hidden transition-all hover:scale-105 ${
                    index === safeCurrentIndex ? 'ring-4 ring-white' : ''
                  }`}
                  onClick={() => goToImage(index)}
                >
                  <img
                    src={getImageUrl(image)}
                    alt={`صورة ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors" />
                  {index === safeCurrentIndex && (
                    <div className="absolute inset-0 bg-white/20" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Thumbnails */}
      {!showGrid && images.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent">
          <div className="flex justify-center p-6">
            <div className="flex gap-2 max-w-full overflow-x-hidden overflow-y-hidden scrollbar-hide">
              {images.slice(0, 10).map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Thumbnail clicked:', index); // Debug log
                    setCurrentIndex(index);
                  }}
                  className={`flex-shrink-0 w-16 h-12 rounded-md overflow-hidden transition-all cursor-pointer z-30 ${
                    index === safeCurrentIndex
                      ? 'ring-2 ring-white scale-110'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={getImageUrl(image)}
                    alt={`صورة مصغرة ${index + 1}`}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </button>
              ))}
              {images.length > 10 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowGrid(true);
                  }}
                  className="flex-shrink-0 w-16 h-12 bg-white/20 backdrop-blur-sm rounded-md flex items-center justify-center text-white text-xs hover:bg-white/30 transition-colors cursor-pointer z-30"
                >
                  +{images.length - 10}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Touch/Swipe support for mobile */}
      <div
        className="absolute inset-0 touch-pan-y"
        onTouchStart={(e) => {
          const touch = e.touches[0];
          e.currentTarget.startX = touch.clientX;
        }}
        onTouchEnd={(e) => {
          if (!e.currentTarget.startX || showGrid) return;
          const touch = e.changedTouches[0];
          const diff = e.currentTarget.startX - touch.clientX;
          if (Math.abs(diff) > 50) {
            if (diff > 0) {
              nextImage();
            } else {
              prevImage();
            }
          }
        }}
      />
    </div>
  );
};

export default ImageGalleryPopup;