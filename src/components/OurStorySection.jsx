import React from 'react';

export default function OurStorySection({ label = "Our Story", headline, highlight, ctaText = "About Us", ctaHref = "/about" }) {
  return (
    <section className="our-story-section">
      <div className="our-story-content">
        <div className="our-story-label">{label}</div>
        <div className="our-story-main">
          <p className="our-story-headline">
            {headline} <span className="highlight-text">{highlight}</span>
          </p>
        </div>
        <div className="our-story-cta">
          <a href={ctaHref} className="about-us-link">
            {ctaText}
            <span className="arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
