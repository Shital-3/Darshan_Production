import React from "react";
import "./Movies.css";

import aajoba from "../../assets/images/ajobachi-preyasi.png";
import maaj from "../../assets/images/maaj.png";
import ishwari from "../../assets/images/ishwari.png";
import dishabhool from "../../assets/images/dishabhool.png";

const Movies = () => {
  const moviesList = [
    {
      id: 1,
      title: "Aajoba",
      tagline: "A Journey Of Emotions",
      year: "2024",
      genre: "Drama",
      poster: aajoba,
    },
    {
      id: 2,
      title: "Maaj",
      tagline: "Stories From The Heart",
      year: "2024",
      genre: "Drama",
      poster: maaj,
    },
    {
      id: 3,
      title: "Ishwari",
      tagline: "A Tale Of Strength",
      year: "2024",
      genre: "Drama",
      poster: ishwari,
    },
    {
      id: 4,
      title: "Dishabhool",
      tagline: "Lost In Direction",
      year: "2024",
      genre: "Thriller",
      poster: dishabhool,
    },
  ];

  return (
    <section className="movies-section">
      <div className="movies-container">
        {/* Header */}
        <div className="section-header">
          <p className="section-subtitle">Our Work</p>
          <h2 className="section-title">Featured Movies</h2>
          <div className="title-decorator">
            <span className="line"></span>
            <span className="diamond">◆</span>
            <span className="line"></span>
          </div>
        </div>

        {/* Movies Grid */}
        <div className="movies-grid">
          {moviesList.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <div className="poster-wrapper">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="movie-poster"
                />
                <div className="poster-overlay">
                  <div className="overlay-titles">
                    <h3 className="poster-main-title">{movie.title}</h3>
                    <p className="poster-tagline">{movie.tagline}</p>
                  </div>
                </div>
              </div>

              <div className="movie-info">
                <h3 className="info-title">{movie.title}</h3>
                <p className="info-meta">
                  {movie.year}
                  <span className="bullet">•</span>
                  {movie.genre}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}

      </div>
    </section>
  );
};

export default Movies;