import { useEffect, useState } from 'react';

export function Hero() {
  const [currentWord, setCurrentWord] = useState(0);
  const words = ['Clean', 'Bright', 'Fresh', 'Spotless'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(56, 189, 248, 0.05) 100%);
          position: relative;
          overflow: hidden;
          padding-top: 80px;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(56, 189, 248, 0.1) 0%, transparent 50%);
          z-index: 0;
        }

        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-content {
          animation: slideInLeft 1s ease;
        }

        .hero-badge {
          display: inline-block;
          padding: 8px 20px;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(56, 189, 248, 0.1) 100%);
          border: 2px solid var(--purple-light);
          border-radius: 50px;
          color: var(--purple-primary);
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .hero-title {
          font-size: 56px;
          font-weight: 800;
          color: var(--gray-900);
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .hero-title-highlight {
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
          animation: fadeIn 0.5s ease;
        }

        .hero-description {
          font-size: 20px;
          color: var(--gray-700);
          line-height: 1.8;
          margin-bottom: 35px;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .hero-image-container {
          position: relative;
          animation: slideInRight 1s ease;
        }

        .hero-image-wrapper {
          position: relative;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(139, 92, 246, 0.25);
        }

        .hero-image {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 30px;
        }

        .hero-image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(56, 189, 248, 0.2) 100%);
          border-radius: 30px;
        }

        .floating-card {
          position: absolute;
          background: white;
          padding: 20px 25px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          animation: float 3s ease-in-out infinite;
        }

        .floating-card-1 {
          top: 20%;
          right: -20px;
        }

        .floating-card-2 {
          bottom: 20%;
          left: -20px;
          animation-delay: 1s;
        }

        .floating-card-icon {
          font-size: 30px;
          margin-bottom: 8px;
        }

        .floating-card-text {
          font-size: 14px;
          font-weight: 600;
          color: var(--gray-900);
        }

        .floating-card-subtext {
          font-size: 12px;
          color: var(--gray-700);
        }

        @media (max-width: 968px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-title {
            font-size: 42px;
          }

          .hero-description {
            font-size: 18px;
          }

          .hero-buttons {
            justify-content: center;
          }

          .floating-card {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 32px;
          }

          .hero-description {
            font-size: 16px;
          }
        }
      `}</style>

      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">🏆 UAE's Trusted Cleaning Service</div>
            <h1 className="hero-title">
              Make Your Space <br />
              <span className="hero-title-highlight" key={currentWord}>
                {words[currentWord]}
              </span>
            </h1>
            <p className="hero-description">
              Professional cleaning and maintenance services across the UAE. 
              From residential to commercial spaces, we bring excellence to every corner.
            </p>
            <div className="hero-buttons">
              <a 
                href="mailto:sales.emiratesbs@gmail.com?subject=Booking%20Request&body=Hello%20EBS%2C%0A%0AI%20would%20like%20to%20book%20a%20cleaning%20service.%0A%0AName%3A%20%0APhone%3A%20%0AService%20Type%3A%20%0APreferred%20Date%3A%20%0A%0AThank%20you!"
                className="btn btn-primary"
              >
                📅 Book Now
              </a>
              <button 
                className="btn btn-secondary"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Our Services
              </button>
            </div>
          </div>

          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1763026227930-ec2c91d4e7f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjbGVhbmluZyUyMHNlcnZpY2V8ZW58MXx8fHwxNzYzMzYxOTc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional Cleaning Service" 
                className="hero-image"
              />
              <div className="hero-image-overlay"></div>
            </div>
            
            <div className="floating-card floating-card-1">
              <div className="floating-card-icon">✨</div>
              <div className="floating-card-text">100% Satisfaction</div>
              <div className="floating-card-subtext">Guaranteed Quality</div>
            </div>
            
            <div className="floating-card floating-card-2">
              <div className="floating-card-icon">⚡</div>
              <div className="floating-card-text">Fast Service</div>
              <div className="floating-card-subtext">Same Day Available</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
