import React from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaArrowUp,
  FaUserMd,
  FaHeart,
  FaAward
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Blogs', id: 'blogs' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' }
  ];

  const services = [
    'Sports Physiotherapy',
    'Pain Management',
    'Musculoskeletal Therapy',
    'Neurological Rehabilitation',
    'Pediatric Physiotherapy',
    'Geriatric Care'
  ];

  const contactInfo = [
    {
      icon: <FaPhone />,
      text: '+91 8275937283'
    },
    {
      icon: <FaEnvelope />,
      text: 'dr.amol@physio.com'
    },
    {
      icon: <FaMapMarkerAlt />,
      text: 'kharadi, Pune - 411014, Maharashtra, India'
    },
    {
      icon: <FaClock />,
      text: 'Mon - Sat: 9:00 AM - 7:00 PM'
    }
  ];

  const socialLinks = [
    { icon: <FaFacebook />, url: '#', name: 'Facebook' },
    { icon: <FaInstagram />, url: '#', name: 'Instagram' },
    { icon: <FaLinkedin />, url: '#', name: 'LinkedIn' },
    { icon: <FaWhatsapp />, url: '#', name: 'WhatsApp' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">
                <FaUserMd />
              </div>
              <div className="logo-text">
                <h3>Dr. Amol Kathar</h3>
                <span>Physiotherapist</span>
              </div>
            </div>
            <p className="footer-description">
              Dedicated to providing exceptional physiotherapy care with a patient-centered approach. 
              Your health and recovery are our top priorities.
            </p>
            <div className="footer-stats">
              <div className="stat">
                <FaHeart className="stat-icon" />
                <span>500+ Happy Patients</span>
              </div>
              <div className="stat">
                <FaAward className="stat-icon" />
                <span>3+ Years Experience</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.id)}
                    className="footer-link"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Services</h4>
            <ul className="footer-links">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="footer-link">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <div className="contact-icon">{info.icon}</div>
                  <span>{info.text}</span>
                </div>
              ))}
            </div>
            <div className="social-links">
              <h5>Follow Us</h5>
              <div className="social-icons">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.url} 
                    className="social-link"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 Dr. Amol Kathar. All rights reserved.</p>
              <p>Designed with ❤️ for better healthcare</p>
            </div>
            <div className="footer-legal">
              <button className="legal-link">Privacy Policy</button>
              <button className="legal-link">Terms of Service</button>
              <button className="legal-link">Disclaimer</button>
            </div>
          </div>
        </div>
      </div>

      <button className="scroll-to-top" onClick={scrollToTop}>
        <FaArrowUp />
      </button>
    </footer>
  );
};

export default Footer;
