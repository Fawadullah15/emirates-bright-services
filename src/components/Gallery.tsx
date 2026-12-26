import { useState } from 'react';

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1593136573819-c3b57b8caf29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGtpdGNoZW4lMjBtb2Rlcm58ZW58MXx8fHwxNzYzNDYxMzE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Modern Kitchen Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGJhdGhyb29tJTIwbHV4dXJ5fGVufDF8fHx8MTc2MzQ2MTMxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Luxury Bathroom Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1622126977176-bf029dbf6ed0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMG9mZmljZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjM0NjEzMTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Office Workspace Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzYzNDA0MjczfDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Living Room Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1704428381510-11f89fe122e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGJlZHJvb20lMjBtb2Rlcm58ZW58MXx8fHwxNzYzNDYxMzE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Bedroom Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1761689502577-0013be84f1bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kb3clMjBjbGVhbmluZyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjM0NjEzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Window Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1622814859704-c6cd5ae75dd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjbGVhbmluZ3xlbnwxfHx8fDE3NjMzNzY3MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Office Deep Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1580256081112-e49377338b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJwZXQlMjBjbGVhbmluZyUyMHNlcnZpY2V8ZW58MXx8fHwxNzYzNDYxMjMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Carpet Cleaning'
    },
    {
      url: 'https://images.unsplash.com/photo-1621363183028-c97aec91a9f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGhvbWUlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjMzNTQ2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Home Interior Cleaning'
    }
  ];

  const openLightbox = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage('');
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <style>{`
        .gallery-section {
          padding: 100px 0;
          background: linear-gradient(180deg, #ffffff 0%, rgba(56, 189, 248, 0.03) 100%);
        }

        .gallery-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          margin-top: 60px;
        }

        .gallery-item {
          position: relative;
          aspect-ratio: 1;
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          transition: all 0.4s ease;
        }

        .gallery-item:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 40px rgba(139, 92, 246, 0.15);
        }

        .gallery-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .gallery-item:hover .gallery-image {
          transform: scale(1.1);
        }

        .gallery-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.8) 0%, rgba(56, 189, 248, 0.8) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }

        .gallery-overlay-icon {
          font-size: 50px;
          color: white;
        }

        .gallery-title {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
          color: white;
          font-size: 16px;
          font-weight: 600;
          transform: translateY(100%);
          transition: transform 0.4s ease;
        }

        .gallery-item:hover .gallery-title {
          transform: translateY(0);
        }

        /* Lightbox */
        .lightbox {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.3s ease;
          padding: 20px;
        }

        .lightbox-image {
          max-width: 90%;
          max-height: 90%;
          border-radius: 15px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
          animation: zoomIn 0.3s ease;
        }

        @keyframes zoomIn {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .lightbox-close {
          position: absolute;
          top: 30px;
          right: 30px;
          font-size: 40px;
          color: white;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .lightbox-close:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: rotate(90deg);
        }

        @media (max-width: 968px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }

          .lightbox-close {
            top: 15px;
            right: 15px;
            width: 50px;
            height: 50px;
            font-size: 30px;
          }
        }
      `}</style>

      <section id="gallery" className="gallery-section">
        <div className="gallery-container">
          <div className="section-header fade-in">
            <div className="section-subtitle">OUR WORK</div>
            <h2 className="section-title">Project Gallery</h2>
            <p className="section-description">
              See the quality and excellence we bring to every cleaning project
            </p>
          </div>

          <div className="gallery-grid">
            {images.map((image, index) => (
              <div 
                key={index} 
                className="gallery-item fade-in"
                onClick={() => openLightbox(image.url)}
              >
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className="gallery-image"
                />
                <div className="gallery-overlay">
                  <span className="gallery-overlay-icon">🔍</span>
                </div>
                <div className="gallery-title">{image.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>✕</button>
          <img 
            src={selectedImage} 
            alt="Gallery" 
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
