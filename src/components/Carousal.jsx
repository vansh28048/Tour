import React, { useState, useEffect } from "react";
import "../App.css";
import { Navigate } from "react-router-dom";

const images = [
  {src: "https://jingleholidaybazar.com/images/pondicherry-banner.webp", name: "Pondicherry, Puducherry"},
  {src: "https://jingleholidaybazar.com/images/goechala-banner.webp", name: "Goechala, Sikkim"},
  {src: "https://jingleholidaybazar.com/images/darjeeling-banner.webp", name: "Darjeeling, West Bengal"},
  {src: "https://jingleholidaybazar.com/images/badrinath-banner.webp", name: "The Badrinath"},
  {src: "https://jingleholidaybazar.com/images/rameshwarm-banner.webp", name: "Rameshwarm"},
  {src: "https://jingleholidaybazar.com/images/jaipur.webp", name: "The Pink City Of jaipur"},
  {src: "https://jingleholidaybazar.com/images/akshardham-temple.webp", name: "New Delhi,NCR"},
  {src: "https://jingleholidaybazar.com/images/registan.webp", name: "Rajasthan"},
  {src: "https://jingleholidaybazar.com/images/himalay.webp", name: "Himalayas Mountain range in Asia"},
];

export const Carousal = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval); 
  }, [currentIndex]);

  
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="carousel">
      <div className="carousel-inner"> 
        {images.map((images, index) => (
          <div
            className={`carousel-item ${
              index === currentIndex ? "active" : "" 
            }`}
            key={index}
          >
            <img src={images.src} alt={`Slide ${index}`} className="carousel-image" /> 
            <div className="carousel-caption">
              <h2>Welcome to Jingle Holiday Bazar Pvt Ltd.</h2>
              <p>{images.name} </p> 
              <button onClick={() => Navigate("/Contactus")} className="my-button">Contact</button>
            </div>
          </div>
        ))}
      </div>

      <button className="prev" onClick={prevSlide}>
        ❮
      </button>
      <button className="next" onClick={nextSlide}>
        ❯
      </button>
    </div>
  );
};
