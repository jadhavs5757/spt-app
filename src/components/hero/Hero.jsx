import React, { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/seed.jpg",
    title: "Empowering Modern Agriculture 🌱",
    subtitle: "High-quality seeds, fertilizers & pesticides for better yield",
  },
  {
    image: "/images/farming.jpg",
    title: "Trusted by Farmers",
    subtitle: "Reliable products with consistent performance",
  },
  {
    image: "/images/spraying.jpg",
    title: "Grow Smarter",
    subtitle: "Bridging technology with traditional farming",
  },
];

const Hero = ({ searchTerm, setSearchTerm }) => {
  const [current, setCurrent] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
const nextSlide = () => {
  setCurrent((prev) => (prev + 1) % slides.length);
};

const prevSlide = () => {
  setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
};
  // Auto slide
 
useEffect(() => {
  if (isTyping) return; // 🚫 STOP when typing

  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, 4000);

  return () => clearInterval(interval);
}, [isTyping]);
  return (
    <section id="home" className="relative h-[90vh] w-full overflow-hidden">

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute w-full h-full transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
<div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">

  <h1 className="text-white text-4xl md:text-6xl font-bold mb-4">
    {slide.title}
  </h1>

  <p className="text-gray-200 text-lg md:text-xl mb-6 max-w-2xl">
    {slide.subtitle}
  </p>

  {/* 🔍 Search Bar */}
  <div className="w-full max-w-xl bg-white rounded-full flex items-center px-4 py-2 shadow-lg mb-6">
    
 <input
  type="text"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  onKeyDown={(e) => {
  if (e.key === "Enter") {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  }
}}
  placeholder="Search seeds, fertilizers, pesticides..."
  className="flex-1 outline-none px-2 text-gray-700"
  onFocus={() => setIsTyping(true)}
  onBlur={() => setIsTyping(false)}
/>
<section
  onMouseEnter={() => setIsTyping(true)}
  onMouseLeave={() => setIsTyping(false)}
></section>
{/* Left Arrow */}
<button
  onClick={prevSlide}
  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
>
  ‹
</button>

{/* Right Arrow */}
<button
  onClick={nextSlide}
  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
>
  ›
</button>
    <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
      Search
    </button>
  </div>

  <a href="#products">
    <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full text-lg transition-all duration-300">
      Explore Products
    </button>
  </a>

</div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              index === current ? "bg-white" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </section>
    
  );
};

export default Hero;