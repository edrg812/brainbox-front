import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
import React from "react";
export default function BackendDevelopmentPage() {
  return (
    <>
    <Navbar />
    <div className="py-16 px-4">
      {/* Header */}
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">Backend Development</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Dive deep into APIs, databases, authentication, server-side engineering,
          and build powerful backend systems that scale.
        </p>
      </header>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto mt-10">
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
          className="w-full rounded-xl shadow"
          alt="Backend Development"
        />
      </div>

      {/* What You Will Learn */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">What You Will Learn</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "REST API Development",
            "GraphQL API Development",
            "Authentication & Authorization (JWT, OAuth2)",
            "Microservices Architecture",
            "Database Design & SQL",
            "NoSQL Databases (MongoDB, Redis)",
            "Server-Side Rendering",
            "Caching & Performance Optimization",
            "Message Queues (RabbitMQ, Kafka)",
            "Docker & Containerization",
            "Scalable Backend Architecture",
            "Testing & Debugging (Jest, Postman)",
          ].map((item, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm hover:shadow duration-200"
            >
              ✓ {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Course Modules */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Course Modules</h2>

        <div className="space-y-6">
          {[
            {
              title: "Module 1: Backend Fundamentals",
              details:
                "Understand how servers work, HTTP fundamentals, client-server architecture, and API basics.",
            },
            {
              title: "Module 2: Mastering Databases",
              details:
                "Learn SQL (PostgreSQL / MySQL) and NoSQL (MongoDB), relationships, indexing & query optimization.",
            },
            {
              title: "Module 3: Building RESTful APIs",
              details:
                "Design and develop APIs with Node.js, Express.js, or NestJS following best practices.",
            },
            {
              title: "Module 4: Authentication & Security",
              details:
                "Implement JWT, OAuth, password hashing, rate limiting, and secure backend designs.",
            },
            {
              title: "Module 5: Scalable Architecture",
              details:
                "Learn microservices, message queues, load balancing, and distributed systems.",
            },
            {
              title: "Module 6: DevOps for Backend Developers",
              details:
                "Docker, CI/CD pipelines, environment management, and cloud deployment.",
            },
            {
              title: "Module 7: Testing & Debugging",
              details:
                "Unit tests, integration tests, API testing with Postman, Jest, and proper error handling.",
            },
          ].map((m, i) => (
            <div
              key={i}
              className="p-6 border rounded-lg shadow-sm hover:shadow-md duration-200"
            >
              <h3 className="text-xl font-semibold">{m.title}</h3>
              <p className="text-gray-600 mt-2">{m.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Projects You Will Build</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Complete REST API for an E-commerce Platform",
            "User Authentication & Role-Based Access System",
            "Real-Time Chat Backend with WebSockets",
            "Microservices-based Payment System",
            "Blog API with Pagination, Search & Comments",
            "Task Manager with JWT Auth",
            "Load-balanced scalable backend system",
          ].map((project, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm hover:shadow duration-200"
            >
              • {project}
            </li>
          ))}
        </ul>
      </section>

      {/* Career Opportunities */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Career Opportunities</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Backend Developer",
            "Node.js Developer",
            "NestJS Developer",
            "API Developer",
            "Cloud Backend Engineer",
            "Database Administrator",
            "DevOps Engineer",
            "Microservices Architect",
          ].map((career, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm hover:shadow duration-200"
            >
              ✓ {career}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto text-center mt-20">
        <h2 className="text-3xl font-bold">Become a Backend Engineer</h2>
        <p className="text-gray-600 mt-3">
          Learn to build powerful, scalable backends and APIs used by millions.
        </p>
        <button className="mt-6 px-8 py-3 bg-blue-600 text-white text-lg rounded">
          <a href="/enroll">Enroll Now</a>
        </button>
      </section>
    </div>
    <Footer />
    </>
  );
}
