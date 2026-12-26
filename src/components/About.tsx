import { useEffect, useState, useRef } from 'react';

export function About() {
  const [happyClients, setHappyClients] = useState(0);
  const [projects, setProjects] = useState(0);
  const [experience, setExperience] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          animateCounters();
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const clientsTarget = 500;
    const projectsTarget = 1200;
    const experienceTarget = 8;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setHappyClients(Math.floor((clientsTarget * step) / steps));
      setProjects(Math.floor((projectsTarget * step) / steps));
      setExperience(Math.floor((experienceTarget * step) / steps));

      if (step >= steps) {
        clearInterval(interval);
        setHappyClients(clientsTarget);
        setProjects(projectsTarget);
        setExperience(experienceTarget);
      }
    }, duration / steps);
  };

  return (
    <>
      <style>{`
        .about-section {
          padding: 100px 0;
          background: linear-gradient(180deg, #ffffff 0%, rgba(139, 92, 246, 0.03) 100%);
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          margin-bottom: 80px;
        }

        .about-text {
          animation: slideInLeft 1s ease;
        }

        .about-image-container {
          position: relative;
          animation: slideInRight 1s ease;
        }

        .about-image {
          width: 100%;
          height: auto;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(139, 92, 246, 0.2);
        }

        .about-description {
          font-size: 18px;
          line-height: 1.8;
          color: var(--gray-700);
          margin-bottom: 30px;
        }

        .mission-vision-cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 30px;
          margin-top: 60px;
        }

        .mv-card {
          background: white;
          padding: 35px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          transition: all 0.4s ease;
          border: 2px solid transparent;
        }

        .mv-card:hover {
          transform: translateY(-10px);
          border: 2px solid var(--purple-primary);
          box-shadow: 0 20px 40px rgba(139, 92, 246, 0.15);
        }

        .mv-card-icon {
          font-size: 50px;
          margin-bottom: 20px;
        }

        .mv-card-title {
          font-size: 24px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 15px;
        }

        .mv-card-text {
          font-size: 16px;
          line-height: 1.7;
          color: var(--gray-700);
        }

        .counters {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
          padding: 60px 0;
        }

        .counter-item {
          text-align: center;
          padding: 40px 20px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .counter-item:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(56, 189, 248, 0.15);
        }

        .counter-icon {
          font-size: 50px;
          margin-bottom: 15px;
        }

        .counter-number {
          font-size: 48px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 10px;
        }

        .counter-label {
          font-size: 18px;
          color: var(--gray-700);
          font-weight: 600;
        }

        @media (max-width: 968px) {
          .about-content {
            grid-template-columns: 1fr;
          }

          .mission-vision-cards {
            grid-template-columns: 1fr;
          }

          .counters {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section id="about" className="about-section" ref={sectionRef}>
        <div className="about-container">
          <div className="section-header fade-in">
            <div className="section-subtitle">WHO WE ARE</div>
            <h2 className="section-title">About Emirates Bright Services</h2>
            <p className="section-description">
              Your trusted partner for professional cleaning and maintenance solutions across the UAE
            </p>
          </div>

          <div className="about-content">
            <div className="about-text fade-in">
              <p className="about-description">
                Emirates Bright Services (EBS) is a leading cleaning and maintenance company based in the UAE, 
                dedicated to providing exceptional cleaning solutions for residential, commercial, and industrial spaces.
              </p>
              <p className="about-description">
                With years of experience and a team of highly trained professionals, we use eco-friendly products 
                and state-of-the-art equipment to ensure your spaces are spotless, hygienic, and inviting.
              </p>
              <p className="about-description">
                Our commitment to quality, reliability, and customer satisfaction has made us the preferred choice 
                for hundreds of satisfied clients across the Emirates.
              </p>
            </div>

            <div className="about-image-container fade-in">
              <img 
                src="https://images.unsplash.com/photo-1621363183028-c97aec91a9f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGhvbWUlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjMzNTQ2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Clean Home Interior" 
                className="about-image"
              />
            </div>
          </div>

          <div className="mission-vision-cards">
            <div className="mv-card fade-in">
              <div className="mv-card-icon">🎯</div>
              <h3 className="mv-card-title">Our Mission</h3>
              <p className="mv-card-text">
                To deliver world-class cleaning and maintenance services that exceed client expectations, 
                creating healthier, cleaner, and more productive environments for homes and businesses across the UAE.
              </p>
            </div>

            <div className="mv-card fade-in">
              <div className="mv-card-icon">👁️</div>
              <h3 className="mv-card-title">Our Vision</h3>
              <p className="mv-card-text">
                To be the most trusted and recognized cleaning service provider in the UAE, 
                setting industry standards for quality, professionalism, and customer care.
              </p>
            </div>
          </div>

          <div className="counters">
            <div className="counter-item fade-in">
              <div className="counter-icon">😊</div>
              <div className="counter-number">{happyClients}+</div>
              <div className="counter-label">Happy Clients</div>
            </div>

            <div className="counter-item fade-in">
              <div className="counter-icon">✅</div>
              <div className="counter-number">{projects}+</div>
              <div className="counter-label">Projects Completed</div>
            </div>

            <div className="counter-item fade-in">
              <div className="counter-icon">⭐</div>
              <div className="counter-number">{experience}+</div>
              <div className="counter-label">Years of Experience</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
