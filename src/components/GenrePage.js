import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../assets/GenrePage.css";
import { FaArrowLeft, FaArrowRight, FaFilter, FaSort } from "react-icons/fa";

const API_KEY = "7b8da597ddda3922e0a74cec92c25b67";
const imageBase = "https://image.tmdb.org/t/p/w500";

const GenrePage = () => {
  const { id, name } = useParams();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [sortField, setSortField] = useState("vote_average");
  const [sortOrder, setSortOrder] = useState("desc");

  const [showFilter, setShowFilter] = useState(false);
  const [rating, setRating] = useState(0);
  const [decade, setDecade] = useState("");
  const [language, setLanguage] = useState("");
  const [adult, setAdult] = useState(false);

  useEffect(() => {
    const fetchGenreMovies = async () => {
      try {
        const queryParams = new URLSearchParams({
          api_key: API_KEY,
          with_genres: id,
          sort_by: `${sortField}.${sortOrder}`,
          page,
          include_adult: adult.toString(),
        });

        if (rating > 0) queryParams.append("vote_average.gte", rating);
        if (language) queryParams.append("with_original_language", language);
        if (decade) {
          queryParams.append("primary_release_date.gte", `${decade}-01-01`);
          queryParams.append(
            "primary_release_date.lte",
            `${parseInt(decade) + 9}-12-31`
          );
        }

        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?${queryParams.toString()}`
        );

        const data = await response.json();
        setMovies(data.results);
        setTotalPages(data.total_pages);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };

    fetchGenreMovies();
  }, [id, page, sortField, sortOrder, rating, language, decade, adult]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  const resetFilters = () => {
    setRating(0);
    setLanguage("");
    setDecade("");
    setAdult(false);
    setSortField("vote_average");
    setSortOrder("desc");
    setShowFilter(false);
  };

  const activeFilters = [rating > 0, language, decade, adult].filter(
    Boolean
  ).length;

  return (
    <div className="genre-page">
      <h2 className="genre-title">{name} Movies</h2>

      <div className="top-controls">
        <div className="sort-filter">
          <div className="dropdown">
            <button className="btn-sort">
              <FaSort /> Sort By
            </button>
            <div className="dropdown-content">
              <div onClick={() => setSortField("popularity")}>Popularity</div>
              <div onClick={() => setSortField("vote_average")}>Rating</div>
              <div onClick={() => setSortField("release_date")}>
                Release Date
              </div>
            </div>
          </div>

          <button className="btn-filter" onClick={() => setShowFilter(true)}>
            <FaFilter /> Filter{activeFilters > 0 ? ` (${activeFilters})` : ""}
          </button>
        </div>
      </div>

      <div className="genre-grid">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id}>
            <div className="movie-card" key={movie.id}>
              <img src={imageBase + movie.poster_path} alt={movie.title} />
              <div className="movie-info">
                <h5 title={movie.title}>{movie.title}</h5>
                <span>⭐ {movie.vote_average?.toFixed(1)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          <FaArrowLeft />
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
        >
          <FaArrowRight />
        </button>
      </div>

      {showFilter && (
        <div className="filter-modal" onClick={() => setShowFilter(false)}>
          <div className="filter-content" onClick={(e) => e.stopPropagation()}>
            <h4>Filter Options</h4>

            <div className="filter-group">
              <label>Rating:</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                <option value={0}>All</option>
                {[5, 6, 7, 8, 9].map((r) => (
                  <option key={r} value={r}>
                    {r}+
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Language:</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="">All</option>
                <option value="en">English</option>
                <option value="ar">Arabic</option>
                <option value="fr">French</option>
                <option value="ja">Japanese</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Decade:</label>
              <select
                value={decade}
                onChange={(e) => setDecade(e.target.value)}
              >
                <option value="">All</option>
                {[
                  "1950",
                  "1960",
                  "1970",
                  "1980",
                  "1990",
                  "2000",
                  "2010",
                  "2020",
                  "2025",
                ].map((d) => (
                  <option key={d} value={d}>
                    {d}s
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Sort Order:</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>

            <div className="filter-group">
              <label>
                <input
                  type="checkbox"
                  checked={adult}
                  onChange={() => setAdult(!adult)}
                />{" "}
                Include Adult Content (+18)
              </label>
            </div>

            <div className="filter-actions">
              <button onClick={resetFilters}>Reset</button>
              <button onClick={() => setShowFilter(false)}>
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GenrePage;
