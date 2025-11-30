import React from 'react';
import { FaGraduationCap, FaAward, FaUserMd, FaHeart, FaStethoscope, FaUsers, FaBrain } from 'react-icons/fa';
import './About.css';

const About = () => {
  const qualifications = [
    {
      icon: <FaGraduationCap />,
      title: "Master's in Physiotherapy",
      description: "Specialized in Neurological Physiotherapy from KEM, Mumbai"
    },
    {
      icon: <FaAward />,
      title: "Certified Neurological Therapist",
      description: "Advanced certification in neurological rehabilitation"
    },
    {
      icon: <FaStethoscope />,
      title: "Pain Management Expert",
      description: "Specialized in chronic pain and rehabilitation"
    }
  ];

  const achievements = [
    { number: "500+", label: "Patients Treated" },
    { number: "3+", label: "Years Experience" },
    { number: "24/7", label: "Emergency Support" }
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Dr. Amol Kathar</h2>
          <p className="section-subtitle">
            Dedicated to providing exceptional physiotherapy care with a patient-centered approach
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className="about-intro">
              <h3>Your Trusted Physiotherapy Partner</h3>
              <p>
                Dr. Amol Kathar is a highly qualified and experienced physiotherapist 
                with over 3 years of dedicated practice in the field. He specializes in 
                neurological rehabilitation, musculoskeletal disorders, and pain management, helping 
                patients achieve optimal recovery and improved quality of life.
              </p>
              <p>
                With a patient-centered approach, Dr. Kathar combines evidence-based 
                treatment methods with personalized care plans. His expertise spans 
                across various therapeutic techniques including manual therapy, exercise 
                prescription, and modern rehabilitation protocols.
              </p>
            </div>

            <div className="qualifications">
              <h4>Professional Qualifications</h4>
              <div className="qualification-list">
                {qualifications.map((qual, index) => (
                  <div key={index} className="qualification-item">
                    <div className="qual-icon">{qual.icon}</div>
                    <div className="qual-content">
                      <h5>{qual.title}</h5>
                      <p>{qual.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="approach">
              <h4>Treatment Philosophy</h4>
              <div className="approach-points">
                <div className="approach-point">
                  <FaHeart className="point-icon" />
                  <span>Patient-centered care with personalized treatment plans</span>
                </div>
                <div className="approach-point">
                  <FaUserMd className="point-icon" />
                  <span>Evidence-based practice with latest therapeutic techniques</span>
                </div>
                <div className="approach-point">
                  <FaUsers className="point-icon" />
                  <span>Holistic approach focusing on overall well-being</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-stats">
            <div className="stats-grid">
              {achievements.map((achievement, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-number">{achievement.number}</div>
                  <div className="stat-label">{achievement.label}</div>
                </div>
              ))}
            </div>

            <div className="about-image">
              <div className="image-placeholder">
                <FaUserMd className="placeholder-icon" />
                <span>Dr. Amol Kathar</span>
                <p>Licensed Physiotherapist</p>
              </div>
            </div>
          </div>
        </div>

        <div className="specializations">
          <h3>Areas of Specialization</h3>
          <div className="specialization-grid">
            <div className="specialization-item">
              <FaBrain className="spec-icon" />
              <h4>Neurological Rehabilitation</h4>
              <p>Specialized care for stroke, Parkinson's, and neurological conditions</p>
            </div>
            <div className="specialization-item">
              <FaHeart className="spec-icon" />
              <h4>Pain Management</h4>
              <p>Chronic pain relief and management strategies</p>
            </div>
            <div className="specialization-item">
              <FaUserMd className="spec-icon" />
              <h4>Post-Surgical Rehab</h4>
              <p>Recovery programs after surgical procedures</p>
            </div>
            <div className="specialization-item">
              <FaGraduationCap className="spec-icon" />
              <h4>Geriatric Care</h4>
              <p>Specialized care for elderly patients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
