import { motion } from "framer-motion"
import { useState } from "react"

export default function Contact() {
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form Submitted!")
    setSuccess(true)

    // 3 sec baad success message hide
    setTimeout(() => {
      setSuccess(false)
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 bg-gray-950 text-white relative">
      <div className="max-w-5xl mx-auto px-6 text-center">
        
        {/* Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          Get in Touch ✨
        </motion.h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Have an idea, project, or just want to say hi? Fill the form below and I’ll get back to you as soon as possible 🚀
        </p>

        {/* Contact Form */}
        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mt-10 bg-gray-900 rounded-2xl shadow-lg p-8 space-y-6 max-w-2xl mx-auto"
          onSubmit={handleSubmit}
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="p-4 rounded-xl bg-gray-800 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none w-full"
              required
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="p-4 rounded-xl bg-gray-800 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none w-full"
              required
            />
          </div>

          <textarea 
            rows="5" 
            placeholder="Your Message" 
            className="p-4 rounded-xl bg-gray-800 border border-gray-700 focus:border-pink-500 focus:ring-2 focus:ring-pink-500 outline-none w-full"
            required
          ></textarea>

          <button 
            type="submit"
            className="w-full py-4 rounded-xl font-semibold text-lg shadow-md 
              bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition duration-300"
          >
            Send Message 🚀
          </button>
        </motion.form>
      </div>

      {/* ✅ Success Toast */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-green-400 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-lg font-medium"
        >
          ✅ Message Sent Successfully!
        </motion.div>
      )}
    </section>
  )
}
