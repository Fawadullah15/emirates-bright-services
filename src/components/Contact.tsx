import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:sales.emiratesbs@gmail.com?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <style>{`
        .contact-section {
          padding: 100px 0;
          background: white;
        }

        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 60px;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .info-card {
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(56, 189, 248, 0.05) 100%);
          padding: 30px;
          border-radius: 20px;
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .info-card:hover {
          border-color: var(--purple-light);
          transform: translateX(10px);
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.15);
        }

        .info-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin-bottom: 20px;
          box-shadow: 0 8px 20px rgba(139, 92, 246, 0.3);
        }

        .info-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 10px;
        }

        .info-detail {
          font-size: 16px;
          color: var(--gray-700);
          line-height: 1.8;
        }

        .info-detail a {
          color: var(--purple-primary);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .info-detail a:hover {
          color: var(--sky-blue);
        }

        .contact-form-wrapper {
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(56, 189, 248, 0.05) 100%);
          padding: 50px;
          border-radius: 25px;
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.1);
        }

        .form-title {
          font-size: 28px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 30px;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-label {
          display: block;
          font-size: 15px;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 10px;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 15px 20px;
          border: 2px solid var(--gray-200);
          border-radius: 12px;
          font-size: 16px;
          color: var(--gray-900);
          background: white;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: var(--purple-primary);
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 150px;
        }

        .submit-btn {
          width: 100%;
          padding: 18px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          color: white;
          border: none;
          border-radius: 50px;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(139, 92, 246, 0.4);
        }

        .submit-btn:active {
          transform: translateY(-1px);
        }

        .map-container {
          margin-top: 80px;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.15);
          height: 400px;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(56, 189, 248, 0.1) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 60px;
        }

        @media (max-width: 968px) {
          .contact-content {
            grid-template-columns: 1fr;
          }

          .contact-form-wrapper {
            padding: 35px 25px;
          }
        }
      `}</style>

      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="section-header fade-in">
            <div className="section-subtitle">GET IN TOUCH</div>
            <h2 className="section-title">Contact Us</h2>
            <p className="section-description">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="contact-content">
            <div className="contact-info fade-in">
              <div className="info-card">
                <div className="info-icon">📧</div>
                <h3 className="info-title">Email Us</h3>
                <div className="info-detail">
                  <a href="mailto:sales.emiratesbs@gmail.com">sales.emiratesbs@gmail.com</a>
                  <br />
                  Available 24/7
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📱</div>
                <h3 className="info-title">Call Us</h3>
                <div className="info-detail">
                  +971 50 123 4567<br />
                  +971 4 567 8901<br />
                  Mon - Sat: 8:00 AM - 8:00 PM
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📍</div>
                <h3 className="info-title">Visit Us</h3>
                <div className="info-detail">
                  Emirates Bright Services<br />
                  Business Bay, Dubai<br />
                  United Arab Emirates
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">⏰</div>
                <h3 className="info-title">Working Hours</h3>
                <div className="info-detail">
                  Monday - Friday: 8:00 AM - 8:00 PM<br />
                  Saturday: 9:00 AM - 6:00 PM<br />
                  Sunday: Closed
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper fade-in">
              <h3 className="form-title">Send Us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="John Doe"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="john@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell us about your cleaning needs..."
                    required
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Send Message 📨
                </button>
              </form>
            </div>
          </div>

          <div className="map-container fade-in">
            🗺️
          </div>
        </div>
      </section>
    </>
  );
}
