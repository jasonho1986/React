import React, { useState, useEffect, useCallback } from 'react';
import './ImageGallery.css'; 

// 1. Generate an array of image source paths
const IMAGE_COUNT = 10;
// NOTE: IMAGE_WIDTH and IMAGE_HEIGHT are not used in the final URL but are kept 
// in case you were using an image placeholder service previously.
// const IMAGE_WIDTH = 800; 
// const IMAGE_HEIGHT = 600;

// FIX 1: Change the URL generation to use relative paths from the 'public' folder.
// When you place images in the 'public' folder, you can access them using 
// a path relative to the root of your application (e.g., '/1.jpg').
const images = Array.from({ length: IMAGE_COUNT }, (_, index) => ({
  // The path will be `/1.jpg`, `/2.jpg`, etc., assuming your image files
  // are named `1.jpg` through `10.jpg` in the `public` directory.
  url: `/${index + 1}.jpg`, 
  alt: `Gallery image ${index + 1}`,
}));

const ImageGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // 2. Navigation Functions
  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  }, []);

  // 3. Keyboard Navigation Logic (Left/Right Arrow Keys)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      }
    };

    // Attach the event listener to the window
    window.addEventListener('keydown', handleKeyDown);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToPrevious, goToNext]); // Dependencies ensure the latest functions are used

  const currentImage = images[currentIndex];

  return (
    <div className="image-gallery-container" tabIndex={0} aria-label="Image Gallery">
      <h2>Image Gallery</h2>
      <div className="main-image-viewer">
        {/* Previous Button */}
        <button
          className="nav-button prev-button"
          onClick={goToPrevious}
          aria-label="Previous image"
        >
          &lt;
        </button>

        {/* Current Image Display */}
        <img
          key={currentIndex} // Key change forces image re-render/transition if needed
          src={currentImage.url}
          alt={currentImage.alt}
          className="gallery-main-image"
        />

        {/* Next Button */}
        <button
          className="nav-button next-button"
          onClick={goToNext}
          aria-label="Next image"
        >
          &gt;
        </button>
      </div>

      {/* Image Counter/Indicator */}
      <div className="image-indicator">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Thumbnail Bar */}
      <div className="thumbnail-bar">
        {images.map((image, index) => (
          <img
            key={index}
            // FIX 2: Thumbnails also need the correct relative path.
            // Use the same path as the main image array.
            src={image.url} 
            alt={`Thumbnail ${index + 1}`}
            className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to image ${index + 1}`}
            role="button"
            tabIndex={0}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;