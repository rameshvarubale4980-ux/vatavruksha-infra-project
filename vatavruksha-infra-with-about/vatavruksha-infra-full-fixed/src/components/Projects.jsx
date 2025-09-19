import React from "react";
import projectImg from "../assets/mm2.jpg";
import projectImg2 from "../assets/mm1.jpg";
import projectImg3 from "../assets/mm3.jpg";
import projectImg4 from "../assets/mm4.jpg";

export default function Projects() {
  const projects = [
    { img: projectImg, title: "Road & Infrastructure" },
    { img: projectImg2, title: "Industrial Project" },
    { img: projectImg3, title: "Commercial Complex" },
    { img: projectImg4, title: "Residential Building" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Our Projects
        </h3>

        {/* Image grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className="relative group overflow-hidden rounded-2xl shadow hover:shadow-xl transition duration-300"
            >
              {/* Image */}
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                <h4 className="text-xl font-semibold text-white text-center">
                  {project.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 mt-8 text-lg">
          Project images and progress updates will appear here.
        </p>
      </div>
    </section>
  );
}
