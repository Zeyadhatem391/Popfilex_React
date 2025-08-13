import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../assets/CategorySlider.css";

const imageBase = "https://image.tmdb.org/t/p/w500";

const CategorySlider = ({ genreId, genreName }) => {
  const [movies, setMovies] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=7b8da597ddda3922e0a74cec92c25b67&with_genres=${genreId}`
        );
        const data = await res.json();
        setMovies(data.results.slice(0, 20)); 
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, [genreId]);

  useEffect(() => {
    const scroll = () => {
      if (sliderRef.current) {
        sliderRef.current.scrollLeft += 1;
        if (
          sliderRef.current.scrollLeft + sliderRef.current.clientWidth >=
          sliderRef.current.scrollWidth
        ) {
          sliderRef.current.scrollLeft = 0;
        }
      }
    };

    const interval = setInterval(scroll, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pop-genre-section">
      <div className="pop-genre-header">
        <h2>{genreName}</h2>
        <Link
          to={`/genre/${genreId}/${genreName}`}
          className="pop-view-more"
        >
          View More
        </Link>
      </div>

      <div className="pop-slider-wrapper">
        <div className="pop-slider" ref={sliderRef}>
          {movies.map((movie) => (
            <div className="pop-movie-card" key={movie.id}>
              <Link to={`/movie/${movie.id}`} className="pop-link-wrapper">
                <img src={imageBase + movie.poster_path} alt={movie.title} />
                <div className="pop-overlay">
                  <h5>{movie.title}</h5>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySlider;
