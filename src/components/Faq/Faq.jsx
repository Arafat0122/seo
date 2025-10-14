import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import Badge from "../Shared/Badge/Badge";

const faqData = [
  {
    question: "What do I need to get started?",
    answer:
      "To get started, simply share your project details and goals with us. We'll guide you through the process and provide the tools and support needed to bring your vision to life.",
  },
  {
    question: "What kind of customization is available?",
    answer:
      "We offer full customization options, including layout changes, color schemes, typography, and content sections to align with your brand. ",
  },
  {
    question: "How easy is it to edit for beginners?",
    answer:
      "Our platform is designed with beginners in mind, offering an intuitive drag-and-drop interface that makes editing simple and straightforward. No coding skills required—just customize and go!",
  },
  {
    question: "Let me know more about moneyback guarantee?",
    answer:
      "Our money-back guarantee ensures peace of mind by offering a full refund if you’re not satisfied with the final product within a specified time frame.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "No, you don’t need to know how to code. Our platform offers intuitive tools and templates that allow you to create and manage your website with ease.",
  },
  {
    question: "What will I get after purchasing the template?",
    answer:
      "After purchasing the template, you'll receive a fully customizable, ready-to-use design with all necessary files and documentation.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
   
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
   <div className="px-6">
     <div className="max-w-5xl mx-auto pt-[40px] md:pt-[80px] py-10 lg:py-[100px] gap-[40px]">      
      <div className="flex flex-col items-center justify-center w-full mb-8 text-center lg:mb-16">
        <Badge text="FAQ" />
        <h2 className="pt-5 mb-2 text-3xl font-semibold text-white lg:mb-4 lg:text-5xl">
          Frequently Asked Questions
        </h2>
        <p className="max-w-2xl text-lg font-medium text-gray-300 lg:mb-6">
          Have questions? Our FAQ section has you covered with quick answers to
          the most common inquiries.
        </p>
      </div>     
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 h-fit">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`text-left transition border border-white/10 rounded-xl bg-white/5 h-fit ${
              openIndex === index ? "shadow-[0_0_15px_#6366F1]/40" : ""
            }`}
          >
            <button
              onClick={() => toggleFaq(index)}
              className="flex items-center justify-between w-full px-4 py-4 text-white lg:px-6 lg:py-6"
            >
              <span className="text-lg font-semibold text-left">
                {item.question}
              </span>
              {openIndex === index ? (
                <X className="w-5 h-5 text-blue-500 transition-transform duration-300 rotate-90" />
              ) : (
                <Plus className="w-5 h-5 text-gray-400 transition-transform duration-300" />
              )}
            </button>

            <div
              className={`grid transition-all duration-500 ease-in-out ${
                openIndex === index
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-gray-300 lg:px-6 lg:pb-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
   </div>
  );
};

export default Faq;
