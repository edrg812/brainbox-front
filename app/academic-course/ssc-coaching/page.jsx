import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
export default function SSCPage() {
  return (
    <>
    <Navbar />
    <div className="py-16 px-4">
      {/* Header */}
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">SSC Coaching</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Comprehensive coaching for class 9–10 students. Build strong foundations
          in science, math, and language to excel in exams.
        </p>
      </header>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto mt-10">
        <img
          src="https://images.unsplash.com/photo-1581092334967-27b2d1dfb9d4"
          className="w-full rounded-xl shadow"
          alt="SSC Coaching"
        />
      </div>

      {/* Subjects Covered */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Subjects Covered</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Mathematics – Algebra, Geometry, Trigonometry",
            "Physics – Mechanics, Heat, Light, Electricity",
            "Chemistry – Fundamentals, Reactions, Organic Chemistry",
            "Biology – Plant, Human, Genetics, Ecology",
            "Bangla – Grammar, Literature, Writing",
            "English – Grammar, Reading, Writing, Comprehension",
            "ICT – Basic Computing Skills",
            "Social Science – History, Geography, Civics",
          ].map((subject, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm hover:shadow duration-200"
            >
              ✓ {subject}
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
              title: "Module 1: Mathematics",
              details:
                "Algebra, Geometry, Trigonometry, Probability, and exam-oriented problem solving.",
            },
            {
              title: "Module 2: Science",
              details:
                "Physics, Chemistry, Biology with practical examples, experiments, and problem-solving.",
            },
            {
              title: "Module 3: Language Skills",
              details:
                "Bangla & English – Grammar, Reading, Writing, Comprehension, and essay practice.",
            },
            {
              title: "Module 4: ICT Basics",
              details:
                "Computer fundamentals, MS Office, basic programming concepts, and digital literacy.",
            },
            {
              title: "Module 5: Social Science",
              details:
                "History, Geography, Civics to improve general knowledge and understanding.",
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

      {/* Projects / Practice */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Practice & Projects</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Mathematics problem sets & mock exams",
            "Physics & Chemistry lab experiments",
            "Biology diagram practice and quizzes",
            "Essay & comprehension writing exercises",
            "ICT mini projects and coding basics",
            "Social Science assignments and maps",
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

      {/* Career / Future Opportunities */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Future Pathways</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Strong foundation for HSC courses",
            "Preparation for scholarship exams",
            "Enhanced analytical & problem-solving skills",
            "Competitive exam readiness",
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
        <h2 className="text-3xl font-bold">Start SSC Coaching Today</h2>
        <p className="text-gray-600 mt-3">
          Join our SSC Coaching program and strengthen your foundation for higher studies.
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
