import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
export default function AdmissionPrepPage() {
  return (
    <>
    <Navbar />
    <div className="bg-gray-50 min-h-screen py-16 px-4">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">
          Admission Prep
        </h1>
        <p className="mt-4 text-xl text-gray-700">
          University & Medical — Complete preparation for Medical, Engineering, University Admission Tests.
        </p>
      </div>

      {/* Why Choose Section */}
      <div className="max-w-5xl mx-auto mt-12">
        <div className="bg-white shadow-md rounded-2xl p-8 border">
          <h2 className="text-3xl font-bold text-gray-800">Why Choose Our Admission Prep?</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Our Admission Prep program is designed to help students crack university, medical, and engineering
            admission exams with confidence. We follow a highly strategic syllabus, regular tests, and provide
            question banks based on previous years.
          </p>

          <ul className="mt-6 space-y-4 text-gray-700">
            <li>✔ Medical Admission Prep (MBBS/BDS)</li>
            <li>✔ Engineering (BUET, CUET, KUET, RUET)</li>
            <li>✔ General Public University Admission (A, B, C units)</li>
            <li>✔ In-depth Chapter-Wise Lectures</li>
            <li>✔ Weekly Exams + Monthly Mock Exams</li>
            <li>✔ 100% Syllabus Coverage with Smart Techniques</li>
          </ul>
        </div>
      </div>

      {/* Courses / Streams Section */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-4xl font-bold text-gray-800 text-center">Admission Tracks</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {/* Medical */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Medical (MBBS/BDS)</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Biology Deep Dive</li>
              <li>• Chemistry (1st & 2nd Paper)</li>
              <li>• Physics Crash + Advanced</li>
              <li>• English for Admission</li>
              <li>• Special Medical Question Bank</li>
            </ul>
          </div>

          {/* Engineering */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Engineering (BUET & Others)</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Higher Math (Full Syllabus)</li>
              <li>• Physics Problem Solving</li>
              <li>• Chemistry MCQ + Written</li>
              <li>• English + Model Tests</li>
              <li>• 10 Years Solved Question Analysis</li>
            </ul>
          </div>

          {/* Public University */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Public Universities</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• A Unit – Science</li>
              <li>• B Unit – Arts</li>
              <li>• C Unit – Commerce</li>
              <li>• GST + Dhaka University Prep</li>
              <li>• Reading, Math, English Logic</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Additional Features */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center">Special Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">📘 Updated Question Bank</h3>
            <p className="text-gray-700 mt-2">
              Includes previous years’ questions with explanations.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">📊 Regular Mock Tests</h3>
            <p className="text-gray-700 mt-2">
              Weekly and monthly tests to track progress.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">🎯 Target-Based Preparation</h3>
            <p className="text-gray-700 mt-2">
              Strategy-based learning for Medical, Engineering & University.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">👨‍🏫 Expert Faculty</h3>
            <p className="text-gray-700 mt-2">
              Experienced teachers from top universities and coaching backgrounds.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto text-center mt-20">
        <h2 className="text-3xl font-bold text-gray-900">Start Your Admission Journey</h2>
        <p className="text-gray-600 mt-3">
          Get the best preparation to secure your position in your dream institution.
        </p>

        <button className="mt-6 px-10 py-3 bg-blue-600 text-white text-lg rounded-xl hover:bg-blue-700 transition">
          <a href="/enroll">Enroll Now</a>
        </button>
      </div>
    </div>
    <Footer />
    </>
  );
}


