import React from "react";
import { ArrowRight } from "lucide-react";

const Provide = () => {
  return (
    <section className="px-6 py-16 text-white bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] sm:py-20 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <p className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-blue-400 rounded-full bg-blue-600/20 sm:text-base">
          We Best Provide
        </p>

        <h1 className="max-w-4xl mb-10 text-3xl font-bold leading-snug sm:text-4xl lg:text-6xl lg:leading-[70px]">
          Transforming Your Presence: Innovative Digital Marketing with{" "}
          <span className="text-blue-400">SEO</span>, PPC, and More
        </h1>

        <div className="grid items-center grid-cols-1 gap-10 p-6 shadow-2xl mb-14 rounded-2xl bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 md:grid-cols-2 md:p-10">
          <div className="flex flex-col justify-center gap-6 text-center md:text-left">
            <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">
              Improve your website's visibility
            </h2>
            <p className="text-sm text-gray-100 sm:text-base md:text-lg">
              Boost your online visibility and reach a wider audience by implementing
              strategic techniques to optimize your website for top-notch performance
              on search engines.
            </p>
            <button className="flex items-center justify-center gap-2 px-6 py-3 mx-auto mt-4 text-base font-semibold text-blue-700 transition bg-white rounded-full hover:bg-blue-800 hover:text-white md:px-8 md:text-lg w-fit md:mx-0">
              Get Started for Free <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src="https://nextpro-nextjs.vercel.app/images/background/services-bg1-1.png"
              alt="SEO"
              className="w-full max-w-[350px] sm:max-w-[400px] md:max-w-md drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="flex flex-col justify-between p-6 rounded-2xl bg-[#0E0E1A]/60 border border-white/10 hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition duration-300">
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl">
                Amplify Your Reach with Social Media Marketing
              </h3>
              <p className="pt-4 text-sm text-gray-300 sm:text-base">
                Boost your online visibility and reach a wider audience by implementing
                strategic techniques to optimize your website for top-notch performance.
              </p>
            </div>
            <img
              src="/services1-1.png"
              alt="Social Media Marketing"
              className="pt-6 rounded-lg w-full max-h-[400px] object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 rounded-2xl bg-[#0E0E1A]/60 border border-white/10 hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition duration-300">
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl">
                Drive Conversions through Pay-Per-Click Advertising
              </h3>
              <p className="pt-4 text-sm text-gray-300 sm:text-base">
                Maximize your online impact with targeted ads, strategically placed to
                drive relevant traffic and conversions.
              </p>
            </div>
            <img
              src="/services1-2.png"
              alt="Pay-Per-Click Advertising"
              className="pt-6 rounded-lg w-full max-h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Provide;
