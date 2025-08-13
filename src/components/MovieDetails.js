import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../assets/MovieDetails.css";

const API_KEY = "7b8da597ddda3922e0a74cec92c25b67";
const imgSmall = "https://image.tmdb.org/t/p/w300";
const imgLarge = "https://image.tmdb.org/t/p/original";

const MovieDetails = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState([]);
  const [isFav, setIsFav] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&append_to_response=videos,credits`
        );
        const data = await res.json();
        setMovie(data);
        setCredits(data.credits.cast.slice(0, 6));
      } catch (err) {
        console.error("❌ Error loading movie data:", err);
      }
    };
    fetchMovie();
  }, [movieId]);

  useEffect(() => {
    const checkIfFavorite = async () => {
      if (!token || !movieId) return;
      try {
        const res = await fetch("http://127.0.0.1:8000/api/favorites", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const favorites = await res.json();
        const fav = favorites.find(
          (f) => parseInt(f.movie_id) === parseInt(movieId)
        );
        setIsFav(!!fav);
      } catch (err) {
        console.error("❌ Error checking favorites", err);
      }
    };

    checkIfFavorite();
  }, [movieId, token]);

  const handleToggleFavorite = async () => {
    if (!token) {
      alert("⚠️ Please log in first.");
      return;
    }

    if (!movie) return;

    try {
      if (isFav) {
        await fetch(`http://127.0.0.1:8000/api/favorites/${movieId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setIsFav(false);
      } else {
        await fetch("http://127.0.0.1:8000/api/favorites", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            movie_id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
          }),
        });
        setIsFav(true);
      }
    } catch (err) {
      console.error("❌ Error toggling favorite", err);
      alert("❌ Error: Could not update favorite status.");
    }
  };

  if (!movie) return <div className="md-loading">Loading...</div>;

  return (
    <div className="md-page">
      <h1 className="md-title">{movie.title}</h1>

      <div className="md-trailer">
        {movie.videos.results.length > 0 ? (
          <iframe
            title="trailer"
            src={`https://www.youtube.com/embed/${movie.videos.results[0].key}`}
            allowFullScreen
            frameBorder="0"
          />
        ) : (
          <img
            src={imgLarge + movie.poster_path}
            alt={movie.title}
            className="md-poster-fallback"
          />
        )}
      </div>

      <div className="md-meta">
        <div className="md-rating">⭐ {movie.vote_average.toFixed(1)}</div>
        <button
          className={`md-fav-btn ${isFav ? "active" : ""}`}
          onClick={handleToggleFavorite}
        >
          {isFav ? "♥ In Favorites" : "♡ Add to Favorites"}
        </button>
      </div>

      <p className="md-overview">{movie.overview}</p>

      <div className="md-info">
        <div>
          <strong>Genres:</strong> {movie.genres.map((g) => g.name).join(", ")}
        </div>
        <div>
          <strong>Release Date:</strong> {movie.release_date}
        </div>
        <div>
          <strong>Director:</strong>{" "}
          {movie.credits.crew.find((c) => c.job === "Director")?.name || "-"}
        </div>
      </div>

      <h3>Top Cast</h3>
      <div className="md-cast">
        {credits.map((c) => (
          <div key={c.cast_id} className="md-cast-card">
            <img
              src={
                c.profile_path ? imgSmall + c.profile_path : "/placeholder.jpg"
              }
              alt={c.name}
            />
            <div>
              <div className="md-cast-name">{c.name}</div>
              <div className="md-cast-role">{c.character}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieDetails;
