import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";

export default function Home() {
  

  return (
    <div>
      <Hero />
      <Services />
      <Projects />
      <Testimonials />
      <ContactForm />
    
    </div>
  );
}
