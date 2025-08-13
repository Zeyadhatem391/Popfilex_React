import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../assets/Favorites.css";
import { UserContext } from "../UserContext";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const { token } = useContext(UserContext);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/favorites", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setFavorites(res.data);
      } catch (err) {
        // console.error("🚫 Error fetching favorites:", err);
      }
    };

    if (token) fetchFavorites();
  }, [token]);

  const handleDelete = async (movieId) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/favorites/${movieId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFavorites((prev) => prev.filter((fav) => fav.movie_id !== movieId));
    } catch (err) {
      // console.error("🚫 Error deleting favorite:", err);
    }
  };

  if (!token)
    return <p className="fav-empty">Please login to view your favorites.</p>;

  if (favorites.length === 0) {
    return <p className="fav-empty">No favorites yet.</p>;
  }

  return (
    <div className="fav-page">
      <h2>My Favorite Movies</h2>
      <div className="fav-cards">
        {favorites.map((movie) => (
          <div key={movie.id} className="fav-card-wrapper">
            <Link
              to={`/movie/${movie.movie_id}`}
              className="fav-card-link"
            >
              <div className="fav-card">
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "/placeholder.jpg"
                  }
                  alt={movie.title}
                />
                <p className="fav-title">{movie.title}</p>
              </div>
            </Link>

            <button
              className="fav-delete-btn"
              onClick={() => handleDelete(movie.movie_id)}
            >
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
