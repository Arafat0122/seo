import React from "react";

const SectionHeading = ({ mainText, highlightText }) => {
  return (
    <h2 className="text-3xl md:text-4xl 2xl:text-[50px] leading-tight pt-[20px] pb-[10px] lg:leading-[60px] lg:pt-[30px] lg:pb-[30px]  text-white">
      {mainText}{" "} <br />
      <span className="opacity-70">{highlightText}</span>
    </h2>

    
  );
};

export default SectionHeading;
