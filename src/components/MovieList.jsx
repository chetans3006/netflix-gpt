import React from "react";
import MovieCart from "./MovieCart";

const MovieList = ({ Title, movies }) => {
  return (
    <div className=" bg-black ">
      <h1 className="text-2xl text-white font-bold  py-4 px-4">{Title}</h1>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {movies?.map((movie) => (
          <MovieCart key={movie.id} posterPath={movie.poster_path} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
