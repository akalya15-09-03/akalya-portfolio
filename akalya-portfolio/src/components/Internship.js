import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Internship.css';

export default function Internship() {
  const ref = useScrollReveal();
  return (
    <section className="internship" id="internship">
      <div className="container">
        <div className="internship__header fade-in-up" ref={ref}>
          <span className="section-label">// experience</span>
          <h2 className="section-title">Internship <span>Experience</span></h2>
          <div className="divider" />
        </div>

        <div className="timeline">
          <div className="timeline__line" />

          <div className="timeline__item glass-card">
            <div className="timeline__dot">
              <span>🌐</span>
            </div>
            <div className="timeline__content">
              <div className="timeline__meta">
                <span className="timeline__year">2024</span>
                <span className="timeline__badge">Internship</span>
              </div>
              <h3 className="timeline__title">Next Generation Data Networking</h3>
              <p className="timeline__company">Industry Training Program · Tamil Nadu, India</p>
              <p className="timeline__desc">
                Gained hands-on experience in modern data networking concepts and real-world implementation strategies. 
                Explored next-generation networking architectures, protocols, and technologies used in enterprise environments.
              </p>
              <div className="timeline__skills">
                <span>Networking Fundamentals</span>
                <span>Data Communication</span>
                <span>Protocol Analysis</span>
                <span>Network Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
