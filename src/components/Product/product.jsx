import productsData from "../../data/products.json";
import React, { useState, useEffect } from "react";


const Product = ({ searchTerm }) => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);
useEffect(() => {
  setProducts(productsData);
}, []);
 const filteredProducts = products.filter((item) => {
  const matchesSearch = item.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesCategory =
    filter === "all" || item.category === filter;

  return matchesSearch && matchesCategory;
});
  return (
    <section id="products" className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold text-green-800 mb-10">
        Our Products
      </h2>
    <div className="flex justify-center mb-10">
  <div className="bg-gray-100 p-2 rounded-full flex gap-2 shadow-inner">

    {/* ALL */}
    <button
      onClick={() => setFilter("all")}
      className={`px-5 py-2 rounded-full transition ${
        filter === "all"
          ? "bg-green-600 text-white shadow"
          : "text-gray-600 hover:bg-gray-200"
      }`}
    >
      All
    </button>

    {/* SEEDS */}
    <button
      onClick={() => setFilter("seeds")}
      className={`px-5 py-2 rounded-full transition ${
        filter === "seeds"
          ? "bg-green-600 text-white shadow"
          : "text-gray-600 hover:bg-gray-200"
      }`}
    >
      Seeds 🌱
    </button>

    {/* FERTILIZERS */}
    <button
      onClick={() => setFilter("fertilizers")}
      className={`px-5 py-2 rounded-full transition ${
        filter === "fertilizers"
          ? "bg-green-600 text-white shadow"
          : "text-gray-600 hover:bg-gray-200"
      }`}
    >
      Fertilizers 🌿
    </button>

    {/* PESTICIDES */}
    <button
      onClick={() => setFilter("pesticides")}
      className={`px-5 py-2 rounded-full transition ${
        filter === "pesticides"
          ? "bg-green-600 text-white shadow"
          : "text-gray-600 hover:bg-gray-200"
      }`}
    >
      Pesticides 🐛
    </button>

  </div>
</div> 

  <div data-aos="fade-up" className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto"> 
 {filteredProducts.length > 0 ? (
  <>
    {/* PRODUCT GRID */}
    {filteredProducts.slice(0, visibleCount).map((item, index) => (
      <div
        key={index}
        onClick={() => setSelectedProduct(item)}
        className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 cursor-pointer"
      >
        <div className="bg-gray-100 p-6 flex justify-center">
          <img
            src={item.img}
            alt={item.name}
            className="w-40 h-40 object-contain"
          />
        </div>

        <div className="p-5 text-center">
          <h3 className="text-lg font-semibold">{item.name}</h3>
          <p className="text-green-700 mt-2">₹ Price on request</p>
        </div>
      </div>
    ))}

    {/* LOAD MORE BUTTON */}
    {visibleCount < filteredProducts.length && (
      <div className="text-center col-span-full mt-10">
        <button
          onClick={() => setVisibleCount(prev => prev + 12)}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Load More
        </button>
      </div>
    )}
  </>
) : (
  <p className="text-center col-span-full text-gray-500">
    No products found 😕
  </p>
)}
   
</div>
{/* MODAL */}
{selectedProduct && (
  <div
    onClick={() => setSelectedProduct(null)}
    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="bg-white rounded-2xl p-6 max-w-md w-full relative shadow-2xl animate-scaleIn"
    >
      {/* CLOSE BUTTON */}
      <button
        onClick={() => setSelectedProduct(null)}
        className="absolute top-2 right-3 text-gray-500 text-xl"
      >
        ✕
      </button>

      {/* IMAGE */}
      <img
    
src={selectedProduct.img}
alt={selectedProduct.name}
        className="w-40 h-40 object-contain mx-auto mb-4"
      />

      {/* NAME */}
      <h2 className="text-xl font-semibold text-green-700 text-center mb-2">
        {selectedProduct.name}
      </h2>

      {/* DESC */}
      <p className="text-gray-600 text-center mb-4">
        {selectedProduct.desc}
      </p>

      {/* BUTTON */}
      <a
       href={`https://wa.me/919949041734?text=I%20want%20to%20buy%20${selectedProduct?.name}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-green-600 text-white text-center py-2 rounded-lg hover:bg-green-700"
      >
        Order on WhatsApp
      </a>
      {/* LOAD MORE BUTTON */}
{visibleCount < filteredProducts.length && (
  <div className="text-center mt-10">
    <button
      onClick={() => setVisibleCount(prev => prev + 12)}
      className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
    >
      Load More
    </button>
  </div>
)}
    </div>
  </div>
)}
</section>
  );
};

export default Product;