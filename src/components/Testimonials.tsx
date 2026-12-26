import { useState, useEffect } from 'react';

export function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: 'Ahmed Al Maktoum',
      role: 'Homeowner, Dubai',
      image: '👨‍💼',
      text: 'EBS has been cleaning our villa for over a year now. Their attention to detail is outstanding, and the staff is always professional and courteous. Highly recommended!',
      rating: 5
    },
    {
      name: 'Sarah Johnson',
      role: 'Office Manager, Abu Dhabi',
      image: '👩‍💼',
      text: 'We contracted EBS for our office cleaning needs and they have exceeded all expectations. The office is always spotless and their team is incredibly reliable.',
      rating: 5
    },
    {
      name: 'Mohammed Hassan',
      role: 'Restaurant Owner, Sharjah',
      image: '👨‍🍳',
      text: 'As a restaurant owner, cleanliness is paramount. EBS provides exceptional deep cleaning services that meet the highest standards. Their team is thorough and efficient.',
      rating: 5
    },
    {
      name: 'Fatima Abdullah',
      role: 'Homeowner, Ajman',
      image: '👩',
      text: 'I hired EBS for a deep cleaning service and I was amazed by the results. They transformed my home! The team was friendly, punctual, and very professional.',
      rating: 5
    },
    {
      name: 'David Smith',
      role: 'Property Manager, Dubai Marina',
      image: '👨',
      text: 'EBS handles the cleaning for all our rental properties. They are dependable, thorough, and always deliver excellent results. Great communication and service!',
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <style>{`
        .testimonials-section {
          padding: 100px 0;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(56, 189, 248, 0.05) 100%);
          position: relative;
          overflow: hidden;
        }

        .testimonials-container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .testimonials-carousel {
          position: relative;
          margin-top: 60px;
        }

        .testimonial-track {
          display: flex;
          transition: transform 0.5s ease;
        }

        .testimonial-slide {
          min-width: 100%;
          padding: 0 20px;
        }

        .testimonial-card {
          background: white;
          padding: 50px;
          border-radius: 25px;
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.15);
          text-align: center;
          position: relative;
        }

        .quote-icon {
          font-size: 60px;
          color: var(--purple-light);
          opacity: 0.3;
          margin-bottom: 20px;
        }

        .testimonial-text {
          font-size: 20px;
          line-height: 1.8;
          color: var(--gray-700);
          margin-bottom: 35px;
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }

        .author-image {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
        }

        .author-info {
          text-align: center;
        }

        .author-name {
          font-size: 20px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 5px;
        }

        .author-role {
          font-size: 15px;
          color: var(--gray-700);
        }

        .rating {
          display: flex;
          gap: 5px;
          justify-content: center;
          margin-top: 10px;
          font-size: 20px;
        }

        .star {
          color: #fbbf24;
        }

        .carousel-controls {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 20px;
          margin-top: 40px;
        }

        .carousel-arrow {
          background: white;
          border: 2px solid var(--purple-primary);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 20px;
          color: var(--purple-primary);
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
        }

        .carousel-arrow:hover {
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          color: white;
          transform: scale(1.1);
        }

        .carousel-dots {
          display: flex;
          gap: 10px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--gray-300);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          width: 30px;
          border-radius: 6px;
        }

        @media (max-width: 768px) {
          .testimonial-card {
            padding: 35px 25px;
          }

          .testimonial-text {
            font-size: 17px;
          }

          .quote-icon {
            font-size: 40px;
          }
        }
      `}</style>

      <section id="testimonials" className="testimonials-section">
        <div className="testimonials-container">
          <div className="section-header fade-in">
            <div className="section-subtitle">CLIENT FEEDBACK</div>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-description">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="testimonials-carousel">
            <div className="testimonial-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-slide">
                  <div className="testimonial-card">
                    <div className="quote-icon">"</div>
                    <p className="testimonial-text">{testimonial.text}</p>
                    <div className="testimonial-author">
                      <div className="author-image">{testimonial.image}</div>
                      <div className="author-info">
                        <div className="author-name">{testimonial.name}</div>
                        <div className="author-role">{testimonial.role}</div>
                        <div className="rating">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <span key={i} className="star">⭐</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="carousel-controls">
              <button className="carousel-arrow" onClick={prevSlide}>←</button>
              <div className="carousel-dots">
                {testimonials.map((_, index) => (
                  <div
                    key={index}
                    className={`dot ${currentSlide === index ? 'active' : ''}`}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>
              <button className="carousel-arrow" onClick={nextSlide}>→</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
