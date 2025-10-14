import React from "react";
import { FacebookIcon, Star } from "lucide-react";

const testimonials = [
  {
    name: "John Smith",
    role: "CEO",
    company: "Innovate Solutions",
    feedback:
      "They not only delivered a top-notch website but also provided strategic insights that helped us improve our overall digital presence.",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Emily Davis",
    role: "Product Manager",
    company: "Nexus Digital",
    feedback:
      "The team understood our complex requirements and provided a user-friendly, high-performing website that stands out in the market.",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    name: "David Lee",
    role: "Founder",
    company: "GreenLeaf Enterprises",
    feedback:
      "Their innovative solutions helped streamline our operations, and the website design and development is both functional and visually stunning.",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    name: "Mark Thompson",
    role: "Creative Director",
    company: "PixelWorks Studio",
    feedback:
      "We were blown away by the creative approach and attention to detail. The team took our ideas and turned them into stunning websites.",
    avatar: "https://i.pravatar.cc/150?img=4",
  },
  {
    name: "Brian Clark",
    role: "Team Lead",
    company: "Mandro Designs",
    feedback:
      "They delivered a customized solution that addressed all of our business needs. The website is sleek, functional, and improved our customer experience.",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "Daniel Carter",
    role: "Founder",
    company: "Fusion Studios",
    feedback:
      "The team’s dedication and attention to detail are unmatched. They delivered a beautifully designed website that perfectly reflects our brand.",
    avatar: "https://i.pravatar.cc/150?img=6",
  },
];

const Testimonial = () => {
  return (
    <section className="px-6 py-16 text-white bg-gradient-to-b from-black via-[#0A0A2A] to-[#02010A] md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center max-w-3xl mx-auto mb-12 text-center">
          <span className="px-4 py-1 text-base font-semibold text-blue-400 rounded-full bg-blue-600/30">
            Testimonial
          </span>
          <h2 className="mt-4 mb-4 text-3xl font-bold md:text-5xl">
            Customer Reviews About <br className="hidden sm:block" />
            Our Work, Usability and Design.
          </h2>
          <p className="max-w-2xl text-gray-300">
            Hear what our clients have to say about working with us — real
            results, genuine feedback, and measurable impact.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative p-6 transition-all duration-300 border rounded-2xl bg-[#111126]/60 border-white/10 shadow-lg hover:shadow-blue-500/50 hover:scale-[1.03]"
            >
              <div className="flex items-start justify-between mb-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 border-2 border-blue-600 rounded-full"
                />
                <a
                  href="#"
                  className="text-gray-400 transition hover:text-blue-400"
                >
                  <FacebookIcon className="w-5 h-5 md:h-6 md:w-6" />
                </a>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    size={16}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <p className="mb-6 text-sm italic leading-relaxed text-gray-300 md:text-base">
                “{t.feedback}”
              </p>

              <div className="pt-4 border-t border-white/20">
                <p className="font-semibold text-white">
                  {t.name}{" "}
                  <span className="text-gray-400">· {t.role}</span>
                </p>
                <p className="text-sm text-gray-400">{t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
