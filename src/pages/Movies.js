import React, { useEffect, useState } from "react";
import "../assets/Movies.css";
import { Link } from "react-router-dom";

const API_KEY = "7b8da597ddda3922e0a74cec92c25b67";

const Movies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const genreIds = [28, 35, 27, 18, 12, 16]; // 10749
      const allResults = [];

      for (let genreId of genreIds) {
        const res = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=1`
        );
        const data = await res.json();
        allResults.push(...data.results.slice(0, 4));
      }
      setMovies(allResults.slice(0, 10));
    };

    fetchMovies();
  }, []);

  const imageBase = "https://image.tmdb.org/t/p/original";
  const rows = [];

  for (let i = 0; i < movies.length; i += 5) {
    const big = movies[i];
    const smalls = movies.slice(i + 1, i + 5);
    if (big && smalls.length === 4) rows.push({ big, smalls });
  }

  return (
    <div className="movies-container">
      {rows.map((row, index) => (
        <div className="movie-row" key={index}>
          {index % 2 === 0 ? (
            <>
              <div className="big-card">
                <Link to={`/movie/${row.big.id}`} className="card-link">
                  <img
                    src={imageBase + row.big.backdrop_path}
                    alt={row.big.title}
                  />
                  <div className="overlay">
                    <h3>{row.big.title}</h3>
                    <p>{row.big.overview?.slice(0, 100)}...</p>
                    <button className="btn btn-danger view-btn">
                      View Movie
                    </button>
                  </div>
                </Link>
              </div>

              <div className="small-grid">
                {row.smalls.map((movie) => (
                  <div className="small-card">
                    <Link
                      to={`/movie/${movie.id}`}
                      key={movie.id}
                      className="card-link"
                    >
                      <img
                        src={imageBase + movie.poster_path}
                        alt={movie.title}
                      />
                      <div className="overlay">
                        <h5>{movie.title}</h5>
                        <button className="btn btn-danger btn-sm view-btn">
                          View Movie
                        </button>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="small-grid">
                {row.smalls.map((movie) => (
                  <div className="small-card">
                    <Link
                      to={`/movie/${movie.id}`}
                      key={movie.id}
                      className="card-link"
                    >
                      <img
                        src={imageBase + movie.poster_path}
                        alt={movie.title}
                      />
                      <div className="overlay">
                        <h5>{movie.title}</h5>
                        <button className="btn btn-danger btn-sm view-btn">
                          View Movie
                        </button>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              <div className="big-card">
                <Link to={`/movie/${row.big.id}`} className="card-link">
                  <img
                    src={imageBase + row.big.backdrop_path}
                    alt={row.big.title}
                  />
                  <div className="overlay">
                    <h3>{row.big.title}</h3>
                    <p>{row.big.overview?.slice(0, 100)}...</p>
                    <button className="btn btn-danger view-btn">
                      View Movie
                    </button>
                  </div>
                </Link>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default Movies;
