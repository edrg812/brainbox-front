import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";

export default function HSCCoachingPage() {
  return (
    <>
    <Navbar />
    <div className="bg-gray-50 min-h-screen py-16 px-4">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">
          HSC Coaching
        </h1>
        <p className="mt-4 text-xl text-gray-700">
          For class 11–12 students — Master all subjects with structured lessons, notes, and exams.
        </p>
      </div>

      {/* Banner Section */}
      <div className="max-w-5xl mx-auto mt-12">
        <div className="bg-white shadow-md rounded-2xl p-8 border">
          <h2 className="text-3xl font-bold text-gray-800">Why Choose Our HSC Coaching?</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Our HSC program is designed to help students achieve top grades in Board Exams.
            We follow an updated syllabus, provide expert teachers, and conduct regular model tests.
          </p>

          <ul className="mt-6 space-y-4 text-gray-700">
            <li>✔ Complete coverage of Physics, Chemistry, Math, Biology & English</li>
            <li>✔ Weekly quizzes + monthly model tests</li>
            <li>✔ Visual explanations + real exam-style questions</li>
            <li>✔ Special board preparation bootcamp</li>
            <li>✔ Individual doubt clearing sessions</li>
          </ul>
        </div>
      </div>

      {/* Curriculum Section */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-4xl font-bold text-gray-800 text-center">Course Curriculum</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Science Group</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Physics (1st & 2nd Paper)</li>
              <li>• Chemistry (1st & 2nd Paper)</li>
              <li>• Higher Math</li>
              <li>• Biology (1st & 2nd Paper)</li>
              <li>• ICT</li>
            </ul>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Business Studies</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Accounting</li>
              <li>• Finance & Banking</li>
              <li>• Business Organization & Management</li>
              <li>• Economics</li>
              <li>• ICT</li>
            </ul>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Humanities</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Civics & Good Governance</li>
              <li>• History of Bangladesh & World Civilization</li>
              <li>• Sociology</li>
              <li>• Economics</li>
              <li>• ICT</li>
            </ul>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">English + Extra</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• English Grammar</li>
              <li>• English Writing Skills</li>
              <li>• Paragraph, Summary & Letter</li>
              <li>• Listening + Speaking Practice</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-4xl mx-auto text-center mt-20">
        <h2 className="text-3xl font-bold text-gray-900">Ready to Join?</h2>
        <p className="text-gray-600 mt-3">Become a top scorer with our structured HSC program.</p>

        <button className="mt-6 px-10 py-3 bg-blue-600 text-white text-lg rounded-xl hover:bg-blue-700 transition">
          <a href="/enroll">Enroll Now</a>
        </button>
      </div>
    </div>
    <Footer />
    </>
  );
}
