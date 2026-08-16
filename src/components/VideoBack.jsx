import React from "react";
import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBack = ({ movieId }) => {
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieTrailer(movieId);

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      <iframe
        className="absolute top-1/2 left-1/2
               w-screen h-[56.25vw]
               min-w-[177.78vh] min-h-screen
               -translate-x-1/2 -translate-y-1/2
               pointer-events-none"
        src={`https://www.youtube.com/embed/${trailerVideo?.key}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&cc_load_policy=0&loop=1&playlist=${trailerVideo?.key}`}
        title="Movie Trailer"
        allow="autoplay; encrypted-media"
        frameBorder="0"
      />
    </div>
  );
};

export default VideoBack;
