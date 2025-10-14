

import React from "react";
import { Star } from "lucide-react";

const AnimatedBadge = ({ text = "Sera UI", icon = <Star className="w-4 h-4 text-yellow-400" />, borderColor = "via-white", className = "" }) => {
  return (
    <div
      className={`rounded-full p-[1px] bg-gradient-to-r from-transparent ${borderColor} to-transparent [background-size:400%_100%] ${className}`}
      style={{ animation: "move-bg 8s linear infinite" }}
    >
      <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-[#0a091e] px-4 py-1.5 text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-transparent">
        {icon}
        <span>{text}</span>
      </div>
    </div>
  );
};

export default function AnimatedBadgeView({ text, icon, borderColor }) {
  const animatedGradientColors = [
    "via-white",
    "via-sky-500",
    "via-emerald-500",
    "via-rose-500",
    "via-amber-500",
    "via-purple-500",
    "via-pink-500",
    "via-teal-500",
    "via-cyan-500",
    "via-indigo-500",
  ];

  return (
    <>
      <style>
        {`
          @keyframes move-bg {
            to {
              background-position: 400% 0;
            }
          }
        `}
      </style>
      <div className="flex flex-wrap justify-center gap-4">
        {animatedGradientColors.map((colorClass, index) => (
          <AnimatedBadge key={index} text={text || "Sera UI"} icon={icon || <Star className="w-4 h-4 text-yellow-400" />} borderColor={borderColor || colorClass} />
        ))}
      </div>
    </>
  );
}
