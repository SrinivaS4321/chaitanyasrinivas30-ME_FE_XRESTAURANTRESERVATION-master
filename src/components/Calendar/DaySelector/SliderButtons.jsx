
import React from "react";

function SliderButtons({ onPrevious, onNext }) {
  return (
    <div className="slider-buttons">

      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous dates"
      >
        ←
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next dates"
      >
        →
      </button>

    </div>
  );
}

export default SliderButtons;
