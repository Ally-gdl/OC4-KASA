import { useState } from 'react';
import './Slideshow.scss';

function Slideshow({ pictures }) {

  const [currentIndex, setCurrentIndex] = useState(0);

  const hasMultipleImages = pictures.length > 1;

  const handlePrevious = () => {
    setCurrentIndex(
      currentIndex === 0 ? pictures.length - 1 : currentIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex(
      currentIndex === pictures.length - 1 ? 0 : currentIndex + 1
    );
  };

  return (

    <div className="slideshow">
      <img
        src={pictures[currentIndex]}
        alt={`Property view ${currentIndex + 1}`}
        className="slideshow__image"
      />
      {hasMultipleImages && (
        <>

          <button
            className="slideshow__arrow slideshow__arrow--left"
            onClick={handlePrevious}

            aria-label="Previous image"
          >
            &#8249;
          </button>

          <button
            className="slideshow__arrow slideshow__arrow--right"
            onClick={handleNext}
            aria-label="Next image"
          >
            &#8250;
          </button>
          <span className="slideshow__counter">
            {currentIndex + 1}/{pictures.length}
          </span>
        </>
      )}

    </div>
  );
}

export default Slideshow;
