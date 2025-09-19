import React from "react";
import Testimonials from "../components/Testimonials";

// Import the images from the assets folder
import officeImage from "../assets/office.jpg";
import teamImage from "../assets/team.webp";

export default function Client() {
  return (
    <section className="p-8 space-y-12">
      {/* ✅ Testimonials Section (What Our Clients Say) */}
      <Testimonials />

     

        <div className="bg-white p-6 rounded-xl shadow-lg text-center">
          <h3 className="text-xl font-semibold mb-2">Head Office</h3>
          <p className="text-gray-700">
            Vatavruksha Infra Pvt. Ltd. <br />
            123 Business Park, Pune, Maharashtra, India
          </p>
          <p className="text-gray-700 mt-2">
            <strong>Phone:</strong> +91 98765 43210 <br />
            <strong>Email:</strong> info@vatavrukshainfra.com
          </p>
          <p className="text-gray-600 mt-2">
            Open Monday – Saturday, 9:00 AM to 6:00 PM
          </p>
        </div>
      
    </section>
  );
}
