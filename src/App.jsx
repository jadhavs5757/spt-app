import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/navbar";
import Product from "./components/Product/product";
import About from "./components/about/About";
import Hero from "./components/hero/Hero";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
   useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <>
     <Navbar />
  
    <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
<Product searchTerm={searchTerm} />
{/* TESTIMONIALS */}
<section className="py-16 bg-white text-center">
  <h2 className="text-3xl font-bold text-green-800 mb-10">
    What Farmers Say 🌾
  </h2>

  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
    
    <div className="bg-green-50 p-6 rounded-xl shadow">
      <p className="text-gray-700">
        "Seeds quality is excellent. My crop yield increased a lot."
      </p>
      <h4 className="mt-4 font-semibold">– Ramesh (Farmer)</h4>
    </div>

    <div className="bg-green-50 p-6 rounded-xl shadow">
      <p className="text-gray-700">
        "Best fertilizers at good price. Highly recommended."
      </p>
      <h4 className="mt-4 font-semibold">– Suresh (Farmer)</h4>
    </div>

    <div className="bg-green-50 p-6 rounded-xl shadow">
      <p className="text-gray-700">
        "Very helpful service and fast response on WhatsApp."
      </p>
      <h4 className="mt-4 font-semibold">– Mahesh (Farmer)</h4>
    </div>

  </div>
</section>

<section className="py-16 bg-green-50 text-center">
  <h2 className="text-3xl font-bold text-green-800 mb-10">
    Why Choose Us 🌱
  </h2>

  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
    
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold text-lg">Quality Products</h3>
      <p className="text-gray-600 mt-2">
        We provide high-quality seeds, fertilizers, and pesticides.
      </p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold text-lg">Trusted by Farmers</h3>
      <p className="text-gray-600 mt-2">
        Hundreds of farmers trust our products every season.
      </p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold text-lg">Best Prices</h3>
      <p className="text-gray-600 mt-2">
        Competitive pricing with best market value.
      </p>
    </div>

  </div>
</section>

<About />

<section id="contact" className="py-16 bg-green-50">
  <h2 className="text-3xl font-bold text-center text-green-800 mb-10">
    Contact Us 📞
  </h2>

  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">
    
    {/* LEFT SIDE */}
    <div className="space-y-5">
      <h3 className="text-xl font-semibold">Get in Touch</h3>

      <p className="text-gray-600">
        Reach us anytime for seeds, fertilizers, and pesticides.
      </p>

      {/* CALL */}
      <a
        href="tel:919949041734"
        className="block bg-green-600 text-white px-5 py-3 rounded-lg text-center hover:bg-green-700"
      >
        📞 Call Now
      </a>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/919949041734"
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-green-500 text-white px-5 py-3 rounded-lg text-center hover:bg-green-600"
      >
        💬 Chat on WhatsApp
      </a>

      {/* ADDRESS */}
      <p className="text-gray-700">
        📍 Burgupalli(G), Narsapur(G), Nirmal, Telangana, India 
      </p>
    </div>

    {/* RIGHT SIDE - FORM */}
    <form className="bg-white p-6 rounded-xl shadow space-y-4">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full border p-3 rounded"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        className="w-full border p-3 rounded"
      />

      <textarea
        placeholder="Your Requirement"
        className="w-full border p-3 rounded"
      />

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700"
      >
        Send Inquiry
      </button>
    </form>

  </div>
</section>
{/* GOOGLE MAP */}
<section className="py-10 bg-white">
  <h2 className="text-2xl font-bold text-center text-green-800 mb-6">
    Our Location 📍
  </h2>

  <div className="max-w-6xl mx-auto px-6">
   <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4051.9709523034153!2d78.16215877551416!3d19.21921078201499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd2096bac226293%3A0x5b6a824f48a986d2!2sSuhani%20Priya%20Traders!5e1!3m2!1sen!2sus!4v1777285395831!5m2!1sen!2sus" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
  width="100%"
  height="350"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
  </div>
</section>

{/* FOOTER START */}
<footer className="bg-green-800 text-white py-10 mt-10">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

    {/* Company Info */}
    <div>
      <h2 className="text-xl font-bold mb-3">Suhani Priya Traders 🌱</h2>
      <p className="text-sm text-green-100">
        Trusted partner for seeds, fertilizers & pesticides.
        Serving farmers with quality and reliability.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
      <ul className="space-y-2 text-green-100">
        <li><a href="#home" className="hover:text-white">Home</a></li>
        <li><a href="#products" className="hover:text-white">Products</a></li>
        <li><a href="#contact" className="hover:text-white">Contact</a></li>
      </ul>
    </div>

    {/* Contact Info */}
    <div>
      <h3 className="text-lg font-semibold mb-3">Contact</h3>
      <p className="text-green-100 text-sm">📍 Burgupalli(G) ,Narsapur(G) ,Nirmal ,Telangana, India</p>
      <p className="text-green-100 text-sm">📞 +91 91949 041734</p>
      <a
        href="https://wa.me/919949041734"
        target="_blank"
        className="inline-block mt-3 bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        Chat on WhatsApp
      </a>
    </div>

  </div>

  {/* Bottom Line */}
  <div className="text-center text-green-200 text-sm mt-8">
    © 2026 Suhani Priya Traders. All rights reserved.
  </div>
</footer>
{/* FOOTER END */}
{/* FLOATING BUTTONS */}

{/* WhatsApp Button */}
<a
  href="https://wa.me/919949041734"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-5 right-5 z-50"
>
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
    alt="WhatsApp"
    className="w-14 h-14 rounded-full shadow-lg hover:scale-110 transition"
  />
</a>

{/* Call Button */}
<a
  href="tel:919949041734"
  className="fixed bottom-20 right-5 z-50"
>
  <img
    src="https://cdn-icons-png.flaticon.com/512/455/455705.png"
    alt="Call"
    className="w-10 h-10 rounded-full shadow-lg hover:scale-110 transition"
  />
</a>
</>
  );
}

export default App;