import React, { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Projects.css';

const PROJECTS = [
  {
    id: 1,
    title: 'Blood Donation Management System',
    emoji: '🩸',
    description:
      'A full-stack web application that bridges the gap between blood donors and recipients. Features real-time donor availability, request management, and admin dashboard for blood bank coordination.',
    tech: ['React.js', 'Spring Boot', 'MySQL', 'REST API'],
    features: [
      'Donor & recipient registration portal',
      'Real-time blood availability search',
      'Request management workflow',
      'Admin dashboard with analytics',
      'Database-driven donor matching',
    ],
    color: '#ef4444',
    github: 'https://github.com/akalya15-09-03',
    category: 'Full Stack',
  },
  {
    id: 2,
    title: 'Quiz Practice Application',
    emoji: '📝',
    description:
      'An interactive quiz platform designed to help students practice and assess their knowledge. Features multiple categories, timed quizzes, score tracking, and detailed performance analytics.',
    tech: ['React.js', 'JavaScript', 'CSS3', 'Spring Boot'],
    features: [
      'Multiple question categories',
      'Timer-based quiz sessions',
      'Real-time score tracking',
      'Performance analytics dashboard',
      'User-friendly responsive UI',
    ],
    color: '#8b5cf6',
    github: 'https://github.com/akalya15-09-03',
    category: 'Web App',
  },
];

export default function Projects() {
  const ref = useScrollReveal();
  const [hovered, setHovered] = useState(null);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="projects__header fade-in-up" ref={ref}>
          <span className="section-label">// my work</span>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="divider" />
          <p className="projects__subtitle">
            Real-world applications built with production-ready technologies.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((proj) => (
            <article
              className={`project-card glass-card ${hovered === proj.id ? 'project-card--hovered' : ''}`}
              key={proj.id}
              onMouseEnter={() => setHovered(proj.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--accent': proj.color }}
            >
              {/* Top bar */}
              <div className="project-card__topbar">
                <div className="project-card__dots">
                  <span /><span /><span />
                </div>
                <span className="project-card__category">{proj.category}</span>
              </div>

              {/* Header */}
              <div className="project-card__header">
                <span className="project-card__emoji">{proj.emoji}</span>
                <div>
                  <h3 className="project-card__title">{proj.title}</h3>
                </div>
              </div>

              {/* Description */}
              <p className="project-card__desc">{proj.description}</p>

              {/* Features */}
              <ul className="project-card__features">
                {proj.features.map((f) => (
                  <li key={f}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="project-card__tech">
                {proj.tech.map((t) => (
                  <span className="project-card__tech-badge" key={t}>{t}</span>
                ))}
              </div>

              {/* Actions */}
              <div className="project-card__actions">
                <a href={proj.github} target="_blank" rel="noreferrer" className="project-card__btn project-card__btn--outline">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                  </svg>
                  View Code
                </a>
                <a href={proj.github} target="_blank" rel="noreferrer" className="project-card__btn project-card__btn--primary">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
