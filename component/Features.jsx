const features = [
  { title: "Expert Teachers", desc: "Highly qualified instructors." },
  { title: "Weekly Exams", desc: "Track your improvement every week." },
  { title: "Digital Notes", desc: "Get premium study materials." },
  { title: "Affordable Fees", desc: "Quality education at low cost." },
];

export default function Features() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
        {features.map((f, i) => (
          <div key={i} className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-xl font-semibold">{f.title}</h3>
            <p className="text-gray-600 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
