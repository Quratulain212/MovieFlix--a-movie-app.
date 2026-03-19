import { useQuery } from "@tanstack/react-query";
import { fetchTrendingMovies } from "../services/api";
import { Link } from "react-router-dom";
import { useState } from "react";

function Home({ search }) {
  const [sort, setSort] = useState("default");

  const { data, isLoading } = useQuery({
    queryKey: ["movies"],
    queryFn: fetchTrendingMovies,
  });

  if (isLoading) return <p className="p-5">Loading...</p>;

  const filteredMovies = data?.results?.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  ) || [];

  let movies = [...filteredMovies];

  if (sort === "rating") {
    movies.sort((a, b) => b.vote_average - a.vote_average);
  }

  if (sort === "latest") {
    movies.sort(
      (a, b) => new Date(b.release_date) - new Date(a.release_date)
    );
  }

  return (
    <div className="p-6">
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Trending Movies</h2>

        <select
          onChange={(e) => setSort(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded"
        >
          <option value="default">Sort</option>
          <option value="rating">Top Rated</option>
          <option value="latest">Latest</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id}>
            
            <div className="bg-[#1a1a1a] rounded-lg overflow-hidden shadow hover:scale-105 transition">
              
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-[300px] object-cover"
              />

              <div className="p-2">
                <h3 className="text-sm font-semibold">{movie.title}</h3>
                <p className="text-gray-400 text-xs">
                  ⭐ {movie.vote_average}
                </p>
              </div>

            </div>

          </Link>
        ))}

      </div>
    </div>
  );
}

export default Home;