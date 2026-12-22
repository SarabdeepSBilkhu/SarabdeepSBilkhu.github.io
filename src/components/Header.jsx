import { AnimatePresence, motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMenu, FiX, FiTwitter } from "react-icons/fi";
import { useState, useEffect } from "react";

const navItems = [
  { name: "Home", path: "#home", id: "home" },
  { name: "About", path: "#about", id: "about" },
  { name: "Projects", path: "#projects", id: "projects" },
  { name: "Skills", path: "#skills", id: "skills" },
  { name: "Contact", path: "#contact", id: "contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -35% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (e, path) => {
    e.preventDefault();
    const element = document.querySelector(path);
    if (element) {
      const offsetTop = element.offsetTop;
      window.scrollTo({
        top: offsetTop - 72,
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`z-50 sticky top-0 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-[#0b0c0e]/90 backdrop-blur-md border-zinc-800/80"
          : "bg-[#0b0c0e]/70 backdrop-blur-sm border-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="text-base sm:text-lg font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors"
        >
          Sarabdeep Singh Bilkhu
        </a>

        <nav className="hidden md:flex items-center space-x-7">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              onClick={(e) => handleNavClick(e, item.path)}
              className={`text-sm transition-colors duration-150 ${
                activeSection === item.id
                  ? "text-zinc-100 font-medium"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-2">
          <a
            href="https://github.com/SarabdeepSBilkhu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 hover:text-zinc-100 transition-colors p-2 rounded-md hover:bg-zinc-800/60"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/sarabdeep-singh-bilkhu/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 hover:text-zinc-100 transition-colors p-2 rounded-md hover:bg-zinc-800/60"
          >
            <FiLinkedin className="w-4 h-4" />
          </a>
          <a
            href="https://x.com/s_bilkhu_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="text-zinc-400 hover:text-zinc-100 transition-colors p-2 rounded-md hover:bg-zinc-800/60"
          >
            <FiTwitter className="w-4 h-4" />
          </a>
        </div>

        <button
          className="md:hidden text-zinc-200 focus:outline-none p-2 rounded-md hover:bg-zinc-800/60"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0b0c0e] border-b border-zinc-800 overflow-hidden"
          >
            <nav className="flex flex-col space-y-1 px-6 py-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={`py-2.5 px-3 rounded-md text-sm transition-colors ${
                    activeSection === item.id
                      ? "bg-zinc-800/80 text-zinc-100 font-medium"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="px-6 py-3 border-t border-zinc-800 flex items-center space-x-3">
              <a
                href="https://github.com/SarabdeepSBilkhu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-zinc-400 hover:text-zinc-100 p-2 rounded-md hover:bg-zinc-800/60"
              >
                <FiGithub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sarabdeep-singh-bilkhu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-zinc-400 hover:text-zinc-100 p-2 rounded-md hover:bg-zinc-800/60"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/s_bilkhu_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="text-zinc-400 hover:text-zinc-100 p-2 rounded-md hover:bg-zinc-800/60"
              >
                <FiTwitter className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;