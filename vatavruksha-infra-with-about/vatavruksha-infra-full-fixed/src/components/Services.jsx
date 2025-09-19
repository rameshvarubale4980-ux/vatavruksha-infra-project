import React from "react";
import trimixImg from "../assets/trimix.jpeg";
import conkrateImg from "../assets/conkrate.jpg";
import managementImg from "../assets/management.jpg";
import infraImg from "../assets/infra.webp";

export default function Services() {
  const services = [
    { title: "Trimix Flooring", img: trimixImg },
    { title: "Concrete Works", img: conkrateImg },
    { title: "Construction Project Management", img: managementImg },
    { title: "Custom Infra Solutions", img: infraImg },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Our Services
        </h3>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition duration-300"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-500"
              />
              <div className="p-4 text-center">
                <h4 className="text-lg font-semibold text-gray-700">
                  {service.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
