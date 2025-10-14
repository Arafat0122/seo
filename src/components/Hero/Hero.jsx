import React from "react";
import { ArrowUpRight, Play } from "lucide-react";
import Button from "../Shared/Button/Button";

const Hero = () => {
  return (
    <section className="mt-[30px] md:mt-[60px] pt-[100px] pb-[60px] text-white bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] overflow-hidden">
      <div className="flex  flex-col-reverse items-center justify-between gap-10 p-6 mx-auto rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_0_50px_rgba(0,255,255,0.1)] md:flex-row md:p-10 max-w-7xl">

        <div className="flex flex-col gap-6 text-center md:w-1/2 md:text-left">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-6xl lg:leading-[70px]">
            Boost Your Website Ranking with{" "}
            <span className="text-[#6366F1]">SEO Expertise</span>
          </h1>

          <p className="text-base text-gray-300 sm:text-lg">
            I help businesses grow their online visibility through strategic SEO,
            keyword optimization, and modern content marketing. Let’s improve
            your search performance today!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-4 md:justify-start">
            <Button>
              Get Started <ArrowUpRight className="w-5 h-5 ml-2" />
            </Button>
            <button className="flex items-center gap-2 text-gray-300 transition hover:text-cyan-400">
              <Play className="w-6 h-6 text-cyan-400" /> Watch Demo
            </button>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end md:w-1/2">
          <div className="absolute -left-10 -top-10 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] filter blur-3xl animate-blob"></div>
          <div className="absolute w-56 h-56 rounded-full -right-10 -bottom-10 sm:w-72 sm:h-72 bg-purple-500/10 filter blur-3xl animate-blob animation-delay-2000"></div>

          <div className="relative">
            <img
              src="/hero-img6.png"
              alt="SEO Expert Illustration"
              className="w-full max-w-[400px] sm:max-w-[500px] drop-shadow-[0_0_50px_rgba(0,255,255,0.2)] relative z-10"
            />
            <img
              src="/Rocket.png"
              alt="Rocket"
              className="h-[100px] sm:h-[140px] absolute top-16 sm:top-20 z-20 animate-smoothBounce"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
