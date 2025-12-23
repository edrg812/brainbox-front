export default function Hero() {
  return (
    <section className="py-20 bg-blue-600 text-white text-center">
      <h1 className="text-4xl font-bold">
        Transform Your Future With Our Coaching Center
      </h1>
      <p className="text-lg mt-4">
        SSC, HSC, Admission, IELTS & Spoken English Courses
      </p>

      <div className="mt-6 space-x-4">
        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg">
          <a href="/enroll">Enroll Now</a>
        </button>
        <button className="px-6 py-3 border border-white text-white rounded-lg">
          View Courses
        </button>
      </div>
    </section>
  );
}
