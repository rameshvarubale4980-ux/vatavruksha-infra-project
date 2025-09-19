import React from "react";

// Importing images from src/assets
import trimixImg from "../assets/trimix.jpeg";
import conkrateImg from "../assets/conkrate.jpg";
import freepikImg from "../assets/freepik.jpg";
import hgImg from "../assets/hg.webp";
import qualityImg from "../assets/quality.jpg";

export default function ServicesPage() {
  return (
    <section className="py-20 px-6 bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-center mb-4">
          Our Services
        </h2>
        <p className="text-center text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          We deliver a complete suite of construction and flooring services,
          combining innovation, quality, and safety to meet diverse
          infrastructure needs.
        </p>

        {/* Services Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Trimix Flooring */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={trimixImg}
              alt="Trimix Flooring"
              className="w-full h-40 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Trimix Flooring</h3>
              <p className="text-gray-600 text-sm">
                Durable, smooth industrial flooring using advanced Trimix
                technology for factories and commercial spaces.
              </p>
            </div>
          </div>

          {/* Concrete Works */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={conkrateImg}
              alt="Concrete Works"
              className="w-full h-40 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Concrete Works</h3>
              <p className="text-gray-600 text-sm">
                Reliable concrete solutions including foundations, slabs and
                heavy-duty structural components.
              </p>
            </div>
          </div>

          {/* Construction Project Management */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={freepikImg}
              alt="Project Management"
              className="w-full h-40 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">
                Construction Project Management
              </h3>
              <p className="text-gray-600 text-sm">
                Efficient planning, scheduling, and execution for timely,
                cost-effective project delivery.
              </p>
            </div>
          </div>

          {/* Custom Infra Solutions */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={hgImg}
              alt="Custom Infra Solutions"
              className="w-full h-40 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">
                Custom Infra Solutions
              </h3>
              <p className="text-gray-600 text-sm">
                Bespoke infrastructure services for residential, commercial and
                industrial projects.
              </p>
            </div>
          </div>

          {/* Maintenance & Renovation */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={freepikImg}
              alt="Maintenance & Renovation"
              className="w-full h-40 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">
                Maintenance & Renovation
              </h3>
              <p className="text-gray-600 text-sm">
                Expert repairs, upgrades, and flooring refurbishment to improve
                building performance.
              </p>
            </div>
          </div>

          {/* Quality & Safety Assurance */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={qualityImg}
              alt="Quality & Safety Assurance"
              className="w-full h-40 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">
                Quality & Safety Assurance
              </h3>
              <p className="text-gray-600 text-sm">
                Strict safety practices and continuous quality checks at every
                stage of construction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
