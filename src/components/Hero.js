import React from 'react';
import { FaPhone, FaCalendarAlt, FaMapMarkerAlt, FaAward, FaUserMd, FaClock } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <FaAward className="badge-icon" />
              <span>Licensed Physiotherapist</span>
            </div>
            
            <h1 className="hero-title">
              Expert Physiotherapy Care by
              <span className="highlight"> Dr. Amol Kathar</span>
            </h1>
            
                <p className="hero-description">
                  Specialized in neurological rehabilitation, pain management, and recovery therapy. 
                  With over 3 years of experience, I provide personalized treatment plans 
                  to help you recover and maintain optimal physical health.
                </p>
            
            <div className="hero-stats">
              <div className="stat">
                <FaUserMd className="stat-icon" />
                <div>
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Patients Treated</span>
                </div>
              </div>
              <div className="stat">
                <FaClock className="stat-icon" />
                <div>
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
              </div>
            </div>
            
            <div className="hero-buttons">
              <button className="btn" onClick={scrollToContact}>
                <FaCalendarAlt /> Book Appointment
              </button>
              <a href="tel:+918275937283" className="btn btn-secondary">
                <FaPhone /> Call Now
              </a>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="doctor-image">
              <div className="image-placeholder">
                <FaUserMd className="placeholder-icon" />
                <span>Dr. Amol Kathar</span>
              </div>
            </div>
            
            <div className="floating-cards">
              <div className="floating-card card-1">
                <FaMapMarkerAlt className="card-icon" />
                <div>
                  <span className="card-title">Location</span>
                  <span className="card-text">Pune, Maharashtra</span>
                </div>
              </div>
              
              <div className="floating-card card-2">
                <FaClock className="card-icon" />
                <div>
                  <span className="card-title">Timings</span>
                  <span className="card-text">Mon-Sat: 9AM-7PM</span>
                </div>
              </div>
              
              <div className="floating-card card-3">
                <FaAward className="card-icon" />
                <div>
                  <span className="card-title">Specialization</span>
                  <span className="card-text">Neurological & Pain Therapy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
