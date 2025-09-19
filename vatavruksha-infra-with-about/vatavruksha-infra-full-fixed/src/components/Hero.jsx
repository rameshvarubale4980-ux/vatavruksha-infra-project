import React from "react";
import Home from "../assets/Home.jpg"; 

export default function Hero() {
  return (
    <section
      className="relative bg-center bg-cover py-20 text-center"
      style={{ backgroundImage: `url(${Home})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold text-white">
          Strong Foundations, Lasting Trust
        </h2>
        <p className="mt-4 text-lg text-gray-200">
          Building sustainable infrastructure for future generations
        </p>
        <button className="mt-6 bg-sky-600 text-white px-6 py-3 rounded-lg shadow-md">
          Contact Us
        </button>
      </div>
    </section>
  );
}
