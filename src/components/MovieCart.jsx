import React from "react";
import { IMG_CDN } from "../utils/Constants";

const MovieCart = ({ posterPath }) => {
  console.log("POSTER PATH:", posterPath);
  console.log("IMAGE URL:", IMG_CDN + posterPath);

  return (
    <div className="w-40 md:w-48 shrink-0">
      <img
        className="w-full h-60 md:h-72 object-cover rounded-lg "
        src={IMG_CDN + posterPath}
        alt="Movie Poster"
      />
    </div>
  );
};

export default MovieCart;
