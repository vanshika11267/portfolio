import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from "../profile.jpg";
import { FaReact, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-violet-400 text-lg font-medium">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mt-3">
            Vanshika Raj
          </h1>

          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "React Developer",
              2000,
              "JavaScript Learner",
              2000,
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="text-3xl text-violet-400 font-semibold mt-4 block"
          />

          <p className="text-gray-400 mt-6 leading-8 max-w-xl">
            Passionate Frontend Developer skilled in React, JavaScript,
            HTML, CSS and Tailwind CSS. I enjoy building responsive,
            modern and user-friendly web applications.
          </p>

          <div className="flex gap-5 mt-8">
            <button className="bg-gradient-to-r from-violet-600 to-blue-600 hover:scale-105 transition duration-300 px-6 py-3 rounded-xl font-semibold">
              Download Resume
            </button>

            <button className="border border-violet-500 hover:bg-violet-600 hover:scale-105 transition duration-300 px-6 py-3 rounded-xl">
              Contact Me
            </button>
          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-violet-600 blur-3xl opacity-30 rounded-full animate-pulse"></div>

            {/* Floating Icons */}
            <FaReact className="absolute -top-6 left-1/2 -translate-x-1/2 text-cyan-400 text-5xl animate-bounce" />

            <FaHtml5 className="absolute top-16 -left-8 text-orange-500 text-5xl animate-bounce" />

            <FaCss3Alt className="absolute bottom-16 -right-8 text-blue-500 text-5xl animate-bounce" />

            <FaJs className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-yellow-400 text-5xl animate-bounce" />

            {/* Profile Circle */}
            <div className="relative w-80 h-80 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 p-2 shadow-2xl">
              <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden">
                <img
                  src={profile}
                  alt="Vanshika Raj"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;