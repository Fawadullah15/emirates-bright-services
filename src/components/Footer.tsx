export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        .footer {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          color: white;
          padding: 80px 0 30px;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 50px;
          margin-bottom: 50px;
        }

        .footer-brand {
          max-width: 350px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .footer-logo-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 700;
        }

        .footer-logo-text {
          display: flex;
          flex-direction: column;
        }

        .footer-logo-title {
          font-size: 22px;
          font-weight: 700;
        }

        .footer-logo-slogan {
          font-size: 11px;
          opacity: 0.8;
          letter-spacing: 0.5px;
        }

        .footer-description {
          font-size: 15px;
          line-height: 1.7;
          opacity: 0.8;
          margin-bottom: 25px;
        }

        .social-links {
          display: flex;
          gap: 15px;
        }

        .social-link {
          width: 45px;
          height: 45px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          transition: all 0.3s ease;
          text-decoration: none;
          backdrop-filter: blur(10px);
        }

        .social-link:hover {
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(139, 92, 246, 0.4);
        }

        .footer-column h4 {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-link {
          color: white;
          text-decoration: none;
          font-size: 15px;
          opacity: 0.8;
          transition: all 0.3s ease;
          cursor: pointer;
          display: inline-block;
        }

        .footer-link:hover {
          opacity: 1;
          color: var(--sky-blue);
          transform: translateX(5px);
        }

        .footer-bottom {
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-copyright {
          font-size: 14px;
          opacity: 0.8;
        }

        .footer-bottom-links {
          display: flex;
          gap: 25px;
        }

        .footer-bottom-links a {
          color: white;
          text-decoration: none;
          font-size: 14px;
          opacity: 0.8;
          transition: all 0.3s ease;
        }

        .footer-bottom-links a:hover {
          opacity: 1;
          color: var(--sky-blue);
        }

        .back-to-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 55px;
          height: 55px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 24px;
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(139, 92, 246, 0.4);
          transition: all 0.3s ease;
          z-index: 100;
          border: none;
        }

        .back-to-top:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 35px rgba(139, 92, 246, 0.5);
        }

        @media (max-width: 968px) {
          .footer-content {
            grid-template-columns: 1fr 1fr;
          }

          .footer-brand {
            max-width: 100%;
            grid-column: 1 / -1;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }

        @media (max-width: 640px) {
          .footer-content {
            grid-template-columns: 1fr;
          }

          .back-to-top {
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon">EBS</div>
                <div className="footer-logo-text">
                  <div className="footer-logo-title">Emirates Bright Services</div>
                  <div className="footer-logo-slogan">Need Your Place Cleaned?</div>
                </div>
              </div>
              <p className="footer-description">
                Professional cleaning and maintenance services across the UAE. 
                We bring excellence to every corner, ensuring your spaces are spotless, 
                hygienic, and inviting.
              </p>
              <div className="social-links">
                <a href="https://facebook.com" className="social-link" target="_blank" rel="noopener noreferrer">📘</a>
                <a href="https://instagram.com" className="social-link" target="_blank" rel="noopener noreferrer">📷</a>
                <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">🐦</a>
                <a href="https://linkedin.com" className="social-link" target="_blank" rel="noopener noreferrer">💼</a>
                <a href="https://whatsapp.com" className="social-link" target="_blank" rel="noopener noreferrer">💬</a>
              </div>
            </div>

            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><span className="footer-link" onClick={() => scrollToSection('home')}>Home</span></li>
                <li><span className="footer-link" onClick={() => scrollToSection('about')}>About Us</span></li>
                <li><span className="footer-link" onClick={() => scrollToSection('services')}>Services</span></li>
                <li><span className="footer-link" onClick={() => scrollToSection('gallery')}>Gallery</span></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Services</h4>
              <ul className="footer-links">
                <li><a href="#" className="footer-link">Residential Cleaning</a></li>
                <li><a href="#" className="footer-link">Office Cleaning</a></li>
                <li><a href="#" className="footer-link">Deep Cleaning</a></li>
                <li><a href="#" className="footer-link">Maintenance</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contact</h4>
              <ul className="footer-links">
                <li><a href="mailto:sales.emiratesbs@gmail.com" className="footer-link">Email Us</a></li>
                <li><a href="tel:+971501234567" className="footer-link">+971 50 123 4567</a></li>
                <li><span className="footer-link" onClick={() => scrollToSection('contact')}>Contact Form</span></li>
                <li><a 
                  href="mailto:sales.emiratesbs@gmail.com?subject=Booking%20Request"
                  className="footer-link"
                >Book Now</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copyright">
              © {currentYear} Emirates Bright Services. All rights reserved.
            </div>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>

        <button 
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      </footer>
    </>
  );
}
