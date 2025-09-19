import React from "react";
import { Link } from "react-router-dom"; 
import { Info, Hammer, Building2, BookOpen, Briefcase } from "lucide-react";
import bgImage from "../assets/pexels-lexovertoom-450597.jpg"; 

const AboutForm = () => {
  return (
    <section
      className="about-section py-16 px-10 text-center text-white bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h2 className="text-3xl mb-10 text-white">Explore More</h2>

      <div className="flex flex-wrap justify-center gap-5">
        <Link
          to="/about"
          className="flex items-center gap-2 bg-gray-800 hover:bg-blue-500 px-5 py-2 rounded-lg shadow-md transition text-white text-base"
        >
          <Info className="w-5 h-5" /> About
        </Link>

        <Link
          to="/services"
          className="flex items-center gap-2 bg-gray-800 hover:bg-blue-500 px-5 py-2 rounded-lg shadow-md transition text-white text-base"
        >
          <Hammer className="w-5 h-5" /> Services
        </Link>

        <Link
          to="/projects"
          className="flex items-center gap-2 bg-gray-800 hover:bg-blue-500 px-5 py-2 rounded-lg shadow-md transition text-white text-base"
        >
          <Building2 className="w-5 h-5" /> Projects
        </Link>

        <Link
          to="/blog"
          className="flex items-center gap-2 bg-gray-800 hover:bg-blue-500 px-5 py-2 rounded-lg shadow-md transition text-white text-base"
        >
          <BookOpen className="w-5 h-5" /> Blog
        </Link>

        <Link
          to="/career"
          className="flex items-center gap-2 bg-gray-800 hover:bg-blue-500 px-5 py-2 rounded-lg shadow-md transition text-white text-base"
        >
          <Briefcase className="w-5 h-5" /> Career
        </Link>
      </div>
    </section>
  );
};

export default AboutForm;
