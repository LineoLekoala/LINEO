import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import ReviewForm from "../../components/reviews/ReviewForm";
import ReviewsList from "../../components/reviews/ReviewsList";
import { auth } from "../../firebase";

const Player = () => {
  const { id } = useParams(); // TMDB movie ID from route
  const navigate = useNavigate();
  const [trailerKey, setTrailerKey] = useState(null);
  const [movieInfo, setMovieInfo] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  const API_KEY = 'bf6282cdb0270ab0556b242952c0e9e2'; // your TMDB API key

  // Track current logged-in user
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => setCurrentUser(user));
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch movie info
        const infoRes = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
        );
        if (!infoRes.ok) throw new Error('Movie not found');
        const infoData = await infoRes.json();
        setMovieInfo(infoData);

        // Fetch movie videos
        const videoRes = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}&language=en-US`
        );
        if (!videoRes.ok) throw new Error('Failed to fetch movie videos');
        const videoData = await videoRes.json();

        // Select YouTube trailer
        const trailer = videoData.results.find(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        );

        if (trailer) {
          setTrailerKey(trailer.key);
        } else {
          setTrailerKey(null); // no trailer available
          console.warn('No trailer found for this movie');
        }

      } catch (err) {
        console.error(err);
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [id]);

  if (loading) return <p className="player-loading">Loading movie...</p>;

  if (error) return (
    <div className="player-error">
      <p>{error}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );

  return (
    <div className="player">
      {/* Back button */}
      <img
        src={back_arrow_icon}
        alt="Back"
        className="back-button"
        onClick={() => navigate(-1)}
        style={{ cursor: 'pointer' }}
      />

      {/* Trailer */}
      {trailerKey ? (
        <iframe
          width="100%"
          height="500px"
          src={`https://www.youtube.com/embed/${trailerKey}`}
          title={movieInfo.title || 'Trailer'}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      ) : (
        <p className="no-trailer">No trailer available</p>
      )}

      {/* Movie info */}
      <div className="play-info">
        <p><strong>Published Date:</strong> {movieInfo.release_date || 'N/A'}</p>
        <p><strong>Title:</strong> {movieInfo.title || 'N/A'}</p>
        <p><strong>Genres:</strong> {movieInfo.genres?.map((g) => g.name).join(', ') || 'N/A'}</p>
        <p><strong>Overview:</strong> {movieInfo.overview || 'No description available'}</p>
      </div>

      {/* Reviews */}
      <div className="reviews-section" style={{ marginTop: "40px", width: "90%" }}>
        <h2 className="text-2xl font-bold mb-4">Reviews & Ratings</h2>

        {/* Show form only if user logged in */}
        {currentUser ? (
          <ReviewForm movieId={id} />
        ) : (
          <p className="text-gray-500">Log in to add your review.</p>
        )}

        <ReviewsList movieId={id} />
      </div>
    </div>
  );
};

export default Player;
