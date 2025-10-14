import React from "react";
import { CheckCircle } from "lucide-react";

const processData = [
  {
    title: "Discovery and Consultation",
    desc: "We begin by understanding your business, goals, and unique challenges through in-depth consultations.",
  },
  {
    title: "Strategic Planning",
    desc: "Our team develops a customized digital strategy tailored to your objectives, ensuring every step aligns with your vision.",
  },
  {
    title: "Implementation and Execution",
    desc: "Bringing the plan to life, we execute strategies with precision, leveraging cutting-edge tools and technologies.",
  },
  {
    title: "Continuous Optimization",
    desc: "We monitor and analyze performance metrics, making data-driven adjustments to optimize your digital presence continually.",
  },
  {
    title: "Reporting and Insights",
    desc: "Receive comprehensive reports detailing the impact of our efforts and gain valuable insights for future growth.",
  },
  {
    title: "Client Collaboration",
    desc: "Throughout the process, we prioritize transparent communication, ensuring your input shapes every phase of our work.",
  },
];

const Process = () => {
  return (
    <section className="px-6 py-16 bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] text-white md:px-10 lg:px-20">
      <div className="grid items-center grid-cols-1 gap-12 mx-auto max-w-7xl md:grid-cols-2">
        <div className="relative flex justify-center md:justify-start">
          <div className="p-2 lg:p-8 rounded-3xl bg-[#1B1B2F]/60 backdrop-blur-md shadow-lg max-w-sm sm:max-w-md md:max-w-full">
            <img
              src="/process1-2.png"
              alt="Laptop Process"
              className="w-full rounded-xl"
            />
          </div>

          <img
            src="/rocket1-1.png"
            alt="Rocket"
            className="absolute left-0 w-16 md:-top-24 md:w-auto animate-smoothBounce"
          />
          <img
            src="/process1-1.png"
            alt="Floating Device"
            className="absolute right-0 w-24 -bottom-20 lg:-bottom-52 md:w-auto animate-floatX"
          />
        </div>

        <div>
          <span className="px-4 py-1 text-base font-semibold text-blue-400 rounded-full bg-blue-600/30">
            Our Process
          </span>

          <h2 className="mt-4 mb-8 text-3xl font-bold leading-tight lg:text-5xl">
            Turning Visions into Digital Excellence
          </h2>

          <div className="space-y-5">
            {processData.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#111126]/50 shadow-md hover:shadow-blue-500/40 transition"
              >
                <div className="flex-shrink-0">
                  <div className="p-2 rounded-full bg-blue-600/20">
                    <CheckCircle className="w-5 h-5 text-blue-400" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold md:text-xl">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-gray-300 md:text-base">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
