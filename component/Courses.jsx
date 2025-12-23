import Link from "next/link";

const courses = [
  { name: "Pre Schooling", desc: "For class 0-2 students", slug: "pre-schooling" },
  { name: "Primary school ",desc: "For class 3-8 students", slug: "primary-school" },
  { name: "Pre Schooling", desc: "For class 0-2 students", slug: "pre-schooling" },
  { name: "SSC Coaching", desc: "For class 9–10 students", slug: "ssc-coaching" },
  { name: "HSC Coaching", desc: "For class 11–12 students", slug: "hsc-coaching" },
  { name: "Admission Prep", desc: "University & Medical", slug: "admission-prep" },
  { name: "IELTS", desc: "British Council Certified Trainers", slug: "ielts" },
  { name: "Spoken English", desc: "Improve fluency & confidence", slug: "spoken-english" },
];

export default function Courses() {
  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-4xl text-center font-extrabold">Our Academic Courses</h2>
      <p className="text-center text-gray-600 mt-2 text-lg">
        Choose the perfect course for your academic or skill growth
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-14 px-4">
        {courses.map((c, i) => (
          <div
            key={i}
            className="p-6 bg-white border rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-gray-800">{c.name}</h3>
            <p className="text-gray-600 mt-3">{c.desc}</p>

            <Link href={`/academic-course/${c.slug}`}>
              <button className="mt-6 w-full py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
