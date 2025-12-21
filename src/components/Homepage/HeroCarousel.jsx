import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { heroSlides } from '../../data/products';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="hero-carousel">
      <div className="carousel-container">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="slide-background">
              <img
                src={slide.image}
                alt={slide.title}
                loading="lazy"
                className="background-image"
              />
              <div className="gradient-overlay" />
            </div>
            
            <div className="slide-content">
              <div className="text-container">
                <span className="slide-subtitle">{slide.subtitle}</span>
                <h1 className="slide-title">{slide.title}</h1>
                <p className="slide-description">{slide.description}</p>
              </div>
              
              <div className="cta-container">
                <a href={slide.buttonLink} className="slide-btn">
                  {slide.buttonText}
                  <span className="btn-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Controls */}
        <div className="controls-container">
          <button className="carousel-arrow prev" onClick={goToPrev} aria-label="Previous slide">
            <FaChevronLeft />
          </button>
          
          <div className="dots-container">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          
          <button className="carousel-arrow next" onClick={goToNext} aria-label="Next slide">
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
