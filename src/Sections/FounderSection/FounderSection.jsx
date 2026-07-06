import React from "react";
import founderImg from "../../assets/images/founder-photo.jpg";
import "./FounderSection.css";

export default function FounderSection() {
  return (
    <section className="founder-section" id="founder">
      <div className="founder-container">
        <div className="founder-photo-wrap">
          <img
            src={founderImg}
            alt="Aashish Kailash Jain"
            className="founder-photo"
          />
          <div className="photo-frame-glow" />
        </div>

        <div className="founder-content">
          <span className="founder-eyebrow">The Mastermind</span>

          <h2 className="founder-name">
            Aashish Kailash<span className="name-accent"> Jain</span>
          </h2>

          <p className="founder-title">
            Founder, Director &amp; Producer — Darshan Productions
          </p>

          <p className="founder-quote">
            "Stories shape culture. Cinema shapes generations."
          </p>
        </div>
      </div>
    </section>
  );
}