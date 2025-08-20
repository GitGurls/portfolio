// src/components/Footer.jsx
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { MdEmail } from "react-icons/md"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Left Side - Copyright */}
        <p className="text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} Soni Gupta. All rights reserved.
        </p>

        {/* Right Side - Social Links */}
        <div className="flex space-x-6 text-xl">
          <a 
            href="https://github.com/GitGurls" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-300"
          >
            <FaGithub />
          </a>
          <a 
            href="https://www.linkedin.com/in/soni-gupta-54b075329" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors duration-300"
          >
            <FaLinkedin />
          </a>
          <a 
            href="mailto:starsindo3761@gmail.com" 
            className="hover:text-red-400 transition-colors duration-300"
          >
            <MdEmail />
          </a>
        </div>
      </div>
    </footer>
  )
}
