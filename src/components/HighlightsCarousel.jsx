
import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Building2, HardDrive, Mail } from "lucide-react";
import "./HighlightsCarousel.css";

const slides = [
  {
    label: "ORGANIZATION",
    icon: Building2,
    quote:
      "Bring your people and organizational workspace together in one connected place.",
    highlight: "01",
    detail: "One connected organization",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85",
  },
  {
    label: "EMAIL BOXES",
    icon: Mail,
    quote:
      "Give every member an individual email box within your organization's space.",
    highlight: "100%",
    detail: "Individual email spaces",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
  },
  {
    label: "SHARED STORAGE",
    icon: HardDrive,
    quote:
      "Keep your organization's files and resources together with shared storage.",
    highlight: "500 GB",
    detail: "Shared organization storage",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85",
  },
];

function HighlightsCarousel() {
  const [active, setActive] = useState(0);

  const nextSlide = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  // Automatically change the slide.
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];
  const Icon = slide.icon;

  return (
    <section className="ogx-highlights" id="ogx-highlights">
      <div className="ogx-highlights-heading">
        <span>THE OGX DIFFERENCE</span>
        <h2>One space. More possibilities.</h2>
        <p>
          Everything your organization needs to keep people, email and
          resources connected.
        </p>
      </div>

      <div
        className="ogx-highlight-card"
        key={active}
        style={{ backgroundImage: `url("${slide.image}")` }}
      >
        <div className="ogx-highlight-overlay" />

        <div className="ogx-highlight-content">
          <div className="ogx-highlight-top">
            <div className="ogx-highlight-brand">
              <span className="ogx-highlight-logo">OGX<span>.</span></span>
              <span className="ogx-highlight-category">
                <Icon size={13} />
                {slide.label}
              </span>
            </div>

            <span className="ogx-highlight-count">
              0{active + 1} / 0{slides.length}
            </span>
          </div>

          <div className="ogx-highlight-message">
            <p>"{slide.quote}"</p>
          </div>

          <div className="ogx-highlight-bottom">
            <div className="ogx-highlight-stat">
              <strong>{slide.highlight}</strong>
              <span>{slide.detail}</span>
            </div>

            <div className="ogx-highlight-controls">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous highlight"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next highlight"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="ogx-highlight-progress">
        {slides.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-label={`Show ${item.label}`}
            className={active === index ? "active" : ""}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default HighlightsCarousel;
