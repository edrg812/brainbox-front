export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + Intro */}
        <div>
          <h2 className="text-xl font-semibold text-white">Brainbox Learning and IT center</h2>
          <p className="text-gray-400 mt-3">
            Trusted coaching center for SSC, HSC, Admission, IELTS, and Spoken English.  
            Quality education for your future.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Courses</a></li>
            <li><a href="#" className="hover:text-white">Schedule</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Courses</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">SSC Coaching</a></li>
            <li><a href="#" className="hover:text-white">HSC Coaching</a></li>
            <li><a href="#" className="hover:text-white">Admission Prep</a></li>
            <li><a href="#" className="hover:text-white">IELTS</a></li>
            <li><a href="#" className="hover:text-white">Spoken English</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2">
            <li>📞 +8801302506314</li>
            <li>📍 Dogor Mora Baiton Mosque RD,Dogor Mora, Savar,Dhaka, Bangladesh</li>
            <li>📧 hello@brainboxedu.com</li>
            <li>🕒 Sat–Thu: 8 AM – 9 PM</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-gray-400">
        © {new Date().getFullYear()} My Coaching Center. All rights reserved.
      </div>
    </footer>
  );
}
