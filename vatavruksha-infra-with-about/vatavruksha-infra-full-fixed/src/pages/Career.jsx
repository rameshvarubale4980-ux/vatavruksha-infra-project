import React, { useState } from "react";

export default function Career() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    message: "",
    resume: null, // ✅ Resume field added
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Using FormData to send file + text fields
    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });

    // For now just log to console
    console.log("Submitted Data:", formData);

    alert("Application submitted successfully!");
    // 👉 You can send formDataToSend to backend with fetch/axios POST
  };

  return (
    <section className="py-16 px-6 bg-gray-50 text-gray-800 min-h-screen">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-8">Career Opportunities</h3>
        <p className="text-lg text-gray-700 mb-12">
          Explore our current openings and training programs. We believe in
          building strong teams and providing meaningful growth experiences.
        </p>

        {/* Job Openings */}
        <div className="text-left mb-12">
          <h4 className="text-2xl font-semibold text-sky-600 mb-4">
            🔍 Job Openings
          </h4>
          <ul className="list-disc list-inside text-gray-700 mb-2">
            <li>Site Engineer</li>
            <li>Project Manager</li>
            <li>Quantity Surveyor</li>
            <li>AutoCAD Draftsman</li>
            <li>Procurement & Logistics Executive</li>
          </ul>
          <p className="text-sm text-gray-500">
            *No active job openings at the moment. Please check back or send
            your CV to careers@example.com
          </p>
        </div>

        {/* Internships */}
        <div className="text-left mb-16">
          <h4 className="text-2xl font-semibold text-green-600 mb-4">
            🎓 Internships & Training
          </h4>
          <ul className="list-disc list-inside text-gray-700 mb-2">
            <li>On-site project exposure</li>
            <li>Mentorship from experienced engineers</li>
            <li>Safety & compliance orientation</li>
            <li>Certificate upon successful completion</li>
          </ul>
          <p className="text-sm text-gray-500">
            *Email hr@example.com to apply for internships or use the form below.
          </p>
        </div>

        {/* Application Form */}
        <div className="bg-white shadow-md rounded-lg p-8 text-left">
          <h4 className="text-xl font-semibold mb-6 text-center text-sky-700">
            Apply Now
          </h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">
                Position / Program Interested In{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="position"
                required
                value={formData.position}
                onChange={handleChange}
                placeholder="e.g. Site Engineer / Internship"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Message (Optional)</label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Resume <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                required
                onChange={handleFileChange}
                className="w-full border p-2 text-sm text-gray-700 rounded"
              />
              <p className="text-xs text-gray-400 mt-1">
                Allowed formats: PDF, DOC, DOCX
              </p>
            </div>

            <button
              type="submit"
              className="bg-sky-600 text-white px-6 py-2 rounded-lg hover:bg-sky-700 transition"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
