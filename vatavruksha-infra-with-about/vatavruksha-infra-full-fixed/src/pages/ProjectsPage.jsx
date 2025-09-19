import React, { useEffect, useState } from "react";

export default function ProjectsPage() {
  // Project data
  const projectsData = {
    current: [
      {
        id: 1,
        title: "Highway Construction",
        description:
          "Ongoing highway expansion project with 60% completion.",
        image: "/src/assets/highway.jpg", 
        progress: 60,
        extra: "Expected completion by mid-2025, covering 120 km of new roads.",
      },
      {
        id: 2,
        title: "Water Supply Network",
        description: "Laying new water pipelines across 3 districts.",
        image: "/src/assets/water.webp", 
        extra: "Improving water access for over 50,000 households.",
      },
    ],
    completed: [
      {
        id: 1,
        title: "Bridge Development",
        description:
          "Successfully completed in 2024, improving connectivity for 5,000+ commuters daily.",
        image: "/src/assets/bridge.jpg", 
        extra: "A 2.5 km bridge that connects two major towns.",
      },
      {
        id: 2,
        title: "Community Hall",
        description: "Completed in 2023, providing a new space for events.",
        image: "/src/assets/cumminity.jpg", 
        extra: "Capacity of 800+ people, used for cultural and social events.",
      },
    ],
    future: [
      {
        title: "🌍 Smart City Infrastructure",
        details:
          "Planned for 2026. Will include smart traffic systems, digital governance, and IoT-based city services.",
      },
      {
        title: "🏗️ Renewable Energy Plant",
        details:
          "Currently in design stage. Aims to generate 150MW using solar and wind hybrid technology.",
      },
      {
        title: "🚉 Metro Line Extension",
        details:
          "Funding approval awaited. Will extend metro service by 20km to cover suburban areas.",
      },
    ],
  };

  // Progress animation
  const [progressValues, setProgressValues] = useState(
    projectsData.current.map(() => 0)
  );

  // Accordion state for future projects
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgressValues(projectsData.current.map((p) => p.progress));
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const toggleFuture = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h3 className="text-3xl font-bold text-center mb-12">
          Our Projects
        </h3>

        {/* Current Projects */}
        <div className="mb-16">
          <h4 className="text-2xl font-semibold mb-6 text-sky-600">
            Current Projects
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.current.map((project, index) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-md p-4 transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image with hover overlay */}
                <div className="relative group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="rounded-xl mb-4"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-70 rounded-xl flex items-center justify-center text-white text-sm opacity-0 group-hover:opacity-100 transition duration-300">
                    {project.extra}
                  </div>
                </div>

                <h5 className="font-bold text-lg">{project.title}</h5>
                <p className="text-sm text-gray-600 mt-2">
                  {project.description}
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-4 mt-3 relative overflow-hidden">
                  <div
                    className="bg-sky-600 h-4 rounded-full flex items-center justify-end pr-2 text-white text-xs font-bold transition-all duration-1000 ease-out"
                    style={{ width: `${progressValues[index]}%` }}
                  >
                    {progressValues[index]}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Projects */}
        <div className="mb-16">
          <h4 className="text-2xl font-semibold mb-6 text-green-600">
            Completed Projects
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.completed.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-md p-4 transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="rounded-xl mb-4"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-70 rounded-xl flex items-center justify-center text-white text-sm opacity-0 group-hover:opacity-100 transition duration-300">
                    {project.extra}
                  </div>
                </div>

                <h5 className="font-bold text-lg">{project.title}</h5>
                <p className="text-sm text-gray-600 mt-2">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Future Projects (Accordion Style) */}
        <div>
          <h4 className="text-2xl font-semibold mb-6 text-yellow-600">
            Upcoming Projects
          </h4>
          <ul className="space-y-4 text-gray-700">
            {projectsData.future.map((item, index) => (
              <li
                key={index}
                className="bg-white p-4 rounded-xl shadow-md cursor-pointer transition hover:shadow-lg"
                onClick={() => toggleFuture(index)}
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium">{item.title}</span>
                  <span className="text-sky-600 font-bold">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </div>
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openIndex === index ? "max-h-40 mt-3" : "max-h-0"
                  }`}
                >
                  <p className="text-sm text-gray-600">{item.details}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
