import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="pt-65 px-15 absolute text-white bg-linear-to-b from-black to-transparent w-full h-full">
      <h1 className="text-3xl font-bold ">{title}</h1>
      <p className="text-lg py-6 w-1/3">{overview}</p>
      <div className="flex  ">
        <button className="bg-white text-black px-4 py-2 rounded-md hover:bg-gray-200">
          ▶ Play
        </button>
        <button className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 ml-4">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
