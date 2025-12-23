import Image from "next/image";
import Hero from "../component/Hero"
import Feature from "../component/Features"
import Courses from "../component/Courses"
import Footer from "../component/Footer"
import Navbar from "../component/Navbar"
import ProffessionalCourses from "../component/ProffesionalCourses"
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero/>
      <Feature />
      <Courses />
      <ProffessionalCourses />
      <Footer />
      
    </>
  );
}
