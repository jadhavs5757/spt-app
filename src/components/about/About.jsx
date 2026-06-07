import React from "react";


const About = () => {
  return (
    <section id="about"
     data-aos="fade-up"
    className="bg-white py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          About Us
        </h2>
        <div data-aos="fade-left">
  {/* right side card */}
</div>
        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Content */}
          <div>
            <p className="text-gray-600 leading-relaxed mb-4">
              At <span className="font-semibold text-gray-800">Suhani Priya Traders</span>, 
              we are committed to nurturing the future of agriculture by delivering 
              high-quality seeds, soil nutrition, and reliable agri-solutions.
            </p>

            <p className="text-gray-600 leading-relaxed mb-4">
              We combine traditional farming values with modern, data-driven 
              approaches to ensure consistency, quality assurance, and smarter 
              decision-making for farmers and distributors alike.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Built on sustainability, integrity, and excellence, our vision is to 
              bridge the gap between technology and the soil — creating a smarter 
              and more sustainable future for agriculture.
            </p>
          </div>

          {/* Right Content - Values */}
          <div className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Our Core Values
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li>🌱 Sustainability</li>
              <li>🤝 Integrity</li>
              <li>⭐ Excellence</li>
            </ul>

            <div className="mt-6 border-t pt-4">
              <p className="text-sm text-gray-500">
                Led by a Computer Science Engineer, bringing innovation and 
                modern thinking into traditional farming.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;