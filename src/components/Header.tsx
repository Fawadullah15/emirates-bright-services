import { useState, useEffect } from 'react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          background: transparent;
        }

        .header.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-md);
        }

        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 80px;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

        .logo {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 700;
          color: white;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-title {
          font-size: 22px;
          font-weight: 700;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
        }

        .logo-slogan {
          font-size: 11px;
          color: var(--gray-700);
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .nav-menu {
          display: flex;
          gap: 35px;
          list-style: none;
        }

        .nav-link {
          color: var(--gray-800);
          text-decoration: none;
          font-weight: 500;
          font-size: 15px;
          transition: all 0.3s ease;
          position: relative;
          cursor: pointer;
        }

        .nav-link:hover {
          color: var(--purple-primary);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          font-size: 28px;
          color: var(--gray-800);
          cursor: pointer;
        }

        .mobile-menu {
          display: none;
          position: fixed;
          top: 80px;
          left: 0;
          right: 0;
          background: white;
          box-shadow: var(--shadow-lg);
          padding: 20px;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-menu.open {
          display: block;
        }

        .mobile-nav-menu {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .mobile-nav-link {
          color: var(--gray-800);
          text-decoration: none;
          font-weight: 500;
          font-size: 16px;
          padding: 12px;
          border-radius: 8px;
          transition: all 0.3s ease;
          cursor: pointer;
          display: block;
        }

        .mobile-nav-link:hover {
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          color: white;
        }

        @media (max-width: 768px) {
          .nav-menu {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .logo-title {
            font-size: 18px;
          }

          .logo-slogan {
            font-size: 10px;
          }

          .logo {
            width: 40px;
            height: 40px;
            font-size: 20px;
          }
        }
      `}</style>

      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="logo-container" onClick={() => scrollToSection('home')}>
            <div className="logo">EBS</div>
            <div className="logo-text">
              <div className="logo-title">Emirates Bright Services</div>
              <div className="logo-slogan">Need Your Place Cleaned?</div>
            </div>
          </div>

          <nav>
            <ul className="nav-menu">
              <li><span className="nav-link" onClick={() => scrollToSection('home')}>Home</span></li>
              <li><span className="nav-link" onClick={() => scrollToSection('about')}>About</span></li>
              <li><span className="nav-link" onClick={() => scrollToSection('services')}>Services</span></li>
              <li><span className="nav-link" onClick={() => scrollToSection('gallery')}>Gallery</span></li>
              <li><span className="nav-link" onClick={() => scrollToSection('testimonials')}>Testimonials</span></li>
              <li><span className="nav-link" onClick={() => scrollToSection('contact')}>Contact</span></li>
            </ul>
          </nav>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-menu">
          <li><span className="mobile-nav-link" onClick={() => scrollToSection('home')}>Home</span></li>
          <li><span className="mobile-nav-link" onClick={() => scrollToSection('about')}>About</span></li>
          <li><span className="mobile-nav-link" onClick={() => scrollToSection('services')}>Services</span></li>
          <li><span className="mobile-nav-link" onClick={() => scrollToSection('gallery')}>Gallery</span></li>
          <li><span className="mobile-nav-link" onClick={() => scrollToSection('testimonials')}>Testimonials</span></li>
          <li><span className="mobile-nav-link" onClick={() => scrollToSection('contact')}>Contact</span></li>
        </ul>
      </div>
    </>
  );
}
