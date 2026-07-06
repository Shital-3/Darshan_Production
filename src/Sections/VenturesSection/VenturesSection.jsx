import React, { useRef, useEffect } from 'react';
import './VenturesSection.css';
import logo1 from "../../assets/logos/logo_1.png";
import logo2 from "../../assets/logos/logo_2.png";
import logo3 from "../../assets/logos/logo_3.png";
import logo4 from "../../assets/logos/logo_4.png";
import logo5 from "../../assets/logos/logo_5.png";
import logo6 from "../../assets/logos/logo_6.png";
import logo7 from "../../assets/logos/logo_7.png";







const venturesRow1 = [
  {
    name: "Hueton Greens & Resort",
    desc: "A refined resort escape surrounded by greens and calm.",
    src: logo1,
    url: "https://huetongreens.com/"
  },
  {
    name: "A2V Cabs",
    desc: "Car rentals and reliable rides, wherever you're headed.",
    src: logo2,
    url: "https://a2vcabs.com/"
  },
  {
    name: "नाटकवाला",
    desc: "The Theatre Collective — stories brought to the stage.",
    src:logo3,
    url: "https://natakwala.com/"
  },
  {
    name: "Durustiwala",
    desc: "Trusted repair and home services, done right.",
    src: logo4,
    url: "https://durustiwala.com/"
  },
];

const venturesRow2 = [
  {
    name: "1Vision Kart",
    desc: "Your one-stop shop for everyday essentials.",
    src:logo5,
    url: "https://1visiionkart.com/"
  },
  {
    name: "1Vision Family",
    desc: "Connect, grow, and celebrate together.",
    src: logo6,
    url: "https://1visiionfamily.com/"
  },
  {
    name: "Saee Caterers",
    desc: "Gourmet food experiences for weddings and corporate galas.",
    src: logo7,
    url: "https://saeecateringservices.com/"
  },
];

const LogoCard = ({ venture }) => (
  <div className="logo-card">
    <img src={venture.src} alt={venture.name} />

    <div className="logo-card__overlay">
      <h3 className="logo-card__name">{venture.name}</h3>
      <p className="logo-card__desc">{venture.desc}</p>
      <a
        className="logo-card__btn"
        href={venture.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Launch ${venture.name}`}
      >
        Launch Project
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
      </a>
    </div>
  </div>
);

const VenturesSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="ventures-section-wrapper">
      <div className="ventures-header">
        <p className="ventures-tagline">OUR CREATIVE PARTNERS</p>
        <h2 className="ventures-heading">Partners who help us bring stories to life.</h2>
      </div>

      {/* Row 1: scrolls left */}
      <div className="marquee-track marquee-left">
        <div className="marquee-content">
          {[...venturesRow1, ...venturesRow1].map((venture, index) => (
            <LogoCard venture={venture} key={`row1-${index}`} />
          ))}
        </div>
      </div>

      {/* Row 2: scrolls right */}
      <div className="marquee-track marquee-right">
        <div className="marquee-content">
          {[...venturesRow2, ...venturesRow2].map((venture, index) => (
            <LogoCard venture={venture} key={`row2-${index}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VenturesSection;