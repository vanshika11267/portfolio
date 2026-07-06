import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-violet-400">
          Vanshika Raj
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a href="#home" className="hover:text-violet-400">Home</a></li>
          <li><a href="#about" className="hover:text-violet-400">About</a></li>
          <li><a href="#skills" className="hover:text-violet-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-violet-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-violet-400">Contact</a></li>
        </ul>

        <div className="flex gap-4 text-xl">
          <FaGithub className="cursor-pointer hover:text-violet-400" />
          <FaLinkedin className="cursor-pointer hover:text-violet-400" />
        </div>

      </div>
    </nav>
  );
}

export default Navbar;