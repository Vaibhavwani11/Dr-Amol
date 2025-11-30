import React, { useState } from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaCalendarAlt,
  FaUser,
  FaPaperPlane,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaLinkedin
} from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    appointmentType: 'consultation'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create SMS content with form data
    const smsContent = `Hi Dr. Amol Kathar,

I would like to book an appointment.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Appointment Type: ${formData.appointmentType}
Subject: ${formData.subject}

Message: ${formData.message}

Please contact me to schedule the appointment.

Thank you!`;

    // Encode the message for SMS
    const encodedMessage = encodeURIComponent(smsContent);
    const phoneNumber = '918275937283';
    
    // Open SMS app with pre-filled content
    const smsUrl = `sms:${phoneNumber}?body=${encodedMessage}`;
    window.open(smsUrl, '_blank');
    
    // Reset form after a short delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        appointmentType: 'consultation'
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: "Phone",
      details: ["+91 8275937283"],
      action: "Call Now"
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      details: ["dr.amol@physio.com", "info@dramol.com"],
      action: "Send Email"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Address",
      details: ["kharadi", "Pune - 411014", "Maharashtra, India"],
      action: "Get Directions"
    },
    {
      icon: <FaClock />,
      title: "Working Hours",
      details: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sunday: Emergency Only", "24/7 Emergency Support"],
      action: "Book Appointment"
    }
  ];

  const appointmentTypes = [
    { value: 'consultation', label: 'Initial Consultation' },
    { value: 'followup', label: 'Follow-up Session' },
    { value: 'emergency', label: 'Emergency Consultation' },
    { value: 'assessment', label: 'Assessment & Evaluation' }
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to start your recovery journey? Contact us today to schedule your consultation
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info-section">
            <h3>Contact Information</h3>
            <p>We're here to help you on your path to recovery. Reach out to us through any of the following channels:</p>
            
            <div className="contact-cards">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-icon">
                    {info.icon}
                  </div>
                  <div className="contact-details">
                    <h4>{info.title}</h4>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex}>{detail}</p>
                    ))}
                    {info.title === "Phone" ? (
                      <a href="tel:+918275937283" className="contact-action">
                        {info.action}
                      </a>
                    ) : info.title === "Email" ? (
                      <a href="mailto:dr.amol@physio.com" className="contact-action">
                        {info.action}
                      </a>
                    ) : (
                      <button className="contact-action">
                        {info.action}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="#" className="social-link" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
                <a href="#" className="social-link" aria-label="Facebook">
                  <FaFacebook />
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="form-header">
              <h3>Send us a Message</h3>
              <p>Fill out the form below and we'll get back to you within 24 hours</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    <FaUser /> Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">
                    <FaEnvelope /> Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">
                    <FaPhone /> Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="appointmentType">
                    <FaCalendarAlt /> Appointment Type
                  </label>
                  <select
                    id="appointmentType"
                    name="appointmentType"
                    value={formData.appointmentType}
                    onChange={handleInputChange}
                  >
                    {appointmentTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  placeholder="What is this regarding?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  placeholder="Tell us about your condition or how we can help you..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    Opening SMS...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="map-section">
          <h3>Find Us</h3>
          <div className="map-placeholder">
            <FaMapMarkerAlt className="map-icon" />
            <p>kharadi, Pune - 411014, Maharashtra, India</p>
            <button className="btn">Get Directions</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
