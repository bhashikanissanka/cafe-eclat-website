import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-content">
        <div className="container">
          <div className="hero-text">
            <h1 className="hero-title fade-in-up">Café Éclat</h1>
            <p className="hero-subtitle fade-in-up">
              Taste the authentic flavors of our community
            </p>
            <Link to="/menu" className="btn-primary fade-in-up">
              Explore our Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;