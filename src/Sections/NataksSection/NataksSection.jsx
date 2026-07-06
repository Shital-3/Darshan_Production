import React, { useEffect, useRef, useState } from 'react';
import './NataksSection.css';

const NataksSection = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZooming, setIsZooming] = useState(false);

  const stageSlides = [
    "https://images.unsplash.com/photo-1503095396549-807759245b35?q=80&w=800&auto=format&fit=crop", // dramatic stage lighting
    "https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=800&auto=format&fit=crop", // theater curtain/spotlight
    "https://images.unsplash.com/photo-1560184611-ff3e53f00e8f?q=80&w=800&auto=format&fit=crop"  // live performance on stage
  ];

  // Auto-cycle with zoom-in transition
  useEffect(() => {
    const interval = setInterval(() => {
      setIsZooming(true);

      // Swap image slightly before the zoom-out/reset so it feels continuous
      setTimeout(() => {
        setActiveIndex((prev) => (prev === stageSlides.length - 1 ? 0 : prev + 1));
        setIsZooming(false);
      }, 900); // matches CSS transition duration
    }, 3200); // time between each auto-change

    return () => clearInterval(interval);
  }, [stageSlides.length]);

  // Scroll Reveal Implementation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="nataks-section-wrapper">
      <div className="nataks-split-container">

        {/* Left Side: Fixed Content Banner */}
        <div className="nataks-left-banner">
          <div className="mask-background-overlay">🎭</div>
          <div className="banner-content">
            <p className="banner-tagline">NATAKS & LIVE PERFORMANCES</p>
            <h2 className="banner-heading">Bringing Stories To Life On Stage</h2>
            <p className="banner-description">
              From powerful dramas to soulful performances, our nataks are crafted to entertain and leave a lasting impact.
            </p>

          </div>
        </div>

        {/* Right Side: Single Zoom Card */}
        <div className="nataks-right-slider">
          <div className="paper-wrap-card">
            <div className={`paper-fold ${isZooming ? 'is-zooming' : ''}`}>
              <img
                src={stageSlides[activeIndex]}
                alt={`Stage Performance ${activeIndex + 1}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NataksSection;