import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMovieDetails } from "../services/api";

function MovieDetails() {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovieDetails(id),
  });

  if (isLoading) return <p>Loading...</p>;

  const trailer = data?.videos?.results?.find(
    (vid) => vid.type === "Trailer"
  );

  return (
    <div className="p-6">
      
      <h1 className="text-3xl font-bold mb-4">{data.title}</h1>

      {trailer && (
        <iframe
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title="Trailer"
          allowFullScreen
          className="rounded"
        />
      )}

      <p className="mt-4 text-gray-300">{data.overview}</p>
    </div>
  );
}

export default MovieDetails;