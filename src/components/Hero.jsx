// import { motion } from "framer-motion";

// export default function Hero() {
//   return (
//     <section
//       id="hero"
//       className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-gray-950 via-gray-900 to-black relative overflow-hidden"
//     >
//       {/* Background Glow */}
//       <div className="absolute inset-0 bg-gradient-to-r from-purple-700/20 via-pink-600/10 to-blue-600/20 blur-3xl"></div>

//       {/* Content */}
//       <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
//       >
//         Hi, I'm <span className="text-white">Soni Gupta</span>
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.5, duration: 1 }}
//         className="mt-6 text-lg md:text-2xl text-gray-300 max-w-2xl"
//       >
//         A passionate <span className="text-purple-400">Full Stack Developer</span> 
//         building modern & impactful web applications 🚀
//       </motion.p>

//       {/* CTA Buttons */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 1, duration: 1 }}
//         className="mt-10 flex gap-6"
//       >
//         <a
//           href="#projects"
//           className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
//         >
//           View Projects
//         </a>
//         <a
//           href="#contact"
//           className="px-6 py-3 rounded-2xl border border-purple-500 text-purple-400 font-semibold hover:bg-purple-500/20 transition-colors"
//         >
//           Contact Me
//         </a>
//       </motion.div>
//     </section>
//   );
// }


import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-gray-950 via-gray-900 to-black relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-700/20 via-pink-600/10 to-blue-600/20 blur-3xl pointer-events-none -z-10"></div>

      {/* Content */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
      >
        Hi, I'm <span className="text-white">Soni Gupta</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-6 text-lg md:text-2xl text-gray-300 max-w-2xl"
      >
        A passionate <span className="text-purple-400">Full Stack Developer</span> 
        building modern & impactful web applications 🚀
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-10 flex gap-6"
      >
        {/* View Projects Button */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("projects")
              .scrollIntoView({ behavior: "smooth" });
          }}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          View Projects
        </a>

        {/* Contact Me Button */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("contact")
              .scrollIntoView({ behavior: "smooth" });
          }}
          className="px-6 py-3 rounded-2xl border border-purple-500 text-purple-400 font-semibold hover:bg-purple-500/20 transition-colors"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
