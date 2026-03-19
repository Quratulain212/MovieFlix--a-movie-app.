const API_KEY = "9c4e80653ec682434a01a80d03587bb5";

export const fetchTrendingMovies = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
  );
  return res.json();
};