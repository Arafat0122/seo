import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../../components/Shared/Button/Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const links = [
    { label: "Services", id: "services" },
    { label: "About", id: "about" },

    { label: "Process", id: "process" },
    { label: "Pricing", id: "pricing" },
    { label: "Review", id: "review" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let current = "";
      links.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section) {
          const sectionTop = section.offsetTop - 120;
          const sectionHeight = section.clientHeight;
          if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
          ) {
            current = id;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed left-0 right-0 z-50 px-4 py-2 mx-auto border shadow-lg top-5 sm:px-6 sm:py-3 max-w-7xl backdrop-blur-xl bg-black/50 border-white/10 rounded-2xl">
      <div className="flex items-center justify-between w-full h-16">
        <button
          onClick={() => scrollToSection("hero")}
          className="text-lg font-bold text-white"
        >
          SEO<span className="text-[#6366F1]">Expert</span>
        </button>

        <div className="items-center hidden space-x-8 lg:flex">
          {links.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`transition font-medium ${
                activeSection === id
                  ? "text-[#6366F1] border-b-2 border-[#6366F1] pb-1"
                  : "text-gray-300 hover:text-[#6366F1]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex">
          <Button icon={ArrowUpRight}>Get In Touch</Button>
        </div>

        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.25, ease: "easeOut" },
            }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
            className="flex flex-col items-center py-4 mt-2 space-y-4 border bg-black/80 border-white/10 rounded-xl md:hidden backdrop-blur-xl"
          >
            {links.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`transition font-medium ${
                  activeSection === id
                    ? "text-[#6366F1]"
                    : "text-gray-300 hover:text-[#6366F1]"
                }`}
              >
                {label}
              </button>
            ))}

            <Button icon={ArrowUpRight}>Get In Touch</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
