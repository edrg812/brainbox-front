// import Navbar from "@/component/Navbar";
// import Footer from "@/component/Footer";

// export default function EnrollPage() {
//   return (
//     <>
//     <Navbar />
//     <div className="bg-gray-50 min-h-screen py-20 px-6">
//       <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10">
//         <h1 className="text-4xl font-extrabold text-center text-gray-800">
//           Enroll Now
//         </h1>
//         <p className="text-center text-gray-600 mt-2 text-lg">
//           Complete the form below to join your desired course
//         </p>

//         <form className="mt-10 space-y-6">
//           {/* Student Name */}
//           <div>
//             <label className="text-gray-700 font-medium">Full Name</label>
//             <input
//               type="text"
//               placeholder="Enter your full name"
//               className="mt-2 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
//             />
//           </div>

//           {/* Phone Number */}
//           <div>
//             <label className="text-gray-700 font-medium">Phone Number</label>
//             <input
//               type="text"
//               placeholder="01XXXXXXXXX"
//               className="mt-2 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="text-gray-700 font-medium">Email Address</label>
//             <input
//               type="email"
//               placeholder="example@gmail.com"
//               className="mt-2 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
//             />
//           </div>

//           {/* Select Course */}
//           <div>
//             <label className="text-gray-700 font-medium">Select Course</label>
//             <select className="mt-2 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600">
//               <option>Select a course</option>
//               <option>Full Stack Web Development</option>
//               <option>Machine Learning</option>
//               <option>Digital Marketing</option>
//               <option>Cyber Security</option>
//               <option>Backend Development</option>
//               <option>Blockchain & DApp Development</option>

//               <option>SSC Coaching</option>
//               <option>HSC Coaching</option>
//               <option>Admission Prep</option>
//               <option>IELTS</option>
//               <option>Spoken English</option>
//             </select>
//           </div>

//           {/* Address */}
//           <div>
//             <label className="text-gray-700 font-medium">Address</label>
//             <input
//               type="text"
//               placeholder="Your full address"
//               className="mt-2 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
//             />
//           </div>

//           {/* Message */}
//           <div>
//             <label className="text-gray-700 font-medium">Message (Optional)</label>
//             <textarea
//               placeholder="Write your message"
//               className="mt-2 w-full border rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-600"
//             ></textarea>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
//           >
//             Submit Enrollment
//           </button>
//         </form>
//       </div>
//     </div>

//     <Footer />
//     </>
//   );
// }
























"use client";

import { useState } from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";

export default function EnrollPage() {
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    course: "",
    address: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await fetch( `${process.env.NEXT_PUBLIC_API_URL}enrolls/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error("Failed to submit enrollment");
      }

      setSuccess("Enrollment submitted successfully!");
      setFormData({
        full_name: "",
        phone: "",
        email: "",
        course: "",
        address: "",
        message: "",
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-50 min-h-screen py-20 px-6">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10">
          <h1 className="text-4xl font-extrabold text-center text-gray-800">
            Enroll Now
          </h1>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">

            <input
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full border rounded-xl px-4 py-3"
              required
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="01XXXXXXXXX"
              className="w-full border rounded-xl px-4 py-3"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border rounded-xl px-4 py-3"
              required
            />

            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3"
              required
            >
              <option value="">Select Course</option>
              <option>Full Stack Web Development</option>
              <option>Machine Learning</option>
              <option>Digital Marketing</option>
              <option>Cyber Security</option>
              <option>Backend Development</option>
              <option>Blockchain & DApp Development</option>
              <option>SSC Coaching</option>
              <option>HSC Coaching</option>
              <option>Admission Prep</option>
              <option>IELTS</option>
              <option>Spoken English</option>
            </select>

            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
              className="w-full border rounded-xl px-4 py-3"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message (optional)"
              className="w-full border rounded-xl px-4 py-3 h-32"
            />

            {success && <p className="text-green-600">{success}</p>}
            {error && <p className="text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl"
            >
              {loading ? "Submitting..." : "Submit Enrollment"}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
