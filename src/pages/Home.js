import React, { useState, useEffect } from "react";
import { ReactTyped } from "react-typed";
import "../assets/Home.css";
import { Link } from "react-router-dom";

const genreMap = {
  All: null,
  Action: 28,
  Comedy: 35,
  Horror: 27,
  // Romance: 10749,
  Drama: 18,
};

const backgroundImages = [
  "https://image.tmdb.org/t/p/original/6ELJEzQJ3Y45HczvreC3dg0GV5R.jpg",
  "https://image.tmdb.org/t/p/original/xRI636TOdS1K1GBqIBRSmfZ1T5x.jpg",
  "https://image.tmdb.org/t/p/original/dqK9Hag1054tghRQSqLSfrkvQnA.jpg",
  "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
  "https://image.tmdb.org/t/p/original/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
  "https://image.tmdb.org/t/p/original/zecxlBpLx0aLIjNjX1IOZuaSgo0.jpg",
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [movies, setMovies] = useState([]);

  const apiKey = "7b8da597ddda3922e0a74cec92c25b67";

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMovies = async (randomize = false) => {
    try {
      const genreId = genreMap[activeCategory];
      const randomPage = randomize ? Math.floor(Math.random() * 100) + 1 : 47;
      const url = genreId
        ? `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${genreId}&page=${randomPage}`
        : `https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}&page=${randomPage}`;

      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results.slice(0, 16));
    } catch (error) {
      console.error("Failed to fetch movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [activeCategory]);

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <div
        className="home-container"
        style={{
          background: `url(${backgroundImages[currentIndex]}) center/cover no-repeat`,
        }}
      >
        <div className="overlay" />
        <div className="gradient-top" />
        <div className="gradient-bottom" />

        <div className="content">
          <h1 className="main-title">Welcome to PopFlix</h1>
          <ReactTyped
            className="typed-text"
            strings={[
              "Stream thousands of movies & series.",
              "Enjoy HD quality with no ads.",
              "Watch anytime, anywhere.",
              "Join PopFlix today!",
            ]}
            typeSpeed={50}
            backSpeed={30}
            loop
          />
        </div>
        <Link to="/movies">
          <button className="cta-button">Start Watching</button>
        </Link>
      </div>

      {/* Movies Section */}
      <div className="movies-section">
        <div className="categories">
          {Object.keys(genreMap).map((cat) => (
            <button
              key={cat}
              className={
                cat === activeCategory ? "category-btn active" : "category-btn"
              }
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="movie-cards">
          {movies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <Link to={`/movie/${movie.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <p className="movie-title">{movie.title}</p>
                <p className="movie-rating">⭐ {movie.vote_average}</p>
              </Link>
            </div>
          ))}
        </div>

        <div className="view-more-container">
          <Link to="/movies">
            <button className="view-more-btn">View More</button>
          </Link>
          <button
            className="view-more-btn"
            style={{ marginLeft: "10px" }}
            onClick={() => fetchMovies(true)}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
