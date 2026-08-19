import React from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import { popularMovies } from "../utils/moviesSlice";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);
  const popular = useSelector((store) => store.movies?.popularMovies);
  return (
    <div className="-mt-40 bg-black">
      <MovieList Title="Now Playing" movies={movies} />
      <MovieList Title="Popular" movies={popular} />
      <MovieList Title="Top Rated" movies={movies} />
      <MovieList Title="Upcoming" movies={movies} />
      <MovieList Title="Trending" movies={movies} />
    </div>
  );
};

export default SecondaryContainer;
