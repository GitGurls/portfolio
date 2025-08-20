import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Search & Rescue (SAR) Dashboard",
    desc: "A complete SIH-level rescue operations dashboard with telemetry, simulation, scenarios, and mission reporting.",
    tech: ["React", "Vite", "TailwindCSS", "CesiumJS", "Framer Motion"],
    github: "https://github.com/GitGurls/my-sih-project",
    demo: "#", // yaha live link daalna jab deploy ho
  },
  {
    title: "LockDown – Password Generator",
    desc: "Stylish and secure password generator with custom length, toggle options, copy to clipboard, and dark/light mode.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/GitGurls/-LockDown-",
    demo: "https://securemint.netlify.app/",
  },
  {
    title: "AmazifyClone – Amazon Clone",
    desc: "Responsive Amazon homepage clone with product listing, cart system, and mock checkout process.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/GitGurls/AmazifyClone",
    demo: "https://quickmarketclone.netlify.app/",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white px-6 py-16">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🚀 My Projects
        </motion.h2>
        <motion.p
          className="text-gray-400 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          A collection of my best works showcasing web development skills
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col justify-between border border-gray-700 hover:shadow-2xl hover:scale-105 transition-all"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div>
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-xs px-3 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between mt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg hover:bg-gray-700 transition"
                >
                  <Github size={18} /> Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:opacity-90 transition"
                >
                  <ExternalLink size={18} /> Live
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
