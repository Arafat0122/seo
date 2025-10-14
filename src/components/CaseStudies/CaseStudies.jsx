import React from "react";
import { ArrowUpRight, Play } from "lucide-react";
import Button from "../Shared/Button/Button";

const CaseStudies = () => {
  return (
    <div className="text-white pt-[60px] lg:pb-[80px] px-4 r  ">
      <div className="max-w-5xl p-8 mx-auto border rounded-xl border-white/10">
        <div>
          <h2 className="text-2xl font-medium !leading-tight md:text-4xl max-w-3xl">
            <span className="opacity-50">“With just 5,000 subscribers,</span>{" "}
            Spencer now generates $350K per month"
          </h2>

          
          <div className="flex flex-wrap items-center justify-between gap-8 mt-6">
            <div className="flex items-center gap-3 mt-6">
              <img
                src="/Harun.png "
                alt="Founder"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-medium">Harun or Rashid</p>
                <p className="text-sm text-gray-400">Founder</p>
              </div>
            </div>
            <Button icon={ArrowUpRight}>Book A Call </Button>
          </div>

         
          <div className="flex flex-wrap ">
            <div className="flex items-end flex-1 gap-6 mt-10">
              <div>
                <p className="text-xl font-bold ">250%</p>
                <p className="text-sm text-gray-400">Revenue Growth</p>
                <div className="h-48 w-16 bg-[#8B5CF6] rounded-xl mt-6 shadow-[0_0_25px_#6366F1]"></div>
              </div>
              <div>
                <p className="mt-2 text-xl font-bold">200%</p>
                <p className="text-sm text-gray-400">Saved on Ads</p>
                <div className="h-36 w-16 bg-[#6366F1] rounded-xl mt-6 shadow-[0_0_25px_#6366F1]"></div>
              </div>
            </div>
            <div className="relative mt-10 lg:ml-10 lg:flex-1">
              <div className="overflow-hidden border shadow-lg rounded-2xl border-white/10">
                <video
                  src="/RecentEdit.mp4"
                  controls
                  className="w-full h-auto"
                ></video>
              </div>
             
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Play size={50} className="text-white opacity-70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;
