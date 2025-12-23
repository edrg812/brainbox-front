"use client";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
import React from "react";

export default function AboutPage() {
  return (
    <>
    <Navbar />
    <div className="about-container">
      <section className="hero">
        <h1>About Brainbox Learning and IT Center</h1>
        <p>
          Trusted coaching center for SSC, HSC, Admission, IELTS, and Spoken
          English. We focus on quality education to build a strong academic and
          professional future for our students.
        </p>
      </section>

      <section className="content">
        <div className="card">
          <h2>Who We Are</h2>
          <p>
            Brainbox Learning and IT Center is a modern coaching institute based
            in Savar, Dhaka. We are committed to helping students achieve
            excellence in academics and communication skills through structured
            courses, experienced instructors, and a student-friendly learning
            environment.
          </p>
        </div>

        <div className="card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide affordable, high-quality education that
            empowers students to succeed in board exams, university admissions,
            and international opportunities. We believe every student has
            potential — our role is to guide and unlock it.
          </p>
        </div>

        <div className="card">
          <h2>Why Choose Brainbox</h2>
          <ul>
            <li>✔ Experienced and dedicated teachers</li>
            <li>✔ Special care for SSC & HSC students</li>
            <li>✔ Result-oriented admission preparation</li>
            <li>✔ Practical IELTS & Spoken English training</li>
            <li>✔ Friendly environment and regular assessments</li>
          </ul>
        </div>

        <div className="card">
          <h2>Our Courses</h2>
          <ul className="two-col">
            <li>SSC Coaching</li>
            <li>HSC Coaching</li>
            <li>Admission Preparation</li>
            <li>IELTS Preparation</li>
            <li>Spoken English</li>
          </ul>
        </div>
      </section>

      <section className="contact">
        <h2>Contact Information</h2>
        <p>📞 +8801521579545</p>
        <p>
          📍 Dogor Mora Baiton Mosque Road, Dogor Mora, Savar, Dhaka, Bangladesh
        </p>
        <p>📧 hello@brainboxedu.com</p>
        <p>🕒 Sat – Thu: 8:00 AM – 9:00 PM</p>
      </section>

      <style jsx>{`
        .about-container {
          font-family: Arial, Helvetica, sans-serif;
          color: #222;
          line-height: 1.6;
        }

        .hero {
          background: #0f172a;
          color: #fff;
          padding: 60px 20px;
          text-align: center;
        }

        .hero h1 {
          font-size: 36px;
          margin-bottom: 15px;
        }

        .hero p {
          max-width: 800px;
          margin: 0 auto;
          font-size: 18px;
          opacity: 0.95;
        }

        .content {
          max-width: 1100px;
          margin: 40px auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }

        .card {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 24px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }

        .card h2 {
          margin-bottom: 12px;
          color: #0f172a;
          font-size: 22px;
        }

        .card ul {
          padding-left: 18px;
        }

        .card li {
          margin-bottom: 8px;
        }

        .two-col {
          columns: 2;
        }

        .contact {
          background: #f8fafc;
          padding: 40px 20px;
          text-align: center;
          border-top: 1px solid #e5e7eb;
        }

        .contact h2 {
          margin-bottom: 16px;
          font-size: 26px;
          color: #0f172a;
        }

        .contact p {
          margin: 6px 0;
          font-size: 16px;
        }

        @media (max-width: 600px) {
          .hero h1 {
            font-size: 28px;
          }

          .hero p {
            font-size: 16px;
          }

          .two-col {
            columns: 1;
          }
        }
      `}</style>
    </div>
    
    </>
  );
}
