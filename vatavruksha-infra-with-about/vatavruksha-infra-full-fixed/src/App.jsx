import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import Blog from "./pages/Blog";
import Career from "./pages/Career";
import Client from "./pages/Client"; // 👈 added

import ContactForm from "./components/ContactForm";
import AboutForm from "./components/AboutForm";

function App() {
  return (
    <Router>
      <div className="font-montserrat text-gray-800">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <AboutForm />
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/career" element={<Career />} />
          <Route path="/client" element={<Client />} /> {/* 👈 new route */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
