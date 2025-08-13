import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/Search.css";

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    if (query.trim() !== "") {
      fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=7b8da597ddda3922e0a74cec92c25b67&query=${query}`
      )
        .then((res) => res.json())
        .then((data) => setResults(data.results || []));
    } else {
      setResults([]);
    }
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="search-fullscreen">
      <button className="close-btn" onClick={onClose}>×</button>

      <input
        className="search-input"
        type="text"
        placeholder="Search for movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />

      <ul className="results-list">
        {results.map((movie) => (
          <li
            key={movie.id}
            className="result-item"
            onClick={() => {
              onClose(); 
              navigate(`/movie/${movie.id}`); 
            }}
          >
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                  : "https://via.placeholder.com/92x138?text=No+Image"
              }
              alt={movie.title}
              className="result-img"
            />
            <span>{movie.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchModal;
