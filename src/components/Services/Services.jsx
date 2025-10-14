import React from "react";
import { Search, BarChart, Globe, PenTool } from "lucide-react";

const services = [
  {
    icon: <Search className="w-10 h-10 text-blue-400" />,
    title: "SEO Optimization",
    description:
      "Improve your website’s ranking on Google with strategic on-page and off-page SEO techniques.",
  },
  {
    icon: <BarChart className="w-10 h-10 text-blue-400" />,
    title: "Keyword Research",
    description:
      "Find the right keywords that drive traffic and increase your organic visibility effectively.",
  },
  {
    icon: <Globe className="w-10 h-10 text-blue-400" />,
    title: "Technical SEO",
    description:
      "Optimize site speed, structure, and indexing to ensure your website performs at its best.",
  },
  {
    icon: <PenTool className="w-10 h-10 text-blue-400" />,
    title: "Content Marketing",
    description:
      "Craft SEO-friendly content that engages audiences and helps your brand grow online.",
  },
];

const OurServices = () => {
  return (
    <section className="px-6 py-16 text-white bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] sm:py-20">
      <div className="mx-auto text-center max-w-7xl">
        <div className="mb-10 sm:mb-14">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Our <span className="text-blue-400">Services</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-gray-400 sm:text-base">
            We offer a wide range of SEO solutions designed to boost your online visibility,
            attract more visitors, and grow your business sustainably.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 bg-[#111122] rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="flex justify-center mb-5 sm:mb-6">{service.icon}</div>
              <h3 className="mb-3 text-lg font-semibold sm:text-xl">{service.title}</h3>
              <p className="text-sm text-gray-400 sm:text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
