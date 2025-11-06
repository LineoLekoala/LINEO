import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TitleCard.css';

const TitleCard = ({ title = "Populon Netflix", category = "now_playing" }) => {
  const [apiData, setApiData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const cardsRef = useRef(null);
  const navigate = useNavigate();

  const API_KEY = 'bf6282cdb0270ab0556b242952c0e9e2'; // TMDB API key

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        // Ensure category is valid
        const validCategories = ["now_playing", "popular", "top_rated", "upcoming"];
        const fetchCategory = validCategories.includes(category) ? category : "now_playing";

        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${fetchCategory}?api_key=${API_KEY}&language=en-US&page=1`
        );

        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();

        if (data.results && data.results.length > 0) {
          setApiData(data.results);
        } else {
          setError("No movies found");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();

    // Horizontal scroll on wheel
    const handleWheel = (event) => {
      if (cardsRef.current) {
        event.preventDefault();
        cardsRef.current.scrollLeft += event.deltaY;
      }
    };

    const currentRef = cardsRef.current;
    currentRef?.addEventListener('wheel', handleWheel);
    return () => currentRef?.removeEventListener('wheel', handleWheel);
  }, [category]);

  const handleCardClick = (id) => {
    // Navigate to Player page with movie ID
    navigate(`/play/${id}`);
  };

  return (
    <div className="title-cards">
      <h2 className="row-title">{title}</h2>

      {loading && <p>Loading movies...</p>}
      {error && <p className="error">{error}</p>}

      <div className="card-list" ref={cardsRef}>
        {apiData.map((card) => (
          <div
            className="card"
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={card.poster_path ? `https://image.tmdb.org/t/p/w500${card.poster_path}` : '/fallback.jpg'}
              alt={card.original_title || card.title}
            />
            <p>{card.original_title || card.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TitleCard;
