import React from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "../../components/Shared/Button/Button";

const Footer = () => {
  return (
    <footer className="relative w-full pt-16 pb-10 overflow-hidden text-gray-300 border-t border-gray-800 bg-black/90 backdrop-blur-lg lg:pt-20 lg:pb-16">
      
      {/* Optional Background Decoration */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-cyan-900 via-blue-900 to-purple-900 opacity-10"></div>

      <div className="relative z-10 px-6 mx-auto max-w-7xl">
        <div className="flex justify-between gap-8 lg:gap-12">
          
          {/* Logo & Subscribe */}
          <div className="">
            <img
              src="https://digitalcrafted.netlify.app/DigitalCrafted_Logo_HR_Dark.png"
              className="w-[200px] lg:w-[250px]"
              alt="Logo"
            />
            <p className="pt-5 text-gray-400">Made by CodesRaft Agency 💙</p>

            <div className="flex items-center gap-2 px-2 py-1 mt-5 border border-gray-700 w-fit bg-black/30 rounded-xl backdrop-blur-md">
              <input
                type="email"
                className="flex-1 h-10 px-4 text-gray-200 placeholder-gray-400 bg-transparent rounded-md focus:outline-none"
                placeholder="Enter your email..."
              />
              <Button icon={ArrowUpRight} className="">
                Subscribe
              </Button>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h6 className="text-lg font-bold text-white">Pages</h6>
            <div className="flex flex-col pt-4 space-y-2">
              <a href="/" className="transition-colors hover:text-cyan-400">Home</a>
              <a href="/about" className="transition-colors hover:text-cyan-400">About</a>
              <a href="/portfolio" className="transition-colors hover:text-cyan-400">Portfolio</a>
              <a href="/contact" className="transition-colors hover:text-cyan-400">Contact</a>
              <a href="/faq" className="transition-colors hover:text-cyan-400">FAQ</a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h6 className="text-lg font-bold text-white">Social</h6>
            <div className="flex flex-col pt-4 space-y-2">
              <a href="#" className="transition-colors hover:text-cyan-400">Twitter (X)</a>
              <a href="#" className="transition-colors hover:text-cyan-400">Instagram</a>
              <a href="#" className="transition-colors hover:text-cyan-400">YouTube</a>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between pt-6 mt-10 border-t border-gray-800 lg:mt-16 lg:pt-8 lg:flex-row">
          <p className="text-gray-400">© 2025 CodesRaft Agency</p>
          <div className="flex gap-6 mt-4 lg:mt-0">
            <a href="#" className="transition-colors hover:text-cyan-400">Terms & Conditions</a>
            <a href="#" className="transition-colors hover:text-cyan-400">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
