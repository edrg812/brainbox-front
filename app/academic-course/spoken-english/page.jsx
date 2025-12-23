import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
export default function SpokenEnglishPage() {
  return (
    <>    <Navbar />
    <div className="bg-gray-50 min-h-screen py-16 px-4">

      {/* HERO SECTION */}
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">Spoken English</h1>
        <p className="mt-4 text-xl text-gray-700">
          Improve fluency & confidence — Master English for daily life, work, study & interviews
        </p>
      </div>

      {/* ABOUT SECTION */}
      <div className="max-w-5xl mx-auto mt-12">
        <div className="bg-white shadow-md rounded-2xl p-8 border">
          <h2 className="text-3xl font-bold text-gray-800">Why Join Our Spoken English Course?</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            This course is designed for students, professionals, job seekers, and anyone 
            who wants to speak English fluently and confidently. We focus on practical 
            communication skills, pronunciation, daily conversation, and building real confidence.
          </p>

          <ul className="mt-6 space-y-4 text-gray-700">
            <li>✔ Improve fluency with daily speaking practice</li>
            <li>✔ Learn correct pronunciation and accent</li>
            <li>✔ Build vocabulary through real-life scenarios</li>
            <li>✔ Practice English for job interviews & public speaking</li>
            <li>✔ Grammar improvement without memorizing rules</li>
            <li>✔ Regular speaking tests & progress tracking</li>
          </ul>
        </div>
      </div>

      {/* MODULES SECTION */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-4xl font-bold text-gray-800 text-center">Course Modules</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">

          {/* DAILY CONVERSATION */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">🗣 Daily Conversation</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Greetings, introducing yourself</li>
              <li>• Shopping, travel & daily situations</li>
              <li>• Asking and answering questions</li>
              <li>• Practical speaking sessions</li>
            </ul>
          </div>

          {/* VOCABULARY BOOST */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">📘 Vocabulary Boost</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• 1000+ useful daily life words</li>
              <li>• Real-life vocabulary practice</li>
              <li>• Phrases & expressions</li>
              <li>• Improve speaking confidence</li>
            </ul>
          </div>

          {/* PRONUNCIATION TRAINING */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">🎤 Pronunciation Training</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Accent and clarity improvement</li>
              <li>• Word stress & tone practice</li>
              <li>• International pronunciation models</li>
              <li>• Fluency-building exercises</li>
            </ul>
          </div>

          {/* GRAMMAR & SPEAKING */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">✍️ Grammar for Speaking</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Easy grammar rules for speaking</li>
              <li>• Avoid common mistakes</li>
              <li>• Tenses in daily conversation</li>
              <li>• Improve speaking accuracy</li>
            </ul>
          </div>

          {/* PUBLIC SPEAKING */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm md:col-span-2">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">🎯 Public Speaking & Confidence</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Speak confidently in front of others</li>
              <li>• Body language and voice control</li>
              <li>• Storytelling skills</li>
              <li>• Group discussions & presentations</li>
            </ul>
          </div>
          
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center">Special Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">👨‍🏫 1-on-1 Speaking Sessions</h3>
            <p className="text-gray-700 mt-2">
              Speak directly with trainers to improve fluency and reduce fear.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">🎧 Real-Life Practice</h3>
            <p className="text-gray-700 mt-2">
              Practice English used in workplaces, travel, meetings, and daily life.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">📊 Weekly Progress Reports</h3>
            <p className="text-gray-700 mt-2">
              Track your improvement every week with detailed feedback.
            </p>
          </div>

          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold">🎥 Interactive Classes</h3>
            <p className="text-gray-700 mt-2">
              Fun activities, group conversations, and real-time speaking games.
            </p>
          </div>

        </div>
      </div>

      {/* CTA SECTION */}
      <div className="max-w-4xl mx-auto text-center mt-20">
        <h2 className="text-3xl font-bold text-gray-900">Start Speaking English With Confidence</h2>
        <p className="text-gray-600 mt-3">
          Join now and begin your journey to fluent, confident English speaking.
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
