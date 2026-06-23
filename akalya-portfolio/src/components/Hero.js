import React, { useEffect, useRef } from 'react';
import './Hero.css';

const ROLES = ['Full Stack Developer', 'Java Developer', 'DSA Practitioner', 'Problem Solver'];

export default function Hero() {
  const roleRef = useRef(null);
  const indexRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const type = () => {
      const current = ROLES[indexRef.current];
      if (!deletingRef.current) {
        charRef.current++;
        if (roleRef.current) roleRef.current.textContent = current.slice(0, charRef.current);
        if (charRef.current === current.length) {
          deletingRef.current = true;
          timerRef.current = setTimeout(type, 1800);
          return;
        }
      } else {
        charRef.current--;
        if (roleRef.current) roleRef.current.textContent = current.slice(0, charRef.current);
        if (charRef.current === 0) {
          deletingRef.current = false;
          indexRef.current = (indexRef.current + 1) % ROLES.length;
        }
      }
      timerRef.current = setTimeout(type, deletingRef.current ? 60 : 90);
    };
    timerRef.current = setTimeout(type, 400);
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Animated background grid */}
      <div className="hero__grid" aria-hidden="true" />
      {/* Glowing orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />

      <div className="hero__content">
        <span className="hero__greeting">
          <span className="hero__dot" />
          Available for opportunities
        </span>

        <h1 className="hero__name">
          Hi, I'm <span className="hero__name-highlight">AKALYA R</span>
        </h1>

        <div className="hero__role-wrapper">
          <span className="hero__role-prefix">I'm a </span>
          <span className="hero__role-typed" ref={roleRef} />
          <span className="hero__cursor">|</span>
        </div>

        <p className="hero__tagline">
          <span className="tagline-segment">Code.</span>
          <span className="tagline-segment">Solve.</span>
          <span className="tagline-segment">Build.</span>
          <span className="tagline-segment tagline-segment--last">Repeat.</span>
        </p>

        <p className="hero__bio">
          CSE student crafting full-stack web applications with React & Spring Boot. 
          Passionate about clean architecture and solving real-world problems through code.
        </p>

        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
            View Projects
          </a>
          <a href="#contact" className="btn btn--outline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Contact Me
          </a>
          <a href="#" className="btn btn--ghost" onClick={(e) => { e.preventDefault(); alert('Resume download coming soon!'); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Resume
          </a>
        </div>

        <div className="hero__stats">
          <div className="stat">
            <span className="stat__value">2+</span>
            <span className="stat__label">Projects Built</span>
          </div>
          <div className="stat__divider" />
          <div className="stat">
            <span className="stat__value">5+</span>
            <span className="stat__label">Technologies</span>
          </div>
          <div className="stat__divider" />
          <div className="stat">
            <span className="stat__value">1</span>
            <span className="stat__label">Internship</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
