import React from "react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Mr. Patil",
      role: "Real Estate Developer",
      feedback:
        "The Vatavruksha Infra team delivered our project on time with outstanding quality. Truly professional and dependable!",
      img: "https://i.pravatar.cc/100?img=60",  
    },
    {
      name: "Mr. Joshi",
      role: "Home Owner",
      feedback:
        "Their Trimix Flooring work transformed our house beautifully. Excellent craftsmanship and friendly service!",
      img: "https://i.pravatar.cc/100?img=53",
    },
    {
      name: "Mr. Deshmukh",
      role: "Business Owner",
      feedback:
        "They managed the commercial project so efficiently. Completed within budget and beyond expectations!",
      img: "https://i.pravatar.cc/100?img=54",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
          What Our Clients Say
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2 bg-white border border-gray-200 flex flex-col items-center"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-20 h-20 rounded-full mb-4 border-4 border-sky-200 shadow-md"
              />
              <p className="italic text-lg mb-4 text-gray-700 text-center">
                “{t.feedback}”
              </p>
              <h4 className="font-bold text-xl text-sky-600">{t.name}</h4>
              <span className="text-sm text-gray-500">{t.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
