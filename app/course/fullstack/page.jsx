import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";


export default function FullStackPage() {
  return (
    <>
    <Navbar />
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold">Full Stack Web Development</h1>
          <p className="mt-4 text-xl opacity-90">
            Learn frontend + backend and build real-world production-level projects.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="max-w-5xl mx-auto mt-16 px-6">
        <h2 className="text-3xl font-bold">Course Overview</h2>
        <p className="text-gray-700 mt-4 leading-7 text-lg">
          This course is designed to take you from complete beginner to job-ready full stack developer. 
          You will build real-world applications using modern technologies like React, Node.js/Nest.js, MongoDB, PostgreSQL, 
          and cloud deployment techniques.  
          By the end of this course, you will have multiple production-ready projects to showcase.
        </p>
      </section>

      {/* What You Will Learn */}
      <section className="max-w-5xl mx-auto mt-16 px-6">
        <h2 className="text-3xl font-bold">What You'll Learn</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="p-5 bg-white shadow rounded-xl">
            <h3 className="text-xl font-semibold">Frontend Development</h3>
            <ul className="list-disc ml-6 text-gray-700 mt-3">
              <li>HTML5, CSS3, Bootstrap/Tailwind</li>
              <li>JavaScript (ES6+)</li>
              <li>React.js (Hooks, Router, Context API)</li>
              <li>Responsive UI design</li>
            </ul>
          </div>

          <div className="p-5 bg-white shadow rounded-xl">
            <h3 className="text-xl font-semibold">Backend Development</h3>
            <ul className="list-disc ml-6 text-gray-700 mt-3">
              <li>Node.js / NestJS</li>
              <li>REST APIs & Authentication</li>
              <li>JWT, Password Hashing, RBAC</li>
              <li>API Security Best Practices</li>
            </ul>
          </div>

          <div className="p-5 bg-white shadow rounded-xl">
            <h3 className="text-xl font-semibold">Databases</h3>
            <ul className="list-disc ml-6 text-gray-700 mt-3">
              <li>MongoDB (NoSQL)</li>
              <li>PostgreSQL / MySQL (SQL)</li>
              <li>Prisma ORM</li>
              <li>Database modeling & relations</li>
            </ul>
          </div>

          <div className="p-5 bg-white shadow rounded-xl">
            <h3 className="text-xl font-semibold">DevOps & Deployment</h3>
            <ul className="list-disc ml-6 text-gray-700 mt-3">
              <li>Git & GitHub</li>
              <li>Docker basics</li>
              <li>Deploy to Vercel, Render, Railway</li>
              <li>Environment variables & optimization</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Course Duration */}
      <section className="max-w-5xl mx-auto mt-16 px-6">
        <h2 className="text-3xl font-bold">Course Duration</h2>

        <div className="p-6 bg-white mt-4 shadow rounded-xl">
          <p className="text-lg text-gray-700">
            <strong>Duration:</strong> 6 Months  
          </p>
          <p className="text-lg text-gray-700 mt-2">
            <strong>Classes:</strong> 3 Days per Week  
          </p>
          <p className="text-lg text-gray-700 mt-2">
            <strong>Total Projects:</strong> 10+ practical projects  
          </p>
          <p className="text-lg text-gray-700 mt-2">
            <strong>Final Project:</strong> Full Stack Production Application
          </p>
        </div>
      </section>

      {/* Technologies */}
      <section className="max-w-5xl mx-auto mt-16 px-6">
        <h2 className="text-3xl font-bold">Technologies You'll Master</h2>

        <div className="flex flex-wrap gap-3 mt-5">
          {[
            "HTML5", "CSS3", "JavaScript", "React.js","Nextjs", "Node.js", "Nest.js",
            "Express", "MongoDB", "PostgreSQL", "Prisma", "JWT", "Git","Python","Django",
            "Docker", "Tailwind CSS", "REST API"
          ].map((tech, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-5xl mx-auto mt-16 px-6">
        <h2 className="text-3xl font-bold">Why Choose Our Course?</h2>

        <ul className="list-disc ml-6 mt-4 text-gray-700 text-lg leading-8">
          <li>Project-based learning (real-world applications)</li>
          <li>Industry-level curriculum updated for 2025</li>
          <li>One-on-one mentorship for career guidance</li>
          <li>Resume building + interview preparation</li>
          <li>Premium certificate after completion</li>
        </ul>
      </section>

      {/* Enroll Button */}
      <div className="text-center mt-16">
        <button className="px-10 py-4 bg-blue-600 text-white rounded-xl text-lg font-semibold hover:bg-blue-700 transition">
          <a href="/enroll">Enroll Now</a>
        </button>
      </div>
    </div>
    <Footer />
    </>
  );
}
