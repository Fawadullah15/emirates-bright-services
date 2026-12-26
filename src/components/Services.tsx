export function Services() {
  const services = [
    {
      icon: '🏠',
      title: 'Residential Cleaning',
      description: 'Comprehensive home cleaning services including bedrooms, kitchens, bathrooms, and living areas. We make your home sparkle.',
      features: ['Deep Cleaning', 'Regular Maintenance', 'Move-in/Move-out']
    },
    {
      icon: '🏢',
      title: 'Office Cleaning',
      description: 'Professional office cleaning services to maintain a clean, productive work environment for your business.',
      features: ['Daily Cleaning', 'Sanitization', 'Waste Management']
    },
    {
      icon: '✨',
      title: 'Deep Cleaning',
      description: 'Intensive deep cleaning services that reach every corner, ensuring complete hygiene and freshness.',
      features: ['Kitchen Deep Clean', 'Bathroom Sanitization', 'Floor Polishing']
    },
    {
      icon: '🛋️',
      title: 'Sofa & Carpet Cleaning',
      description: 'Specialized cleaning for sofas, carpets, and upholstery using advanced techniques and eco-friendly products.',
      features: ['Steam Cleaning', 'Stain Removal', 'Fabric Protection']
    },
    {
      icon: '🪟',
      title: 'Window Cleaning',
      description: 'Crystal-clear window cleaning services for residential and commercial properties of all heights.',
      features: ['Interior & Exterior', 'Streak-Free Shine', 'Safety Certified']
    },
    {
      icon: '🔧',
      title: 'Maintenance Services',
      description: 'Comprehensive maintenance solutions including plumbing, electrical, painting, and general repairs.',
      features: ['24/7 Support', 'Licensed Technicians', 'Quality Guaranteed']
    }
  ];

  return (
    <>
      <style>{`
        .services-section {
          padding: 100px 0;
          background: white;
        }

        .services-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 35px;
          margin-top: 60px;
        }

        .service-card {
          background: white;
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          transition: all 0.4s ease;
          border: 2px solid transparent;
          position: relative;
          overflow: hidden;
        }

        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(135deg, var(--purple-primary) 0%, var(--sky-blue) 100%);
          transform: scaleX(0);
          transition: transform 0.4s ease;
        }

        .service-card:hover::before {
          transform: scaleX(1);
        }

        .service-card:hover {
          transform: translateY(-15px);
          box-shadow: 0 25px 50px rgba(139, 92, 246, 0.2);
          border: 2px solid var(--purple-light);
        }

        .service-icon {
          font-size: 60px;
          margin-bottom: 20px;
          display: block;
          transition: transform 0.4s ease;
        }

        .service-card:hover .service-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .service-title {
          font-size: 22px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 15px;
        }

        .service-description {
          font-size: 15px;
          line-height: 1.7;
          color: var(--gray-700);
          margin-bottom: 20px;
        }

        .service-features {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .service-features li {
          font-size: 14px;
          color: var(--gray-700);
          padding: 8px 0;
          padding-left: 25px;
          position: relative;
        }

        .service-features li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--sky-blue);
          font-weight: 700;
        }

        .service-cta {
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid var(--gray-200);
        }

        .service-link {
          color: var(--purple-primary);
          font-weight: 600;
          font-size: 15px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .service-link:hover {
          gap: 12px;
          color: var(--sky-blue);
        }

        @media (max-width: 968px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section id="services" className="services-section">
        <div className="services-container">
          <div className="section-header fade-in">
            <div className="section-subtitle">WHAT WE OFFER</div>
            <h2 className="section-title">Our Professional Services</h2>
            <p className="section-description">
              Comprehensive cleaning and maintenance solutions tailored to your needs
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card fade-in">
                <span className="service-icon">{service.icon}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
                <div className="service-cta">
                  <a 
                    href="mailto:sales.emiratesbs@gmail.com?subject=Service%20Inquiry&body=I%20am%20interested%20in%20learning%20more%20about%20your%20services."
                    className="service-link"
                  >
                    Learn More <span>→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '60px' }}>
            <a 
              href="mailto:sales.emiratesbs@gmail.com?subject=Custom%20Service%20Request&body=Hello%20EBS%2C%0A%0AI%20would%20like%20to%20discuss%20a%20custom%20service%20package.%0A%0ADetails%3A%20"
              className="btn btn-primary"
            >
              Request Custom Service
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
