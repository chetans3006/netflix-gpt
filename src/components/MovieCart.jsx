import React from "react";
import { IMG_CDN } from "../utils/Constants";

const MovieCart = ({ posterPath }) => {
  return (
    <div className="w-40 md:w-48 flex-shrink-0">
      <img
        className="w-full h-60 md:h-72 object-cover rounded-lg"
        src={IMG_CDN + posterPath}
        alt="Movie Poster"
      />
    </div>
  );
};

export default MovieCart;
