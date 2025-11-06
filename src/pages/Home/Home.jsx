import React, { useState } from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import Play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCard from "../../components/TitleCard/TitleCard";
import Footer from "../../components/Footer/Footer";
import SearchBar from "../../components/SearchBar/SearchBar"; // 👈 keep this
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  return (
    <div className="home">
      <Navbar />

      <div className="hero">
        <img src={hero_banner} alt="Hero Banner" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="Hero Title" className="caption-img" />
          <p>
            Discovering his ties to a secret ancient order, a young man living in
            modern Istanbul embarks on a quest to save the city from an immortal
            enemy.
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={Play_icon} alt="Play Icon" /> Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="Info Icon" /> More Info
            </button>
          </div>
        </div>
      </div>

      {/* 🔍 Search Section */}
      <SearchBar setSearchResults={setSearchResults} />

      {/* 🎬 Search Results */}
      {searchResults.length > 0 && (
        <div className="search-results">
          <h2>Search Results</h2>
          <div className="movie-grid">
            {searchResults.map((movie) => (
              <div
                key={movie.id}
                className="movie-card"
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/play/${movie.id}`)} // navigate to Player page
              >
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                      : "https://via.placeholder.com/200x300?text=No+Image"
                  }
                  alt={movie.title}
                />
                <p>{movie.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Movie rows */}
      <TitleCard title={"Popupalon Netflix"} category={""} />
      <TitleCard title={"Blockbuster Movies"} category={"popular"} />
      <TitleCard title={"Only on Netflix"} category={"now_playing"} />
      <TitleCard title={"Upcoming"} category={"upcoming"} />
      <TitleCard title={"Top Picks For You"} category={"top_rated"} />

      <Footer />
    </div>
  );
};

export default Home;
