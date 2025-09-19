import React, { useState } from "react";

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Blog Article Components
  const TrimixArticle = () => (
    <ArticleLayout
      title="Why Trimix Flooring is Best for Industries"
      content={
        <>
          <p>
            Trimix flooring is a vacuum dewatering concrete technique that ensures high
            strength, durability, and a dust-free finish, making it ideal for industrial
            floors in factories, warehouses, and loading bays.
          </p>
          <p className="mt-3">
            Benefits include high compressive strength, reduced maintenance, and
            long-term surface stability even under heavy loads.
          </p>
        </>
      }
    />
  );

  const ProjectUpdates = () => (
    <ArticleLayout
      title="News & Project Progress Updates"
      content={
        <>
          <p>
            We’re actively working on multiple infrastructure projects. Here's a quick look:
          </p>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>Highway Construction – 60% complete</li>
            <li>Water Supply Network – Serving 50,000+ households</li>
            <li>Upcoming Metro Expansion and Smart City Planning</li>
          </ul>
        </>
      }
    />
  );

  const PrecastConstruction = () => (
    <ArticleLayout
      title="Benefits of Precast Construction in Modern Infrastructure"
      content={
        <>
          <p>
            Precast construction improves speed, quality, and cost-efficiency. Pre-manufactured
            components like beams, slabs, and columns are produced in controlled environments
            and assembled on-site, reducing delays and material waste.
          </p>
          <p className="mt-3">
            This method also ensures high structural precision and enhances worker safety
            on-site.
          </p>
        </>
      }
    />
  );

  const SafetyPractices = () => (
    <ArticleLayout
      title="Top Safety Practices on Construction Sites"
      content={
        <>
          <p>
            We follow strict safety protocols across all our sites, including daily safety
            briefings, proper PPE enforcement, hazard marking, and regular audits.
          </p>
          <p className="mt-3">
            Worker training and compliance with ISO and OSHA standards ensure a safe and
            productive environment.
          </p>
        </>
      }
    />
  );

  const TechInMonitoring = () => (
    <ArticleLayout
      title="How We Use Technology in Project Monitoring"
      content={
        <>
          <p>
            We integrate digital tools like drones, BIM (Building Information Modeling),
            and cloud dashboards to track progress, quality, and issues in real time.
          </p>
          <p className="mt-3">
            These technologies help reduce delays, optimize resource usage, and keep
            stakeholders updated throughout the project lifecycle.
          </p>
        </>
      }
    />
  );

  // Shared layout for all articles
  const ArticleLayout = ({ title, content }) => (
    <div className="text-left max-w-4xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-4">{title}</h1>
      <div className="text-gray-700 text-lg space-y-4">{content}</div>
      <button
        onClick={() => setSelectedArticle(null)}
        className="mt-6 inline-block text-sky-600 underline"
      >
        ← Back to Blog List
      </button>
    </div>
  );

  // Blog List Preview Cards
  const BlogList = () => (
    <>
      <h3 className="text-3xl font-bold mb-6 text-center">Blog</h3>
      <p className="text-center mb-10 text-lg text-gray-700">
        Explore articles on our technologies, progress, and innovations.
      </p>

      <div className="max-w-3xl mx-auto text-left space-y-6">
        <Card
          title="Why Trimix Flooring is Best for Industries"
          onClick={() => setSelectedArticle("trimix")}
          description="Discover the advantages of Trimix flooring in industrial environments..."
        />
        <Card
          title="News & Project Progress Updates"
          onClick={() => setSelectedArticle("updates")}
          description="Latest updates on infrastructure development and project milestones..."
        />
        <Card
          title="Benefits of Precast Construction in Modern Infrastructure"
          onClick={() => setSelectedArticle("precast")}
          description="Learn how precast systems help us build faster and more efficiently..."
        />
        <Card
          title="Top Safety Practices on Construction Sites"
          onClick={() => setSelectedArticle("safety")}
          description="Read about the measures we take to ensure safety at every site..."
        />
        <Card
          title="How We Use Technology in Project Monitoring"
          onClick={() => setSelectedArticle("tech")}
          description="Explore how drones, dashboards, and digital tools optimize our work..."
        />
      </div>
    </>
  );

  const Card = ({ title, description, onClick }) => (
    <div
      onClick={onClick}
      className="bg-white shadow-md p-6 rounded-lg hover:shadow-lg transition cursor-pointer"
    >
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <section className="py-16 px-6 bg-gray-50 text-gray-800 min-h-screen">
      {selectedArticle === "trimix" ? (
        <TrimixArticle />
      ) : selectedArticle === "updates" ? (
        <ProjectUpdates />
      ) : selectedArticle === "precast" ? (
        <PrecastConstruction />
      ) : selectedArticle === "safety" ? (
        <SafetyPractices />
      ) : selectedArticle === "tech" ? (
        <TechInMonitoring />
      ) : (
        <BlogList />
      )}
    </section>
  );
}
