import React, { useRef } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const aboutRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.about-content-inner', 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 90%',
          once: true,
        }
      }
    );

    gsap.fromTo('.about-image-card',
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 90%',
          once: true,
        }
      }
    );

  }, { scope: aboutRef });

  return (
    <section id="about" className="section-padding bg-white" ref={aboutRef}>
      <div className="container about-grid">
        {/* Left Column: Image Mask & Floating Badge */}
        <div className="about-visual">
          <div className="about-image-card">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" 
              alt="Yashasvi Hospital Facility" 
              className="about-img"
            />
            <div className="about-glass-badge glass-card">
              <div className="badge-year">2021</div>
              <div className="badge-text">
                <strong>Established</strong>
                <span>Hadapsar, Pune</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Text & Key Highlights */}
        <div className="about-content about-content-inner">
          <span className="badge-pill about-label">
            <Sparkles size={14} className="icon-cyan" />
            <span>Legacy of Care & Healing</span>
          </span>

          <h2 className="about-headline about-heading">
            Excellence in Clinical Care & Compassion
          </h2>

          <p className="about-p">
            Established in 2021, <strong>Yashasvi Hospital</strong> is conveniently located in Kale Padal, Hadapsar, Pune. 
            We are the premier hospital in the local area fully equipped with specialized facilities for 
            <strong> Paediatric, Adult, and Geriatric</strong> medical emergencies and comprehensive treatments.
          </p>

          <div className="about-checks">
            <div className="about-check-item">
              <CheckCircle2 className="check-icon" />
              <div>
                <h4>Advanced Operation Theatres</h4>
                <p>Equipped for major & minor life-saving surgical procedures.</p>
              </div>
            </div>

            <div className="about-check-item">
              <CheckCircle2 className="check-icon" />
              <div>
                <h4>High-Risk Maternity & Gynec Care</h4>
                <p>Expert prenatal, labor, and postnatal care led by Dr. Rutuja Lonkar-Hingane.</p>
              </div>
            </div>

            <div className="about-check-item">
              <CheckCircle2 className="check-icon" />
              <div>
                <h4>Dedicated Paediatric Wing</h4>
                <p>Specialized child care & vaccination center for infants and teenagers.</p>
              </div>
            </div>

            <div className="about-check-item">
              <CheckCircle2 className="check-icon" />
              <div>
                <h4>Cashless Insurance Helpdesk</h4>
                <p>Smooth processing for major TPA insurance policies & claim assistance.</p>
              </div>
            </div>
          </div>

          <div className="about-actions mt-6">
            <a href="tel:7066994343" className="btn btn-navy">
              <span>Contact Doctor Team</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 56px;
          align-items: center;
        }

        .about-visual {
          position: relative;
        }

        .about-image-card {
          position: relative;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        .about-img {
          width: 100%;
          height: 480px;
          object-fit: cover;
          display: block;
        }

        .about-glass-badge {
          position: absolute;
          bottom: 20px;
          right: 20px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .badge-year {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--c-cyan);
          line-height: 1;
          font-family: var(--font-heading);
        }

        .badge-text strong {
          display: block;
          font-size: 0.9rem;
          color: var(--c-navy);
        }

        .badge-text span {
          font-size: 0.775rem;
          color: var(--text-muted);
        }

        .about-headline {
          font-size: 2.5rem;
          line-height: 1.2;
          margin: 14px 0 18px;
        }

        .about-p {
          font-size: 1.05rem;
          color: var(--text-muted);
          margin-bottom: 28px;
          line-height: 1.65;
        }

        .about-checks {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .about-check-item {
          display: flex;
          gap: 10px;
        }

        .check-icon {
          color: var(--c-cyan);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .about-check-item h4 {
          font-size: 0.925rem;
          color: var(--c-navy);
          margin-bottom: 2px;
        }

        .about-check-item p {
          font-size: 0.825rem;
          color: var(--text-muted);
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .about-checks {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
