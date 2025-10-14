import React from "react";
import { Rocket, Target, Users } from "lucide-react";

const OurStory = () => {
  return (
    <section
      id="about"
      className="px-6 py-16 text-white bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] sm:py-20 md:px-10 lg:px-20"
    >
      <div className="grid items-center grid-cols-1 gap-10 mx-auto max-w-7xl md:grid-cols-2">
        <div className="relative flex justify-center order-2 md:justify-start md:order-1">
          <img
            src="/our-story1-1.png"
            alt="Our Story"
            className="w-full max-w-[400px] sm:max-w-[500px] md:max-w-[550px] drop-shadow-2xl"
          />
        </div>

        <div className="flex flex-col justify-center order-1 gap-6 text-center md:order-2 md:text-left">
          <h2 className="text-3xl font-bold leading-tight md:text-3xl lg:text-5xl lg:leading-[60px]">
            Discover Our Story: Redefine Digital Excellence at NextMarketing.
          </h2>

          <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
            We started our journey with a simple mission — to help businesses build a powerful online presence. Over the years, we’ve worked with clients across industries, delivering measurable SEO results and sustainable digital growth.
          </p>

          <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
            Today, we’re a passionate team focused on innovation, transparency, and long-term success for every client we work with.
          </p>

          <div className="grid grid-cols-1 gap-5 mt-8 md:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            <div className="flex flex-col items-center p-6 bg-[#111122] rounded-2xl shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <Rocket className="w-10 h-10 mb-2 text-blue-400" />
              <h4 className="font-semibold text-white">Founded</h4>
              <p className="text-sm text-gray-400">Since 2021</p>
            </div>

            <div className="flex flex-col items-center p-6 bg-[#111122] rounded-2xl shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <Target className="w-10 h-10 mb-2 text-blue-400" />
              <h4 className="font-semibold text-white">Mission</h4>
              <p className="text-sm text-gray-400">To make every business rank & grow</p>
            </div>

            <div className="flex flex-col items-center p-6 bg-[#111122] rounded-2xl shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <Users className="w-10 h-10 mb-2 text-blue-400" />
              <h4 className="font-semibold text-white">Clients</h4>
              <p className="text-sm text-gray-400">100+ satisfied clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
