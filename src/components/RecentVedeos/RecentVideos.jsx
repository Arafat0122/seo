"use client";
import React, { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import Badge from "../Shared/Badge/Badge";

const CustomVideo = ({ src }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Play / Pause toggle
  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Progress update
  const handleTimeUpdate = () => {
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    setProgress((current / duration) * 100);
  };

  return (
    <div className="relative w-full overflow-hidden shadow-lg rounded-2xl">
      <video
        ref={videoRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        className="w-full h-auto"
      />

      {/* Center Play Button */}
      <button
        onClick={togglePlay}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="p-4 rounded-full bg-black/50">
          {isPlaying ? (
            <Pause className="w-10 h-10 text-white" />
          ) : (
            <Play className="w-10 h-10 text-white" />
          )}
        </div>
      </button>

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-black/30">
        <div
          className="h-full bg-primary transition-[width] duration-300 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

const RecentVideos = () => {
  return (
   <div className="px-6">
     <div className="max-w-5xl mx-auto lg:py-10">
       <div className="flex justify-center pb-5 lg:pb-7">
         <Badge text="Hall of Fame" />
       </div>
      <h2 className="mb-2 text-3xl font-semibold text-center text-white lg:mb-4 lg:text-5xl">
       Our Recent Edits in Action
      </h2>
      <p className="max-w-md mx-auto mb-6 text-lg font-medium text-center lg:mb-10">
        From tech reviews to gameplay breakdowns — here’s a glimpse of how we turn raw footage.
      </p>

      {/* Top Single Video */}
      <div className="grid items-center gap-6 p-5 mb-10 rounded-xl md:grid-cols-1 bg-primary/30">
        <CustomVideo src="/RecentEdit.mp4" />
        <div>
          <h3 className="mb-3 text-xl font-semibold">Highlight Project</h3>
          <p className="text-gray-200">
            This recent edit shows how we transform raw footage into engaging
            content with smooth pacing, captions, and visuals that grab
            attention instantly.
          </p>
        </div>
      </div>

      {/* Bottom Two Videos */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-4 shadow bg-primary/30 rounded-2xl">
          <CustomVideo src="/RecentEdit.mp4" />
          <h4 className="mt-3 font-semibold">Short Form Example</h4>
          <p className="text-sm text-gray-200">
            A short form edit crafted for TikTok and Reels with subtitles and
            snappy pacing.
          </p>
        </div>
        <div className="p-4 shadow bg-primary/30 rounded-2xl">
          <CustomVideo src="/RecentEdit.mp4" />
          <h4 className="mt-3 font-semibold">Long Form Example</h4>
          <p className="text-sm text-gray-200">
            A long form video edit designed for YouTube with optimized pacing
            and storytelling.
          </p>
        </div>
      </div>
    </div>
   </div>
  );
};

export default RecentVideos;
