import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
export default function CyberSecurityPage() {
  return (
    <>
    <Navbar />
    <div className="py-16 px-4">
      {/* Header */}
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">Cyber Security</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Learn ethical hacking, penetration testing, digital forensics, and network security.
          Build real-world skills and become a certified cyber security professional.
        </p>
      </header>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto mt-10">
        <img
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
          className="w-full rounded-xl shadow"
          alt="Cyber Security"
        />
      </div>

      {/* What You Will Learn */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">What You Will Learn</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Ethical Hacking & Bug Hunting",
            "Penetration Testing (Web, Network, Mobile)",
            "Linux fundamentals for hacking",
            "Nmap, Wireshark & BurpSuite Mastery",
            "Network Security & Firewalls",
            "OWASP Top 10 Vulnerabilities",
            "Metasploit Framework",
            "Digital Forensics & Incident Response",
            "Social Engineering Techniques",
            "Wireless Network Hacking",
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
              title: "Module 1: Cyber Security Fundamentals",
              details:
                "Introduction to security layers, threat landscape, and professional cyber tools.",
            },
            {
              title: "Module 2: Networking & Linux for Hackers",
              details:
                "Master networking protocols, Linux OS, Bash commands, and security tools.",
            },
            {
              title: "Module 3: Ethical Hacking Methodology",
              details:
                "Reconnaissance, scanning, exploitation, maintaining access, covering tracks.",
            },
            {
              title: "Module 4: Penetration Testing",
              details:
                "Web app pentesting, API hacking, OWASP Top 10, and real-world vulnerability discovery.",
            },
            {
              title: "Module 5: Tools & Frameworks",
              details:
                "Hands-on practice with Nmap, BurpSuite, Metasploit, Hydra, SQLmap & more.",
            },
            {
              title: "Module 6: Web, Network & Wireless Hacking",
              details:
                "Practical exploitation of networks, routers, wireless devices & web servers.",
            },
            {
              title: "Module 7: Digital Forensics & Incident Response",
              details:
                "Recover evidence, trace attacks, and handle real cyber incidents.",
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
            "Complete penetration test of a vulnerable web application",
            "Network scanning and exploitation lab",
            "Wireless hacking & password cracking project",
            "SQL injection attack and prevention system",
            "Social engineering and phishing simulation",
            "Incident response case study",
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
            "Ethical Hacker",
            "Penetration Tester",
            "Cyber Security Analyst",
            "SOC Analyst",
            "Bug Bounty Hunter",
            "Network Security Engineer",
            "Digital Forensics Specialist",
            "Security Consultant",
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
        <h2 className="text-3xl font-bold">Start Your Cyber Security Journey</h2>
        <p className="text-gray-600 mt-3">
          Learn ethical hacking and become a highly-paid cyber security professional.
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
