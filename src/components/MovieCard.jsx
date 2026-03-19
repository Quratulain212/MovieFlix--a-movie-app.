import { useNavigate } from "react-router-dom";
const toggleFavorite = (movie) => {
  let favs = JSON.parse(localStorage.getItem("favs")) || [];

  const exists = favs.find((m) => m.id === movie.id);

  if (exists) {
    favs = favs.filter((m) => m.id !== movie.id);
  } else {
    favs.push(movie);
  }

  localStorage.setItem("favs", JSON.stringify(favs));
};
export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const addToWatchlist = (e) => {
  e.stopPropagation();
  const list = JSON.parse(localStorage.getItem("watchlist")) || [];
  localStorage.setItem("watchlist", JSON.stringify([...list, movie]));
};
  if (!movie.poster_path) return null;

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="relative min-w-[160px] cursor-pointer rounded-lg overflow-hidden group"
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-[240px] object-cover group-hover:scale-110 transition duration-300"
      />

      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition flex items-end p-2">
        <p className="text-sm opacity-0 group-hover:opacity-100">
          {movie.title}
        </p>
        <button
  onClick={() => toggleFavorite(movie)}
  className="text-red-500 mt-2"
>
  ❤️
</button>
      </div>
    </div>
  );
}