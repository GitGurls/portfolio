import { motion } from "framer-motion";
import { GraduationCap, Code, Rocket } from "lucide-react";

export default function Timeline() {
  const milestones = [
    {
      year: "2024",
      title: "Started B.Tech CSE",
      description: "Began my journey in Computer Science, explored C++ and problem-solving basics.",
      icon: <GraduationCap className="w-6 h-6 text-purple-400" />
    },
    {
      year: "2024",
      title: "Hackathons & Projects",
      description: "Participated in hackathons and built small projects like Notes App, Weather Dashboard.",
      icon: <Code className="w-6 h-6 text-pink-400" />
    },
    {
      year: "2025",
      title: "Full-Stack Focus",
      description: "Learning MERN stack deeply and improving DSA in C++. Building advanced projects on GitHub.",
      icon: <Rocket className="w-6 h-6 text-blue-400" />
    }
  ];

  return (
    <section id="timeline" className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
        >
          My Journey
        </motion.h2>

        <div className="relative border-l border-gray-700 pl-6">
          {milestones.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-12 ml-4"
            >
              <div className="absolute -left-10 flex items-center justify-center w-10 h-10 bg-[#1a1a1a] border border-gray-700 rounded-full">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold">{item.year} – {item.title}</h3>
              <p className="text-gray-400 mt-2">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
