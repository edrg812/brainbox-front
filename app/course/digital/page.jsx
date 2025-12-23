import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
export default function DigitalMarketingPage() {
  return (
    <>
    <Navbar />
    <div className="py-16 px-4">
      {/* Header */}
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">Digital Marketing</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Master modern digital marketing — SEO, social media ads, content
          marketing, email campaigns, brand strategy, and analytics. Learn how
          to promote businesses effectively and get real results.
        </p>
      </header>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto mt-10">
        <img
          src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44"
          className="w-full rounded-xl shadow"
          alt="Digital Marketing"
        />
      </div>

      {/* What You Will Learn */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">What You Will Learn</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "SEO (Search Engine Optimization)",
            "Google Ads & PPC Campaigns",
            "Facebook & Instagram Ads",
            "Social Media Management & Growth",
            "Email Marketing & Automation",
            "Content Marketing Strategy",
            "Branding & Online Reputation",
            "Analytics, Tracking & Reports",
            "Conversion Optimization & Funnels",
            "E-commerce Marketing",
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
              title: "Module 1: Digital Marketing Basics",
              details:
                "Understand marketing foundations, customer psychology, and how online marketing works.",
            },
            {
              title: "Module 2: SEO Mastery",
              details:
                "Learn keyword research, on-page SEO, backlink building, and ranking strategies.",
            },
            {
              title: "Module 3: Social Media Marketing",
              details:
                "Facebook, Instagram, TikTok growth, running ads, retargeting, analytics.",
            },
            {
              title: "Module 4: Google Ads & PPC",
              details:
                "Run successful search ads, display ads, shopping ads, optimize ad spend.",
            },
            {
              title: "Module 5: Content & Email Marketing",
              details:
                "Create high-converting content, build email lists, automation funnels.",
            },
            {
              title: "Module 6: Analytics & Conversion Optimization",
              details:
                "Google Analytics, heatmaps, funnels, A/B testing, improving conversions.",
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
        <h2 className="text-3xl font-bold mb-6">Projects You Will Work On</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "SEO optimization for a real business website",
            "Facebook & Instagram ad campaign setup",
            "Google Search Ads campaign",
            "Content calendar for a brand",
            "Email automation sequence setup",
            "Website analytics and reporting dashboard",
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
            "Digital Marketing Specialist",
            "SEO Expert",
            "Social Media Manager",
            "Google Ads Specialist",
            "Content Strategist",
            "Marketing Analyst",
            "E-commerce Marketer",
            "Freelance Digital Marketer",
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
        <h2 className="text-3xl font-bold">Start Learning Digital Marketing</h2>
        <p className="text-gray-600 mt-3">
          Become a certified digital marketer and help businesses grow online.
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
