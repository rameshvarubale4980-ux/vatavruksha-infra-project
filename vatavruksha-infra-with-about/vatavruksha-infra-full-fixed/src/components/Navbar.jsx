import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-sky-600 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">Vatavruksha Infra</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/career">Career</Link>
        <Link to="/client">Client</Link> 
        

      </div>
    </nav>
  );
}
