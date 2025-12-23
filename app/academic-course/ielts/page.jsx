import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
export default function IELTSPage() {
  return (
    <>
    <Navbar />
    <div className="bg-gray-50 min-h-screen py-16 px-4">
      
      {/* HERO SECTION */}
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">IELTS</h1>
        <p className="mt-4 text-xl text-gray-700">
          British Council Certified Trainers — Master Listening, Reading, Writing & Speaking
        </p>
      </div>

      {/* ABOUT SECTION */}
      <div className="max-w-5xl mx-auto mt-12">
        <div className="bg-white shadow-md rounded-2xl p-8 border">
          <h2 className="text-3xl font-bold text-gray-800">Why Choose Our IELTS Program?</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Our IELTS course is taught by British Council Certified Trainers, ensuring you receive
            the highest quality preparation. We focus on all four modules with real exam strategies,
            mock tests, and personalized feedback.
          </p>

          <ul className="mt-6 space-y-4 text-gray-700">
            <li>✔ British Council Certified Trainers</li>
            <li>✔ Complete coverage of all modules (LRWS)</li>
            <li>✔ Real exam-style practice questions</li>
            <li>✔ Weekly mock tests with band scores</li>
            <li>✔ Speaking practice with expert feedback</li>
            <li>✔ Writing correction service included</li>
          </ul>
        </div>
      </div>

      {/* MODULES SECTION */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-4xl font-bold text-gray-800 text-center">IELTS Modules</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">

          {/* LISTENING */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">🎧 Listening</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• 4-section breakdown with strategy</li>
              <li>• Common traps & how to avoid them</li>
              <li>• British accent training</li>
              <li>• Full-length listening tests</li>
            </ul>
          </div>

          {/* READING */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">📚 Reading</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• True/False/Not Given mastery</li>
              <li>• Time management techniques</li>
              <li>• Skimming-scanning practice</li>
              <li>• Academic + General modules</li>
            </ul>
          </div>

          {/* WRITING */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">✍️ Writing</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Task 1 (Graphs, Charts, Maps)</li>
              <li>• Task 2 (Essays — Band 7+ formula)</li>
              <li>• Grammar & structure training</li>
              <li>• Personalized writing correction</li>
            </ul>
          </div>

          {/* SPEAKING */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">🗣 Speaking</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Mock speaking tests</li>
              <li>• Cue card practice</li>
              <li>• Fluency & pronunciation training</li>
              <li>• One-on-one trainer feedback</li>
            </ul>
          </div>
        </div>
      </div>

      {/* COURSE FEATURES */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center">Special Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">📊 Weekly Band Score Evaluation</h3>
            <p className="text-gray-700 mt-2">
              Check your progress every week and get detailed feedback.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">🎯 Guaranteed Improvement</h3>
            <p className="text-gray-700 mt-2">
              Designed to help you achieve Band 6.5+ or Band 7+.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">👨‍🏫 1-on-1 Speaking Sessions</h3>
            <p className="text-gray-700 mt-2">
              Personalized practice to improve fluency and pronunciation.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">📝 Writing Task Correction</h3>
            <p className="text-gray-700 mt-2">
              Get corrections from certified trainers with band estimation.
            </p>
          </div>

        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto text-center mt-20">
        <h2 className="text-3xl font-bold text-gray-900">Start Your IELTS Journey</h2>
        <p className="text-gray-600 mt-3">
          Get trained by British Council Certified Instructors and achieve your dream score.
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
