import React, { useEffect, useRef, useState } from "react";
import "./HeroSection.css";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600&auto=format&fit=crop",
    title: "Crafting Visual Stories",
    text: "Every frame is designed with passion and cinematic precision."
  },
  {
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    title: "Capturing Moments That Matter",
    text: "From ideas to breathtaking visuals that inspire audiences."
  },
  {
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1600&auto=format&fit=crop",
    title: "Turning Vision Into Cinema",
    text: "Premium film production for unforgettable experiences."
  }
];

const DURATION = 4200; // ms each slide stays before transitioning
const PEEL_MS = 1300;  // ms for the paper-peel transition
const TEXT_MS = 360;   // ms for text fade/blur swap

export default function HeroSection() {
  const heroRef = useRef(null);
  const slideRefs = useRef([]);
  const bgWrapRef = useRef(null);
  const raysRef = useRef(null);

  const currentIndexRef = useRef(0);
  const animatingRef = useRef(false);
  const timerRef = useRef(null);
  const rafRef = useRef(null);

  const [displayIndex, setDisplayIndex] = useState(0);
  const [textHidden, setTextHidden] = useState(false);

  const setStack = (activeIdx) => {
    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      el.classList.remove("active", "queued", "entering", "leaving");
      el.classList.add(idx === activeIdx ? "active" : "queued");
    });
  };

  const goTo = (nextIdx, manual) => {
    if (animatingRef.current || nextIdx === currentIndexRef.current) return;
    animatingRef.current = true;

    const outgoing = slideRefs.current[currentIndexRef.current];
    const incoming = slideRefs.current[nextIdx];

    outgoing.classList.remove("queued");
    outgoing.classList.add("leaving");
    incoming.classList.remove("queued");
    incoming.classList.add("entering");

    setTextHidden(true);
    setTimeout(() => {
      setDisplayIndex(nextIdx);
      setTextHidden(false);
    }, TEXT_MS);

    setTimeout(() => {
      outgoing.classList.remove("leaving");
      incoming.classList.remove("entering");
      setStack(nextIdx);
      currentIndexRef.current = nextIdx;
      animatingRef.current = false;
    }, PEEL_MS);

    if (manual) restartTimer();
  };

  const next = () => goTo((currentIndexRef.current + 1) % slides.length, false);

  const restartTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, DURATION);
  };

  useEffect(() => {
    setStack(0);
    restartTimer();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const move = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (bgWrapRef.current)
          bgWrapRef.current.style.transform = `translate(${x * 16}px, ${y * 12}px) scale(1.04)`;
        if (raysRef.current)
          raysRef.current.style.transform = `translate(${x * 26}px, ${y * 18}px)`;
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-bg" ref={bgWrapRef}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`bg-slide ${index === 0 ? "active" : "queued"}`}
            ref={(el) => (slideRefs.current[index] = el)}
          >
            <div
              className="bg-slide__img"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="fold" />
          </div>
        ))}
        <div className="hero-overlay" />
        <div className="hero-vignette" />
      </div>

      <div className="grain" />
      <div className="light-rays" ref={raysRef} />

      <div className="particles">
        {Array.from({ length: 22 }).map((_, i) => (
          <span key={i} className="particle" style={{ "--i": i }} />
        ))}
      </div>

      <div className="hero-content">
        <span className="eyebrow">Cinematic Storytelling</span>

        <div className={`text-box ${textHidden ? "text-exit" : ""}`}>
          <h1>{slides[displayIndex].title}</h1>
          <div className="line" />
          <p>{slides[displayIndex].text}</p>
        </div>

        

        <div className="indicators">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`dot ${displayIndex === i ? "active" : ""}`}
              onClick={() => goTo(i, true)}
            />
          ))}
        </div>
      </div>

      <div className="reel-tag">
        Reel <b>{String(displayIndex + 1).padStart(2, "0")}</b> / 0{slides.length}
      </div>
    </section>
  );
}