import React from "react";
import heroImg from "../assets/Add-a-heading.png";
import team1 from "../assets/photo-1506794778202-cad84cf45f1d.avif";
import team2 from "../assets/photo-1529626455594-4ff0802cfb7e.avif";
import team3 from "../assets/photo-1535713875002-d1d0cf377fde.avif";

export default function About() {
  return (
    <section className="py-20 px-6 bg-gray-50 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* ---------- Hero Image ---------- */}
        <div className="mb-12">
          <img
            src={heroImg}
            alt="Company presentation"
            className="w-full h-72 object-cover rounded-xl shadow"
          />
        </div>

        {/* ---------- Page Title ---------- */}
        <h2 className="text-4xl font-extrabold text-center mb-12">
          About Us
        </h2>

        {/* ---------- Company History ---------- */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">
            Company History & Background
          </h3>
          <p className="text-lg leading-relaxed">
            Founded with the aim of building durable and sustainable infrastructure,
            our company has grown into a trusted name in the construction industry.
            With decades of combined experience, we have delivered projects that
            reflect quality, precision, and innovation. From residential to
            industrial developments, our focus has always been to meet the highest
            standards while creating value for our clients and communities.
          </p>
        </div>

        {/* ---------- Vision ---------- */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">Vision</h3>
          <p className="text-lg">
            Sustainable & strong infrastructure for future generations.
          </p>
        </div>

        {/* ---------- Mission ---------- */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">Mission</h3>
          <p className="text-lg">
            Delivering quality construction and trimix flooring with commitment
            and innovation, while ensuring every project meets the highest
            standards of safety, efficiency, and sustainability.
          </p>
        </div>

        {/* ---------- Leadership / Team ---------- */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center mb-10">
            Leadership / Team Introduction
          </h3>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition">
              <img
                src={team1}
                alt="Dr. A. Sharma"
                className="w-28 h-28 mx-auto mb-4 rounded-full object-cover"
              />
              <h4 className="text-xl font-bold">Dr. A. Sharma</h4>
              <p className="text-sm text-gray-600">Chief Geophysicist</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition">
              <img
                src={team2}
                alt="R. Verma"
                className="w-28 h-28 mx-auto mb-4 rounded-full object-cover"
              />
              <h4 className="text-xl font-bold">R. Verma</h4>
              <p className="text-sm text-gray-600">Head of Engineering</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition">
              <img
                src={team3}
                alt="S. Kulkarni"
                className="w-28 h-28 mx-auto mb-4 rounded-full object-cover"
              />
              <h4 className="text-xl font-bold">S. Kulkarni</h4>
              <p className="text-sm text-gray-600">Sustainability Specialist</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
