import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "Calculator App",
      description:
        "A modern calculator built with React featuring Dark/Light mode and History.",
      tech: "React • Tailwind CSS • JavaScript",
    },
    {
      title: "AI Resume Builder",
      description:
        "Generate professional resumes with AI and download them as PDF.",
      tech: "React • Gemini API • Tailwind CSS",
    },
    {
      title: "Personal Portfolio",
      description:
        "Responsive portfolio website showcasing projects, skills and certificates.",
      tech: "React • Tailwind CSS",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4">
          My Projects
        </h2>

        <p className="text-center text-gray-400 mb-14">
          Some of the projects I've built while learning frontend development.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-violet-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="h-40 rounded-xl bg-slate-700 flex items-center justify-center text-5xl">
                💻
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {project.description}
              </p>

              <p className="text-violet-400 mt-4">
                {project.tech}
              </p>

              <div className="flex gap-4 mt-6">
                <button className="flex items-center gap-2 bg-violet-600 px-4 py-2 rounded-lg hover:bg-violet-700">
                  <FaGithub />
                  GitHub
                </button>

                <button className="flex items-center gap-2 border border-violet-500 px-4 py-2 rounded-lg hover:bg-violet-600">
                  <FaExternalLinkAlt />
                  Live
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;