import React from "react";
import MovieCart from "./MovieCart";

const MovieList = ({ Title, movies }) => {
  return (
    <div className="px-6 mb-8 overflow-x-scroll">
      <h1>{Title}</h1>

      <div className="flex gap-4 ">
        {movies?.map((movie) => (
          <MovieCart key={movie.id} posterPath={movie.poster_path} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
