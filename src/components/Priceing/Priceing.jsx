import React from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "../Shared/Button/Button";

const plans = [
  {
    name: "Starter Plan",
    price: "$899",
    per: "/month",
    description: "For growing creators who post 4–6 videos/month",
    features: [
      "Up to 6 Videos/month",
      "Revisions 2 per video",
      "Basic color grading and audio sync",
      "72 hour turnaround",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Pro Plan",
    price: "$1599",
    per: "/month",
    description: "For teams posting 15–20 videos/month with high standards",
    features: [
      "Up to 20 Videos/month",
      "Revisions 5 per video",
      "Advanced color grading & audio sync",
      "48 hour turnaround",
      "Video Call Support",
    ],
    popular: true,
  },
];

const Pricing = () => {
  return (
    <section className="px-6 py-16 bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] text-white md:px-10 lg:px-20">
      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-block px-4 py-1 mb-4 text-base font-semibold text-blue-400 rounded-full bg-blue-600/20">
          Pricing
        </span>

        <h2 className="text-3xl font-bold md:text-5xl">
          Simple Plans for Every Creator
        </h2>

        <p className="max-w-lg mx-auto mt-4 text-base text-gray-300 md:text-lg">
          Choose the plan that fits your goals and scale your content with ease.
        </p>
      </div>

      <div className="grid max-w-5xl grid-cols-1 gap-8 mx-auto mt-14 md:grid-cols-2">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative rounded-2xl p-8 border backdrop-blur-xl transition-all duration-300 
              ${
                plan.popular
                  ? "bg-blue-900/30 border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.3)] scale-[1.02]"
                  : "bg-[#0E0E1A]/60 border-white/10 hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
              }`}
          >
            {plan.popular && (
              <span className="absolute px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-full shadow-md top-4 right-4">
                Popular
              </span>
            )}

            <h3 className="text-2xl font-semibold">{plan.name}</h3>

            <div className="flex items-baseline gap-1 mt-3">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-gray-400">{plan.per}</span>
            </div>

            <p className="mt-2 text-gray-400">{plan.description}</p>

            <div className="mt-6">
              <Button>
                Book A Call <ArrowUpRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="mt-8">
              <h4 className="mb-3 font-semibold text-white/90">
                Features included:
              </h4>
              <ul className="space-y-2 text-gray-300">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-blue-400">✦</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
