"use client";

import React from "react";
import { Star } from "lucide-react";

const Badge = ({ text }) => {
  return (
    <div className="flex items-center justify-center px-1 py-1 text-gray-100 border rounded-full w-fit border-white/10">
      <span>
       <Star className="h-3.5 text-[#2C3FA5] animate-spin-slow" />

      </span>
      <span className="pr-2">{text}</span>
    </div>
  );
};

export default Badge;
