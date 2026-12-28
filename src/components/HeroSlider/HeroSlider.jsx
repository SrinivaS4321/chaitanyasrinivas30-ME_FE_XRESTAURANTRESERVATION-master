import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

function HeroSlider() {
  const slides = [
    {
      id: 1,
      title: "Discover Amazing Restaurants",
      description: "Find the perfect place for your next dining experience.",
      image: "/assets/restaurant1.jpg",
    },
    {
      id: 2,
      title: "Enjoy Delicious Food",
      description: "Explore restaurants and discover your favourite dishes.",
      image: "/assets/restaurant2.jpg",
    },
    {
      id: 3,
      title: "Book Your Table Easily",
      description: "Reserve your table and enjoy a wonderful experience.",
      image: "/assets/restaurant3.jpg",
    },
  ];

  return (
    <section className="hero-slider">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="hero-slide"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${slide.image})`,
              }}
            >
              <div className="hero-slide-content">
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default HeroSlider;