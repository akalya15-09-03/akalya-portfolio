import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Skills.css';

const SKILL_CATEGORIES = [
  {
    category: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'Java', level: 85, color: '#f89820' },
      { name: 'JavaScript', level: 80, color: '#f7df1e' },
    ]
  },
  {
    category: 'Frontend',
    icon: '◈',
    skills: [
      { name: 'React.js', level: 82, color: '#61dafb' },
      { name: 'HTML5', level: 92, color: '#e34f26' },
      { name: 'CSS3', level: 88, color: '#1572b6' },
    ]
  },
  {
    category: 'Backend',
    icon: '⚙',
    skills: [
      { name: 'Spring Boot', level: 78, color: '#6db33f' },
    ]
  },
  {
    category: 'Database',
    icon: '🗄',
    skills: [
      { name: 'MySQL', level: 80, color: '#4479a1' },
    ]
  },
  {
    category: 'Tools',
    icon: '🛠',
    skills: [
      { name: 'Git', level: 82, color: '#f05032' },
      { name: 'VS Code', level: 90, color: '#007acc' },
    ]
  },
];

function SkillBar({ name, level, color }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{ '--target': `${level}%`, '--color': color }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useScrollReveal();
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="skills__header fade-in-up" ref={ref}>
          <span className="section-label">// tech stack</span>
          <h2 className="section-title">Skills & <span>Technologies</span></h2>
          <div className="divider" />
          <p className="skills__subtitle">
            Technologies I work with to build full-stack web applications.
          </p>
        </div>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((cat) => (
            <div className="skill-category glass-card" key={cat.category}>
              <div className="skill-category__header">
                <span className="skill-category__icon">{cat.icon}</span>
                <h3 className="skill-category__name">{cat.category}</h3>
              </div>
              <div className="skill-category__bars">
                {cat.skills.map(s => (
                  <SkillBar key={s.name} {...s} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech pills */}
        <div className="tech-pills">
          {['Java', 'JavaScript', 'React.js', 'Spring Boot', 'MySQL', 'HTML5', 'CSS3', 'Git', 'VS Code', 'REST API', 'DSA'].map(t => (
            <span className="tech-pill" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
