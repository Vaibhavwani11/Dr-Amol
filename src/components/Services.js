import React from 'react';
import { 
  FaRunning, 
  FaHeart, 
  FaUserMd, 
  FaBone, 
  FaBrain, 
  FaChild, 
  FaWheelchair, 
  FaThermometerHalf,
  FaHands,
  FaDumbbell,
  FaWater,
  FaWaveSquare
} from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaBrain />,
      title: "Neurological Rehabilitation",
      description: "Specialized treatment for neurological conditions including stroke, Parkinson's disease, spinal cord injuries, and brain trauma.",
      features: ["Stroke Rehabilitation", "Balance Training", "Coordination Exercises", "Functional Training"]
    },
    {
      icon: <FaHeart />,
      title: "Pain Management",
      description: "Comprehensive pain relief solutions for chronic conditions, acute injuries, and post-surgical rehabilitation.",
      features: ["Chronic Pain Relief", "Acute Injury Treatment", "Post-Surgical Care", "Pain Education"]
    },
    {
      icon: <FaBone />,
      title: "Musculoskeletal Therapy",
      description: "Treatment for bone, muscle, and joint disorders including arthritis, osteoporosis, and mobility issues.",
      features: ["Joint Mobilization", "Muscle Strengthening", "Posture Correction", "Mobility Training"]
    },
    {
      icon: <FaBrain />,
      title: "Neurological Rehabilitation",
      description: "Specialized care for patients with neurological conditions like stroke, Parkinson's, and spinal cord injuries.",
      features: ["Balance Training", "Coordination Exercises", "Functional Training", "Adaptive Techniques"]
    },
    {
      icon: <FaChild />,
      title: "Pediatric Physiotherapy",
      description: "Age-appropriate treatment for children with developmental delays, injuries, and congenital conditions.",
      features: ["Developmental Assessment", "Play-based Therapy", "Family Education", "School Integration"]
    },
    {
      icon: <FaWheelchair />,
      title: "Geriatric Care",
      description: "Specialized care for elderly patients focusing on fall prevention, mobility, and maintaining independence.",
      features: ["Fall Prevention", "Balance Training", "Strength Building", "Daily Living Skills"]
    }
  ];

  const treatments = [
    {
      icon: <FaHands />,
      title: "Manual Therapy",
      description: "Hands-on techniques for joint mobilization and soft tissue manipulation"
    },
    {
      icon: <FaDumbbell />,
      title: "Exercise Therapy",
      description: "Customized exercise programs for strength, flexibility, and endurance"
    },
    {
      icon: <FaThermometerHalf />,
      title: "Electrotherapy",
      description: "Advanced electrical stimulation for pain relief and muscle activation"
    },
    {
      icon: <FaWater />,
      title: "Hydrotherapy",
      description: "Water-based exercises for low-impact rehabilitation and recovery"
    },
    {
      icon: <FaWaveSquare />,
      title: "Shockwave Therapy",
      description: "High-energy sound waves for chronic pain and tissue healing"
    },
    {
      icon: <FaUserMd />,
      title: "Dry Needling",
      description: "Precise needle insertion for trigger point therapy and pain relief"
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive physiotherapy solutions tailored to your specific needs and recovery goals
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="treatments-section">
          <h3>Treatment Modalities</h3>
          <p className="treatments-subtitle">
            We utilize evidence-based treatment techniques to ensure optimal recovery
          </p>
          
          <div className="treatments-grid">
            {treatments.map((treatment, index) => (
              <div key={index} className="treatment-card">
                <div className="treatment-icon">
                  {treatment.icon}
                </div>
                <h4>{treatment.title}</h4>
                <p>{treatment.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="service-cta">
          <div className="cta-content">
            <h3>Ready to Start Your Recovery Journey?</h3>
            <p>Book a consultation today and let us create a personalized treatment plan for you.</p>
            <button className="btn" onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}>
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
