import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, Link } from "react-router-dom"; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = ["Review", "Work", "Case Study", "Process"];
  const location = useLocation();

  const scrollToFaq = () => {
    const el = document.getElementById("faq");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="">
      <div className="fixed left-0 right-0 z-50 w-full max-w-5xl px-6 py-2 mx-auto bg-white border shadow-md top-5 backdrop-blur-2xl border-white/10 rounded-xl">
        <div className="flex items-center justify-between h-16">
         
          <div className="flex items-center space-x-2">
            <Link to="/">
              <img
                src="https://digitalcrafted.netlify.app/DigitalCrafted_Logo_HR_Dark.png"
                className="w-[190px]"
                alt="logo"
              />
            </Link>

            
            
          </div>

          <div className="items-center hidden space-x-8 md:flex ml-14">
              {links.map((item) => {
                const route =
                  item.toLowerCase() === "home"
                    ? "/"
                    : `/${item.toLowerCase()}`;
                const isActive = location.pathname === route;
                return (
                  <Link
                    key={item}
                    to={route}
                    className={`transition ${
                      isActive ? "text-white" : "text-gray-400"
                    } hover:text-white`}
                  >
                    {item}
                  </Link>
                );
              })}

             
            </div>

         
          <div className="items-center hidden space-x-8 md:flex">
            <Link
              to="/contact"
              className="bg-[#2c3fa5] text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Get A Touch
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

       {/* <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="shadow-lg md:hidden bg-black/90"
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              {links.map((item) => {
                const route =
                  item.toLowerCase() === "home"
                    ? "/"
                    : `/${item.toLowerCase()}`;
                return (
                  <Link
                    key={item}
                    to={route}
                    className="text-left text-gray-200 transition hover:text-white"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </Link>
                );
              })}

              <button
                onClick={scrollToFaq}
                className="text-left text-gray-200 transition cursor-pointer hover:text-white"
              >
                FAQ
              </button>

              <Link
                to="/contact"
                className="w-full px-4 py-2 text-center text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
                onClick={() => setIsOpen(false)}
              >
                Get A Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}

     
     
    </nav>
  );
}
