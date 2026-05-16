// ImageSlider.jsx
import { useState } from "react";
import "./slider.css";
import Banner1 from "../../assets/Banner1.png";
import Banner2 from "../../assets/Banner2.png";


const images = [
  Banner1,
  Banner2,
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="slider">
      <button className="btn left" onClick={prevSlide}>
        ❮
      </button>

      <img
        src={images[current]}
        alt={`Slide ${current}`}
        className="slide-image"
      />

      <button className="btn right" onClick={nextSlide}>
        ❯
      </button>

      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}