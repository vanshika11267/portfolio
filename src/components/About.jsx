function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-900 text-white flex items-center px-6 py-20"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-3xl bg-gradient-to-r from-violet-600 to-blue-500 p-1 shadow-2xl">
            <div className="w-full h-full rounded-3xl bg-slate-800 flex items-center justify-center text-8xl">
              👩‍💻
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div>

          <h4 className="text-violet-400 text-lg font-semibold">
            ABOUT ME
          </h4>

          <h2 className="text-5xl font-bold mt-3">
            Frontend Developer
          </h2>

          <p className="text-gray-300 leading-8 mt-6">
            Hi, I'm <span className="text-violet-400 font-semibold">Vanshika Raj</span>.
            I love building responsive, modern and user-friendly web
            applications using React, JavaScript and Tailwind CSS.
            I enjoy learning new technologies and creating beautiful UI.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-8">

            <div>
              <h3 className="font-semibold text-violet-400">
                Education
              </h3>

              <p className="text-gray-300">
                B.Tech Student
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-violet-400">
                Location
              </h3>

              <p className="text-gray-300">
                Bihar, India
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-violet-400">
                Email
              </h3>

              <p className="text-gray-300">
                guptabrinda661@gmail.com
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-violet-400">
                Experience
              </h3>

              <p className="text-gray-300">
                Frontend Projects
              </p>
            </div>

          </div>

          <button className="mt-10 bg-violet-600 hover:bg-violet-700 px-8 py-3 rounded-xl transition">
            Download Resume
          </button>

        </div>

      </div>
    </section>
  );
}

export default About;