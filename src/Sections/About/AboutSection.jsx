import React from 'react';
import './AboutSection.css';
// Imports the local asset from your designated folder paths
import about_cinematic_bg from '../../assets/images/about_cinematic_bg.jpg';

const AboutSection = () => {
  return (
    <section className="about-section">
      
      {/* Cinematic Media Layer in Background */}
      <div className="about-bg-layer">
        <img 
          src={about_cinematic_bg} 
          alt="Darshan Production Studio Set" 
          className="about-bg-image" 
        />
        <div className="about-gradient-overlay" />
      </div>

      {/* Main Structural Wrapper */}
      <div className="about-container">
        
        {/* Blurred Content Glass Panel */}
        <div className="about-content">
          <span className="about-subtitle">About Us</span>
          <h2 className="about-heading">Crafting Emotion Into Stories</h2>
          
          <p className="about-description">
            Darshan Production is a creative filmmaking and theatre production house dedicated 
            to bringing powerful stories to life. From gripping cinematic experiences to timeless 
            stage performances, we aim to entertain, inspire and leave a lasting impact.
          </p>
          
          <div>
            <button className="btn-read-more">
              Read More About Us
              <span className="arrow-icon">➔</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;