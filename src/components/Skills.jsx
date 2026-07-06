import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-5xl text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-5xl text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs className="text-5xl text-yellow-400" /> },
    { name: "React", icon: <FaReact className="text-5xl text-cyan-400" /> },
        { name: "node.js", icon: <FaNodeJs className="text-5xl text-cyan-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-5xl text-sky-400" /> },
    { name: "GitHub", icon: <FaGithub className="text-5xl text-white" /> },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          My Skills
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Technologies I use to build modern web applications.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center hover:-translate-y-2 hover:border-violet-500 transition duration-300"
            >
              <div className="flex justify-center mb-5">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;