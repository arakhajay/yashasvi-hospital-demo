import React, { useRef } from 'react';
import { ShieldCheck, Calendar, MapPin, ArrowRight, HeartPulse, Award, Users, Star } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Hero = () => {
  const heroContainerRef = useRef(null);

  const titleText = "Region's Most Trusted Healthcare Provider";
  const words = titleText.split(' ');

  useGSAP(() => {
    const tl = gsap.timeline({ 
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        gsap.set(['.hero-badge', '.title-word', '.hero-description', '.hero-buttons', '.hero-trust-pill', '.hero-visual-card', '.floating-badge'], { clearProps: 'opacity,transform' });
      }
    });

    tl.from('.hero-badge', {
      opacity: 0,
      y: -15,
      duration: 0.6,
    })
    .from('.title-word', {
      opacity: 0,
      y: 30,
      stagger: 0.06,
      duration: 0.7,
    }, '-=0.3')
    .from('.hero-description', {
      opacity: 0,
      y: 15,
      duration: 0.5,
    }, '-=0.4')
    .from('.hero-buttons', {
      opacity: 0,
      y: 15,
      duration: 0.5,
    }, '-=0.3')
    .from('.hero-trust-pill', {
      opacity: 0,
      y: 15,
      stagger: 0.1,
      duration: 0.5,
    }, '-=0.3')
    .from('.hero-visual-card', {
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
    }, '-=0.6')
    .from('.floating-badge', {
      opacity: 0,
      y: 20,
      stagger: 0.15,
      duration: 0.6,
    }, '-=0.4');

  }, { scope: heroContainerRef });

  return (
    <section id="home" className="hero-section" ref={heroContainerRef}>
      <div className="ambient-blur-1"></div>
      <div className="ambient-blur-2"></div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="badge-pill hero-badge">
            <ShieldCheck size={16} className="icon-cyan" />
            <span>Trusted Healthcare Since 2021</span>
          </div>

          <h1 className="hero-headline">
            {words.map((word, idx) => (
              <span key={idx} className="gsap-word">
                <span 
                  className={`title-word ${word === 'Trusted' || word === 'Healthcare' ? 'highlight-text' : ''}`}
                >
                  {word}&nbsp;
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-description">
            Experience compassionate, state-of-the-art medical care in Hadapsar, Pune. 
            Spearheaded by <strong>Dr. Rakesh Hingane</strong> & <strong>Dr. Rutuja Lonkar-Hingane</strong> with 24/7 Emergency, Surgery, Maternity, & Paediatric excellence.
          </p>

          <div className="hero-buttons">
            <a href="tel:7066994343" className="btn btn-primary btn-lg">
              <span>Book Appointment</span>
              <ArrowRight size={18} />
            </a>
            <a href="https://g.co/kgs/Cxnxu1" target="_blank" rel="noreferrer" className="btn btn-light btn-lg">
              <MapPin size={18} className="icon-cyan" />
              <span>Locate on Map</span>
            </a>
          </div>

          <div className="hero-trust-bar">
            <div className="hero-trust-pill">
              <div className="trust-icon-box">
                <Award size={18} />
              </div>
              <div className="trust-info">
                <strong>10,000+</strong>
                <span>Patients Treated</span>
              </div>
            </div>

            <div className="hero-trust-pill">
              <div className="trust-icon-box">
                <HeartPulse size={18} />
              </div>
              <div className="trust-info">
                <strong>24/7 Care</strong>
                <span>ICU & Emergency</span>
              </div>
            </div>

            <div className="hero-trust-pill">
              <div className="trust-icon-box">
                <Star size={18} />
              </div>
              <div className="trust-info">
                <strong>4.9 ★</strong>
                <span>Google Reviews</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-card">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
              alt="Yashasvi Hospital Doctors & Care" 
              className="hero-main-img"
            />
            <div className="hero-img-overlay"></div>

            <div className="floating-badge badge-top-right glass-card">
              <div className="badge-icon-cyan">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="badge-title">NABH Standards</h4>
                <p className="badge-sub">Quality Healthcare</p>
              </div>
            </div>

            <div className="floating-badge badge-bottom-left glass-card">
              <div className="doctor-avatars">
                <div className="avatar">DR</div>
                <div className="avatar secondary">DR</div>
              </div>
              <div>
                <h4 className="badge-title">Expert Doctors</h4>
                <p className="badge-sub">Dr. Rakesh & Dr. Rutuja</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding: 60px 0 80px;
          background: linear-gradient(180deg, #CAF0F8 0%, #F4FAFC 100%);
          overflow: hidden;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 48px;
          align-items: center;
        }

        .hero-headline {
          font-size: 3.5rem;
          line-height: 1.1;
          margin: 16px 0 20px;
          color: var(--c-navy);
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .title-word {
          display: inline-block;
        }

        .highlight-text {
          background: linear-gradient(135deg, #0077B6 0%, #00B4D8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          font-size: 1.1rem;
          color: var(--text-muted);
          margin-bottom: 32px;
          max-width: 580px;
          line-height: 1.6;
        }

        .hero-description strong {
          color: var(--c-navy);
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .btn-lg {
          padding: 14px 32px;
          font-size: 1rem;
        }

        .hero-trust-bar {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          padding-top: 20px;
          border-top: 1px solid rgba(0, 180, 216, 0.2);
        }

        .hero-trust-pill {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .trust-icon-box {
          width: 40px;
          height: 40px;
          background: rgba(0, 180, 216, 0.12);
          color: var(--c-ocean);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .trust-info strong {
          display: block;
          font-size: 1.05rem;
          color: var(--c-navy);
          line-height: 1.2;
        }

        .trust-info span {
          font-size: 0.775rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .hero-visual {
          position: relative;
        }

        .hero-visual-card {
          position: relative;
          border-radius: 28px;
          overflow: visible;
          box-shadow: 0 20px 50px rgba(3, 4, 94, 0.12);
        }

        .hero-main-img {
          width: 100%;
          height: 480px;
          object-fit: cover;
          border-radius: 28px;
          border: 4px solid white;
          display: block;
        }

        .hero-img-overlay {
          position: absolute;
          inset: 0;
          border-radius: 28px;
          background: linear-gradient(180deg, rgba(3, 4, 94, 0) 60%, rgba(3, 4, 94, 0.15) 100%);
          pointer-events: none;
        }

        .floating-badge {
          position: absolute;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 10;
          min-width: 200px;
        }

        .badge-top-right {
          top: 24px;
          right: -20px;
        }

        .badge-bottom-left {
          bottom: 24px;
          left: -20px;
        }

        .badge-icon-cyan {
          width: 40px;
          height: 40px;
          background: var(--c-navy);
          color: #90E0EF;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .badge-title {
          font-size: 0.9rem;
          color: var(--c-navy);
          margin-bottom: 2px;
        }

        .badge-sub {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .doctor-avatars {
          display: flex;
        }

        .avatar {
          width: 34px;
          height: 34px;
          background: var(--c-ocean);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: 800;
          border: 2px solid white;
        }

        .avatar.secondary {
          background: var(--c-cyan);
          margin-left: -10px;
        }

        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .hero-headline {
            font-size: 2.75rem;
          }
          .floating-badge {
            position: relative;
            top: auto;
            right: auto;
            bottom: auto;
            left: auto;
            margin-top: 16px;
          }
        }

        @media (max-width: 600px) {
          .hero-headline {
            font-size: 2.15rem;
          }
          .hero-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
