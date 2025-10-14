import React from "react";

const SectionText = ({ children }) => {
  return (
    <p className="text-gray-300 md:text-xl leading-8 max-w-2xl">
      {children}
    </p>
  );
};

export default SectionText;
