import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Certifications.css';

const CERTS = [
  {
    id: 1,
    title: 'Oracle Certified Advanced Associate',
    issuer: 'Oracle Corporation',
    icon: '🏅',
    color: '#f89820',
    desc: 'Advanced certification demonstrating proficiency in Oracle technologies and database concepts.',
    skills: ['Oracle DB', 'SQL', 'PL/SQL'],
  },
  {
    id: 2,
    title: 'Human-Computer Interaction',
    issuer: 'NPTEL · IIT',
    icon: '🎓',
    color: '#8b5cf6',
    desc: 'Comprehensive course covering UX principles, user research methods, and interface design strategies.',
    skills: ['UX Design', 'User Research', 'Interface Design'],
  },
];

export default function Certifications() {
  const ref = useScrollReveal();
  return (
    <section className="certifications" id="certifications">
      <div className="container">
        <div className="certifications__header fade-in-up" ref={ref}>
          <span className="section-label">// achievements</span>
          <h2 className="section-title">Certifications & <span>Credentials</span></h2>
          <div className="divider" />
        </div>

        <div className="certs__grid">
          {CERTS.map((cert) => (
            <div className="cert-card glass-card" key={cert.id} style={{ '--cert-color': cert.color }}>
              <div className="cert-card__accent" />
              <div className="cert-card__icon">{cert.icon}</div>
              <div className="cert-card__body">
                <span className="cert-card__issuer">{cert.issuer}</span>
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__desc">{cert.desc}</p>
                <div className="cert-card__skills">
                  {cert.skills.map(s => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="cert-card__badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6"/>
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
                </svg>
                Certified
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
