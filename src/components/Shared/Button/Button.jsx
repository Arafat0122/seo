import React from "react";

const Button = ({ children, icon: Icon, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center text-lg font-semibold justify-center gap-2 px-6 py-3 bg-[#2C3FA5] text-white rounded-lg hover:bg-[#1f2d88] transition ${className}`}
    >
      
      {children}
      {Icon && <Icon className="w-6 h-6 p-1 rounded-full bg-white/20 " />}
    </button>
  );
};

export default Button;
