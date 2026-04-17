import profilePic from './aniruddha.png';
import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const skills = [
    { name: 'HTML5', icon: '🌐', color: '#FF6347' },
    { name: 'CSS3', icon: '🎨', color: '#4169E1' },
    { name: 'JavaScript', icon: '⚡', color: '#FFD700' },
    { name: 'React', icon: '⚛️', color: '#00CED1' },
    { name: 'Python', icon: '🐍', color: '#4B8BF5' },
    { name: 'C++', icon: '💻', color: '#00008B' },
    { name: 'VS Code', icon: '💾', color: '#007FFF' },
    { name: 'Git', icon: '🔧', color: '#FF8C00' }
  ];

  const projects = [
    {
      title: 'PolyMate AI Chatbot',
      desc: 'An intelligent assistant designed for academic support and learning assistance.',
      tech: 'React & OpenAI',
      github: '#',
      demo: '#'
    },
    {
      title: 'WordCraft AI',
      desc: 'A sophisticated content generation tool leveraging AI for creative writing.',
      tech: 'Python & NLP',
      github: '#',
      demo: '#'
    },
    {
      title: 'Hangman Game',
      desc: 'Classic word-guessing game reimagined with modern UI and engaging interactions.',
      tech: 'JavaScript & CSS',
      github: '#',
      demo: '#'
    },
    {
      title: 'Jarvis AI Assistant',
      desc: 'Jarvis AI Assistant is a Python-based virtual assistant featuring advanced speech recognition and real-time system monitoring. It provides hands-free control, automated battery health alerts, and voice-activated task management to streamline workflow.',
      tech: 'Python & Speech Recognition',
      github: '#',
      demo: '#'
    },
    {
      title: 'Portfolio Website',
      desc: 'A sleek, responsive personal portfolio with glassmorphism design elements.',
      tech: 'React & CSS3',
      github: '#',
      demo: '#'
    }
  ];

  return (
    <div className="portfolio">
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo">
          Aniruddha<span className="dot">.</span>
        </div>
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
        <button 
          className="menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Hi, I'm <span className="accent">Aniruddha Kasar</span></h1>
          <p className="hero-subtitle">
            Dedicated student and lifelong learner, constantly exploring new technologies to build impactful projects
          </p>
          <div className="cta-buttons">
            <a href="/" className="btn btn-primary">Download CV</a>
            <a href="#projects" className="btn btn-secondary">View Work</a>
          </div>
        </div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-container">
          <div className="about-image">
            <img 
              src={profilePic}
              alt="Aniruddha Kasar" 
              className="profile-image"
            />
            <h3 className="profile-name">Aniruddha Kasar</h3>
          </div>
          <div className="about-content">
            <h2>About Me</h2>
            <p>
              I'm a passionate full-stack developer and computer engineer dedicated to creating innovative solutions 
              that bridge the gap between design and functionality. With expertise in modern web technologies and AI, 
              I craft seamless digital experiences.
            </p>
            <p>
              My journey in tech has been driven by curiosity and a desire to solve real-world problems through code. 
              From building AI-powered applications to developing responsive web interfaces, I'm committed to continuous 
              learning and excellence.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>15+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>100%</h3>
                <p>Dedication</p>
              </div>
              <div className="stat">
                <h3>∞</h3>
                <p>Learning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2>Technical Stack</h2>
        <div className="skills-grid">
          {skills.map((skill, idx) => (
            <div key={idx} className="skill-card glass-effect" style={{'--skill-color': skill.color}}>
              <div className="skill-icon">{skill.icon}</div>
              <div className="skill-name">{skill.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card glass-effect">
              <div className="project-header">
                <h3>{project.title}</h3>
              </div>
              <p className="project-desc">{project.desc}</p>
              <p className="project-tech">{project.tech}</p>
              <div className="project-links">
                <a href={project.github} className="project-link">GitHub</a>
                <a href={project.demo} className="project-link">Demo</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Let's Connect</h2>
        <div className="contact-container">
          <form className="contact-form glass-effect" onSubmit={handleContactSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleContactChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleContactChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleContactChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
          <div className="social-links">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <span>🔗</span>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <span>𝕏</span>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <span>🐙</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Aniruddha Kasar. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
