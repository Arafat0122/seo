import { Star } from "lucide-react";
import React from "react";
import Badge from "../Shared/Badge/Badge";

const About = () => {
  return (
    <section className="relative  text-white py-[60px] lg:py-[120px] px-6">
     
      <div className="relative max-w-6xl mx-auto text-center">
        <div className="flex-col hidden space-y-3 lg:flex ">
          <span className="bg-blue-600 px-3 py-1 rounded-full text-sm rotate-12 absolute top-[18%] left-[]">
            Podcast Editing
          </span>
          <span className="bg-blue-600 px-3 py-1 rounded-full text-sm -rotate-12 absolute top-[30%] left-[]">
            Ad Creatives & VSL
          </span>
          <span className="bg-blue-600 px-3 py-1 rounded-full text-sm -rotate-12 absolute top-[18%] right-0">
            Short Form Content
          </span>
          <span className="bg-blue-600 px-3 py-1 rounded-full text-sm rotate-12 absolute top-[33%] right-[5%]">
            Youtube Videos
          </span>
        </div>

       
        <div className="flex justify-center pb-5 lg:pb-10">
          <Badge text="About" />
        </div>
        <h2 className="text-3xl md:text-5xl font-semibold max-w-3xl leading-tight lg:leading-[55px] mx-auto">
          Tired of boring video content that don’t stand out? It’s time to
          upgrade <span className="text-gray-400">the game with us!</span>
        </h2>

        
        <div className="grid overflow-hidden relative max-w-xl grid-cols-1 gap-10 py-5 mx-auto mt-10 lg:mt-20 text-center md:grid-cols-3  border border-white/10 bg-gradient-to-t form-[#090909] via-[#090909] to-white/5 rounded-xl">
          <div
            className="absolute top-0 left-0 w-full h-[2px] 
          bg-gradient-to-r from-transparent/30 via-blue-600 to-transparent/30 z-10"
          />
          <div className="absolute left-0 w-full h-20 rounded-full -top-16 bg-primary blur-xl"></div>

          <div>
            <p className="text-4xl font-semibold">200+</p>
            <p className="pt-2 text-lg text-gray-400">Videos Delivered</p>
          </div>
          <div className="z-10">
            <p className="text-4xl font-semibold">300+</p>
            <p className="pt-2 text-lg text-gray-400">Creators Served</p>
          </div>
          <div>
            <p className="text-4xl font-semibold">50M</p>
            <p className="pt-2 text-lg text-gray-400">Total Views</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
