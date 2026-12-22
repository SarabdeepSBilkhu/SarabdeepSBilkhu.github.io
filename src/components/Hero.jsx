import { FiUser, FiMail, FiMessageSquare, FiX, FiDownload, FiArrowRight } from "react-icons/fi";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";

const Hero = () => {
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const openContactForm = () => setContactFormOpen(true);

  const closeContactForm = () => {
    setContactFormOpen(false);
    setFormData({ name: "", email: "", message: "" });
    setSubmitStatus(null);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/manbqgje", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    }
    setIsSubmitting(false);
    setTimeout(() => setSubmitStatus(null), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-16">
      <ScrollReveal>
        <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Software Developer · Jalandhar, India</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-100 leading-[1.1] max-w-3xl mb-6">
          Building reliable, practical software.
        </h1>

        <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mb-10">
          I develop functional applications across frontend interfaces, backend systems,
          and software architecture. My focus is on structured code, performance, and
          usability to create maintainable solutions for real-world problems.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={openContactForm}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors"
          >
            <FiMail className="w-4 h-4" />
            Contact Me
            <FiArrowRight className="w-4 h-4" />
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-700 text-zinc-200 text-sm font-medium hover:border-zinc-500 hover:bg-zinc-900 transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            View Resume
          </a>
        </div>
      </ScrollReveal>

      <AnimatePresence>
        {contactFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={closeContactForm}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-[#121418] border border-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-6 text-zinc-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between mb-6 items-center">
                <h2 className="text-xl font-semibold text-zinc-100">
                  Get in Touch
                </h2>
                <button
                  type="button"
                  onClick={closeContactForm}
                  aria-label="Close modal"
                  className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
                <div className="flex items-center gap-3 border-b border-zinc-800 focus-within:border-zinc-500 transition-colors pb-1">
                  <FiUser className="text-zinc-500 shrink-0" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="flex-1 bg-transparent outline-none py-2 text-zinc-100 placeholder-zinc-500"
                  />
                </div>

                <div className="flex items-center gap-3 border-b border-zinc-800 focus-within:border-zinc-500 transition-colors pb-1">
                  <FiMail className="text-zinc-500 shrink-0" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="flex-1 bg-transparent outline-none py-2 text-zinc-100 placeholder-zinc-500"
                  />
                </div>

                <div className="flex items-start gap-3 border-b border-zinc-800 focus-within:border-zinc-500 transition-colors pb-1">
                  <FiMessageSquare className="text-zinc-500 mt-2.5 shrink-0" />
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Your Message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="flex-1 bg-transparent outline-none py-2 text-zinc-100 placeholder-zinc-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className={`mt-2 w-full py-2.5 rounded-lg font-medium bg-zinc-100 text-zinc-950 hover:bg-white transition-colors ${
                    isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                  }`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>

                {submitStatus === "success" && (
                  <div className="text-center p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                    <p className="text-emerald-400 text-sm">Message sent successfully!</p>
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="text-center p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                    <p className="text-red-400 text-sm">Failed to send message. Please try again later.</p>
                  </div>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Hero;
