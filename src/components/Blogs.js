import React from 'react';
import { FaCalendarAlt, FaUser, FaArrowRight, FaRunning, FaHeart, FaBone, FaBrain } from 'react-icons/fa';
import './Blogs.css';

const Blogs = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Sports Injuries: Prevention and Treatment",
      excerpt: "Learn about common sports injuries, their causes, and effective prevention strategies to keep you active and healthy.",
      content: "Sports injuries are common among athletes and active individuals. Understanding the types of injuries, their causes, and proper treatment methods is crucial for effective recovery and prevention...",
      author: "Dr. Amol Kathar",
      date: "2024-01-15",
      readTime: "5 min read",
      category: "Sports Therapy",
      image: "sports-injury",
      icon: <FaRunning />
    },
    {
      id: 2,
      title: "Chronic Pain Management: A Holistic Approach",
      excerpt: "Explore comprehensive strategies for managing chronic pain through physiotherapy, lifestyle changes, and evidence-based treatments.",
      content: "Chronic pain affects millions of people worldwide and can significantly impact quality of life. A holistic approach combining physiotherapy, lifestyle modifications, and proper pain management techniques...",
      author: "Dr. Amol Kathar",
      date: "2024-01-10",
      readTime: "7 min read",
      category: "Pain Management",
      image: "pain-management",
      icon: <FaHeart />
    },
    {
      id: 3,
      title: "Post-Surgical Rehabilitation: Your Road to Recovery",
      excerpt: "Discover the importance of proper rehabilitation after surgery and how physiotherapy can accelerate your recovery process.",
      content: "Post-surgical rehabilitation is a critical component of the recovery process. Proper physiotherapy intervention can significantly improve outcomes, reduce complications, and help patients return to their normal activities...",
      author: "Dr. Amol Kathar",
      date: "2024-01-05",
      readTime: "6 min read",
      category: "Rehabilitation",
      image: "rehabilitation",
      icon: <FaBone />
    },
    {
      id: 4,
      title: "Neurological Physiotherapy: Restoring Function and Independence",
      excerpt: "Learn about specialized physiotherapy techniques for neurological conditions and how they help restore function and improve quality of life.",
      content: "Neurological physiotherapy focuses on treating patients with conditions affecting the nervous system. Through specialized techniques and exercises, we help patients regain function and independence...",
      author: "Dr. Amol Kathar",
      date: "2024-01-01",
      readTime: "8 min read",
      category: "Neurological Care",
      image: "neurological",
      icon: <FaBrain />
    },
    {
      id: 5,
      title: "Exercise Therapy: Building Strength and Flexibility",
      excerpt: "Understand the role of exercise therapy in physiotherapy and how customized exercise programs can improve your physical health.",
      content: "Exercise therapy is a cornerstone of physiotherapy treatment. Customized exercise programs help improve strength, flexibility, endurance, and overall physical function...",
      author: "Dr. Amol Kathar",
      date: "2023-12-28",
      readTime: "5 min read",
      category: "Exercise Therapy",
      image: "exercise-therapy",
      icon: <FaRunning />
    },
    {
      id: 6,
      title: "Geriatric Physiotherapy: Maintaining Independence in Later Life",
      excerpt: "Explore how physiotherapy helps elderly patients maintain mobility, prevent falls, and preserve independence as they age.",
      content: "Geriatric physiotherapy addresses the unique needs of elderly patients. Our specialized programs focus on maintaining mobility, preventing falls, and preserving independence...",
      author: "Dr. Amol Kathar",
      date: "2023-12-25",
      readTime: "6 min read",
      category: "Geriatric Care",
      image: "geriatric-care",
      icon: <FaHeart />
    }
  ];

  const categories = [
    { name: "All", count: blogPosts.length },
    { name: "Sports Therapy", count: blogPosts.filter(post => post.category === "Sports Therapy").length },
    { name: "Pain Management", count: blogPosts.filter(post => post.category === "Pain Management").length },
    { name: "Rehabilitation", count: blogPosts.filter(post => post.category === "Rehabilitation").length },
    { name: "Neurological Care", count: blogPosts.filter(post => post.category === "Neurological Care").length },
    { name: "Exercise Therapy", count: blogPosts.filter(post => post.category === "Exercise Therapy").length },
    { name: "Geriatric Care", count: blogPosts.filter(post => post.category === "Geriatric Care").length }
  ];

  return (
    <section id="blogs" className="blogs section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Health & Wellness Blog</h2>
          <p className="section-subtitle">
            Stay informed with expert insights on physiotherapy, health tips, and recovery strategies
          </p>
        </div>

        <div className="blog-categories">
          {categories.map((category, index) => (
            <button key={index} className="category-btn">
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        <div className="blogs-grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-image">
                <div className="image-placeholder">
                  {post.icon}
                  <span>{post.category}</span>
                </div>
                <div className="blog-category">
                  {post.category}
                </div>
              </div>
              
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">
                    <FaCalendarAlt /> {new Date(post.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                  <span className="blog-author">
                    <FaUser /> {post.author}
                  </span>
                  <span className="blog-read-time">
                    {post.readTime}
                  </span>
                </div>
                
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                
                <button className="read-more-btn">
                  Read More <FaArrowRight />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-cta">
          <div className="cta-content">
            <h3>Stay Updated with Health Tips</h3>
            <p>Subscribe to our newsletter for the latest physiotherapy insights and health tips delivered to your inbox.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email address" />
              <button className="btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
