import { useState } from 'react';
import { FaSearchPlus, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const ProductImageGallery = ({ images, productName }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const handleThumbnailClick = (index) => {
    setSelectedIndex(index);
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  return (
    <div className="product-gallery">
      {/* Main Image */}
      <div className="gallery-main">
        <div
          className={`main-image-container ${isZoomed ? 'zoomed' : ''}`}
          onClick={toggleZoom}
        >
          <img
            src={images[selectedIndex]}
            alt={`${productName} - Image ${selectedIndex + 1}`}
          />
          <button className="zoom-btn" aria-label="Zoom image">
            <FaSearchPlus />
          </button>
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              className="gallery-arrow prev"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <FaChevronLeft />
            </button>
            <button
              className="gallery-arrow next"
              onClick={handleNext}
              aria-label="Next image"
            >
              <FaChevronRight />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="gallery-thumbnails">
          {images.map((image, index) => (
            <button
              key={index}
              className={`thumbnail ${index === selectedIndex ? 'active' : ''}`}
              onClick={() => handleThumbnailClick(index)}
              aria-label={`View image ${index + 1}`}
            >
              <img src={image} alt={`${productName} thumbnail ${index + 1}`} />
            </button>
          ))}
        </div>
      )}

      {/* Zoom Modal */}
      {isZoomed && (
        <div className="zoom-modal" onClick={toggleZoom}>
          <div className="zoom-modal-content">
            <img src={images[selectedIndex]} alt={productName} />
            <button className="zoom-close" aria-label="Close zoom">
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductImageGallery;
