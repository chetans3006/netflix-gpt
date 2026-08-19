import React from "react";
import MovieCart from "./MovieCart";

const MovieList = ({ Title, movies }) => {
  return (
    <div className="  ">
      <h1 className="text-2xl text-white font-bold  py-4 px-12">{Title}</h1>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide px-12">
        {movies?.map((movie) => (
          <MovieCart key={movie.id} posterPath={movie.poster_path} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
