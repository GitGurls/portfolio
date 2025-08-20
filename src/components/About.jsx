import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#0f0f0f] text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-300 leading-relaxed mb-6">
              I’m a <span className="text-white font-medium">2nd-year B.Tech Computer Science student</span> 
              passionate about building modern, interactive web applications.
              My focus is on <span className="text-white">MERN stack</span>, with special interest in 
              creating smooth, animated, and user-friendly interfaces.
            </p>

            <p className="text-gray-300 leading-relaxed mb-6">
              I actively participate in <span className="text-white">hackathons</span> and coding contests, 
              which helps me sharpen my <span className="text-white">problem-solving</span> and teamwork skills. 
              Apart from that, I’ve built personal projects like a Notes App, Weather Dashboard, and Portfolio website.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Currently, I am improving my <span className="text-white">DSA</span> in C++ 
              while working on <span className="text-white">full-stack projects</span> that I regularly push on GitHub.  
              My goal is to become a <span className="text-white">top-tier software engineer</span> 
              and work with companies like Microsoft, Google, Amazon, or Adobe.
            </p>
          </motion.div>

          {/* Skills Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#1a1a1a] p-8 rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-6 text-purple-400">
              Skills & Tools
            </h3>
            <ul className="grid grid-cols-2 gap-4 text-gray-300">
              <li>✅ C++ / DSA</li>
              <li>✅ JavaScript (ES6+)</li>
              <li>✅ React.js</li>
              <li>✅ Node.js</li>
              <li>✅ Express.js</li>
              <li>✅ MongoDB</li>
              <li>✅ Tailwind CSS</li>
              <li>✅ Git / GitHub</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
