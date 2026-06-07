import { useEffect, useState } from "react";
import React from "react";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
  const handleScroll = () => {
   const sections = ["home", "about", "products", "contact"];
const scrollPos = window.scrollY + 100;

sections.forEach((section) => {
  const el = document.getElementById(section);
  if (el) {
    if (
      scrollPos >= el.offsetTop &&
      scrollPos < el.offsetTop + el.offsetHeight
    ) {
      setActive(section);
    }
  }
});
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
   <nav className="fixed top-0 left-0 w-full z-50 bg-green-700/90 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center">
      
     <div className="flex items-center gap-3">
 <img
  src="/images/logo.png"
  alt="Logo"
  className="w-12 h-12 rounded-full object-cover border-2 border-white"
/>
 <h1 className="text-xl font-semibold text-white">
    Suhani Priya Traders
  </h1>
</div>
    {/* Mobile Menu Button */}
<div className="md:hidden">
  <button onClick={() => setMenuOpen(!menuOpen)}>
    <span className="text-2xl">☰</span>
  </button>
</div>
     <ul
  className={`absolute md:static top-16 left-0 w-full md:w-auto bg-green-700 md:bg-transparent flex flex-col md:flex-row items-center gap-6 md:gap-8 text-lg font-medium py-6 md:py-0 transition-all duration-300 ${
    menuOpen ? "block" : "hidden md:flex"
  }`}
>

  <li>
   <a
  href="#home"
  onClick={() => setMenuOpen(false)}
  className={`cursor-pointer ${
    active === "home" ? "text-yellow-300" : "text-white"
  }`}
>
      Home
    </a>
  </li>

  <li>
    <a
      href="#products"
      className={`cursor-pointer ${
        active === "products" ? "text-yellow-300" : "text-white"
      }`}
    >
      Products
    </a>
  </li>

  <li>
    <a
      href="#about"
      className={`cursor-pointer ${
        active === "about" ? "text-yellow-300" : "text-white"
      }`}
    >
      About
    </a>
  </li>

  <li>
    <a
      href="#contact"
      className={`cursor-pointer ${
        active === "contact" ? "text-yellow-300" : "text-white"
      }`}
    >
      Contact
    </a>
  </li>

</ul>

    </nav>
  );
};

export default Navbar;