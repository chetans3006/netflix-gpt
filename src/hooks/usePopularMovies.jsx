import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { popularMovies } from "../utils/moviesSlice";
import { API_OPTIONS } from "../utils/constants";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  const getPopularMovies = async () => {
    try {
      const data = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        API_OPTIONS,
      );

      if (!data.ok) {
        throw new Error("Failed to fetch popular movies");
      }

      const json = await data.json();

      dispatch(popularMovies(json.results));
    } catch (error) {}
  };

  useEffect(() => {
    getPopularMovies();
  }, []);
};

export default usePopularMovies;
