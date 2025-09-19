import React from "react";
export default function ContactForm() {
  return (
    <section className="py-16 text-center bg-sky-50">
      <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
      <form className="max-w-md mx-auto space-y-4">
        <input type="text" placeholder="Name" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
        <input type="tel" placeholder="Phone" className="w-full p-2 border rounded" />
        <textarea placeholder="Message" className="w-full p-2 border rounded"></textarea>
        <button className="bg-sky-600 text-white px-6 py-2 rounded">Send</button>
      </form>
    </section>
  );
}
