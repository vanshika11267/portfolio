import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-4">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-10">
          Let's connect and build something amazing together.
        </p>

        <div className="flex justify-center gap-8 text-3xl mb-10">

          <a href="mailto:yourmail@gmail.com" className="hover:text-violet-400">
            <FaEnvelope />
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-violet-400"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-violet-400"
          >
            <FaLinkedin />
          </a>

        </div>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-slate-800 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-slate-800 outline-none"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-slate-800 outline-none"
          ></textarea>

          <button
            className="bg-violet-600 px-8 py-3 rounded-xl hover:bg-violet-700"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;