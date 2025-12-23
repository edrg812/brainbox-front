// const courses = [
//   { name: "Full Stack Web Development", desc: "Learn frontend + backend and build real-world projects" },
//   { name: "Machine Learning", desc: "Learn AI, ML algorithms, data processing & model training" },
//   { name: "Digital Marketing", desc: "Master SEO, Facebook ads, Google ads, and branding" },
//   { name: "Cyber Security", desc: "Learn ethical hacking, penetration testing, and network security" },
//   { name: "Backend Development", desc: "Dive deep into APIs, databases, and server-side engineering" },
//   { name: "Blockchain & DApp Development", desc: "Build decentralized apps using Solidity, Web3 & smart contracts" },
// ];

// export default function ProfessionalCourses() {
//   return (
//     <section className="py-20 bg-gray-50">
//       <h2 className="text-4xl text-center font-extrabold">Our Professional Courses</h2>
//       <p className="text-center text-gray-600 mt-2 text-lg">
//         Choose the perfect course for your career growth
//       </p>

//       <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-14 px-4">
//         {courses.map((c, i) => (
//           <div
//             key={i}
//             className="p-6 bg-white border rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
//           >
//             <h3 className="text-2xl font-semibold text-gray-800">{c.name}</h3>
//             <p className="text-gray-600 mt-3">{c.desc}</p>

//             <button className="mt-6 w-full py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
//               View Details
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }





import { link } from "fs";
import Link from "next/link";

const courses = [
  { 
    name: "Full Stack Web Development", 
    desc: "Learn frontend + backend and build real-world projects",
    link: "/course/fullstack" 
  },
  { name: "Machine Learning", desc: "Learn AI, ML algorithms, data processing & model training",
    link: "/course/machinelearning"
   },
  { name: "Digital Marketing", desc: "Master SEO, Facebook ads, Google ads, and branding",
    link: "/course/digital"
   },
  { name: "Cyber Security", desc: "Learn ethical hacking, penetration testing, and network security",
    link: "/course/cyber"
   },
  { name: "Backend Development", desc: "Dive deep into APIs, databases, and server-side engineering",
    link: "/course/backend"
   },
  { name: "Blockchain & DApp Development", desc: "Build decentralized apps using Solidity, Web3 & smart contracts", link: "/course/blockchain" },
];

export default function ProfessionalCourses() {
  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-4xl text-center font-extrabold">Our Professional Courses</h2>
      <p className="text-center text-gray-600 mt-2 text-lg">
        Choose the perfect course for your career growth
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-14 px-4">
        {courses.map((c, i) => (
          <div
            key={i}
            className="p-6 bg-white border rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-gray-800">{c.name}</h3>
            <p className="text-gray-600 mt-3">{c.desc}</p>

            {/* If link exists → show button, else no link */}
            {c.link ? (
              <Link href={c.link}>
                <button className="mt-6 w-full py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
                  View Details
                </button>
              </Link>
            ) : (
              <button className="mt-6 w-full py-2 bg-gray-400 text-white rounded-xl cursor-not-allowed">
                Coming Soon
              </button>
            )}

          </div>
        ))}
      </div>
    </section>
  );
}
