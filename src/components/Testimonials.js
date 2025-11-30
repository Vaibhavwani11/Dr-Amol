import React, { useState } from 'react';
import { FaStar, FaQuoteLeft, FaUser, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      age: 45,
      condition: "Lower Back Pain",
      rating: 5,
      text: "Dr. Kathar's treatment completely transformed my life. After years of chronic back pain, I can now move freely without discomfort. His personalized approach and expertise are truly remarkable.",
      treatment: "Manual Therapy & Exercise Program",
      duration: "3 months",
      image: "patient1"
    },
    {
      id: 2,
      name: "Priya Sharma",
      age: 45,
      condition: "Stroke Recovery",
      rating: 5,
      text: "After my stroke, I thought I would never walk again. Dr. Kathar's neurological rehabilitation program gave me hope and helped me regain my independence. I'm forever grateful.",
      treatment: "Neurological Rehabilitation",
      duration: "6 months",
      image: "patient2"
    },
    {
      id: 3,
      name: "Suresh Patel",
      age: 68,
      condition: "Parkinson's Disease",
      rating: 5,
      text: "Living with Parkinson's was challenging, but Dr. Kathar's specialized neurological therapy has significantly improved my mobility and quality of life. His expertise in neurological conditions is exceptional.",
      treatment: "Neurological Physiotherapy",
      duration: "8 months",
      image: "patient3"
    },
    {
      id: 4,
      name: "Anita Desai",
      age: 55,
      condition: "Arthritis Management",
      rating: 5,
      text: "Living with arthritis was challenging, but Dr. Kathar's pain management techniques and exercise therapy have significantly improved my quality of life. I can now enjoy daily activities without constant pain.",
      treatment: "Pain Management & Hydrotherapy",
      duration: "5 months",
      image: "patient4"
    },
    {
      id: 5,
      name: "Vikram Singh",
      age: 28,
      condition: "Workplace Injury",
      rating: 5,
      text: "My workplace injury left me unable to perform my job duties. Dr. Kathar's comprehensive rehabilitation program helped me return to work with improved ergonomics and strength.",
      treatment: "Workplace Rehabilitation",
      duration: "2 months",
      image: "patient5"
    },
    {
      id: 6,
      name: "Meera Joshi",
      age: 42,
      condition: "Post-Surgical Recovery",
      rating: 5,
      text: "After my shoulder surgery, I was worried about my recovery. Dr. Kathar's post-surgical rehabilitation program exceeded my expectations. I regained full range of motion and strength.",
      treatment: "Post-Surgical Rehabilitation",
      duration: "3 months",
      image: "patient6"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Patients" },
    { number: "3+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];


  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Patient Success Stories</h2>
          <p className="section-subtitle">
            Hear from our patients about their recovery journeys and the positive impact of our physiotherapy treatments
          </p>
        </div>

        <div className="testimonials-stats">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="testimonials-slider">
          <div className="slider-container">
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="patient-avatar">
                  <FaUser />
                </div>
                <div className="patient-info">
                  <h4>{testimonials[currentTestimonial].name}</h4>
                  <p>{testimonials[currentTestimonial].age} years • {testimonials[currentTestimonial].condition}</p>
                  <div className="rating">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <FaStar key={i} className="star" />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="testimonial-content">
                <div className="quote-icon">
                  <FaQuoteLeft />
                </div>
                <blockquote className="testimonial-text">
                  {testimonials[currentTestimonial].text}
                </blockquote>
              </div>
              
              <div className="treatment-info">
                <div className="treatment-detail">
                  <strong>Treatment:</strong> {testimonials[currentTestimonial].treatment}
                </div>
                <div className="treatment-detail">
                  <strong>Duration:</strong> {testimonials[currentTestimonial].duration}
                </div>
              </div>
            </div>
          </div>
          
          <div className="slider-controls">
            <button className="slider-btn prev-btn" onClick={prevTestimonial}>
              <FaChevronLeft />
            </button>
            <button className="slider-btn next-btn" onClick={nextTestimonial}>
              <FaChevronRight />
            </button>
          </div>
          
          <div className="slider-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => goToTestimonial(index)}
              />
            ))}
          </div>
        </div>

        <div className="testimonials-cta">
          <div className="cta-content">
            <h3>Ready to Start Your Recovery Journey?</h3>
            <p>Join hundreds of satisfied patients who have regained their health and mobility with our expert physiotherapy care.</p>
            <button className="btn" onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}>
              Book Your Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

