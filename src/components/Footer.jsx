import React from 'react';
import { Phone, Mail, MapPin, HeartPulse, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-v3">
      <div className="container">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <div className="logo-icon-sm">Y</div>
              <div>
                <span className="logo-title-sm">YASHASVI</span>
                <span className="logo-sub-sm">HOSPITAL</span>
              </div>
            </div>

            <p className="footer-about">
              Providing compassionate, world-class medical care in Kale Padal, Hadapsar, Pune since 2021. Lead specialists Dr. Rakesh Hingane & Dr. Rutuja Lonkar-Hingane.
            </p>

            <div className="emergency-call-card mt-6">
              <Phone size={18} className="icon-cyan" />
              <div>
                <strong>24/7 Helpline</strong>
                <a href="tel:7066994343">7066994343</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Specialties & Care</a></li>
              <li><a href="#doctors">Lead Doctors</a></li>
              <li><a href="#reviews">Patient Reviews</a></li>
              <li><a href="#contact">Book Appointment</a></li>
            </ul>
          </div>

          {/* Clinical Departments */}
          <div className="footer-col">
            <h4 className="footer-heading">Medical Departments</h4>
            <ul className="footer-links">
              <li><a href="#services">General Medicine & OPD</a></li>
              <li><a href="#services">Laparoscopic Surgery</a></li>
              <li><a href="#services">Maternity & Delivery</a></li>
              <li><a href="#services">Paediatric Care</a></li>
              <li><a href="#services">Urology & Endourology</a></li>
              <li><a href="#services">24/7 Emergency & ICU</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col">
            <h4 className="footer-heading">Hospital Address</h4>
            <div className="footer-address">
              <p><MapPin size={16} className="icon-cyan" /> Sr No 42, Kale Padal, Hadapsar, Pune - 411028</p>
              <p><Phone size={16} className="icon-cyan" /> 7066994343</p>
              <p><Mail size={16} className="icon-cyan" /> yashasvihospital43@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Yashasvi Hospital, Hadapsar, Pune. All Rights Reserved.</p>

          <button onClick={scrollToTop} className="scroll-top-btn" aria-label="Scroll to top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>

      <style>{`
        .footer-v3 {
          background: #02033B;
          color: rgba(255, 255, 255, 0.8);
          padding: 80px 0 30px;
          border-top: 1px solid rgba(0, 180, 216, 0.2);
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
          gap: 48px;
          padding-bottom: 60px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .logo-icon-sm {
          width: 36px;
          height: 36px;
          background: var(--c-cyan);
          color: white;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 1.25rem;
        }

        .logo-title-sm {
          display: block;
          font-size: 1.1rem;
          font-weight: 800;
          color: white;
          line-height: 1;
        }

        .logo-sub-sm {
          display: block;
          font-size: 0.6rem;
          font-weight: 800;
          color: #90E0EF;
          letter-spacing: 0.2em;
        }

        .footer-about {
          font-size: 0.9rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
        }

        .emergency-call-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(0, 180, 216, 0.15);
          border: 1px solid rgba(0, 180, 216, 0.3);
          padding: 12px 18px;
          border-radius: 14px;
        }

        .emergency-call-card strong {
          display: block;
          font-size: 0.775rem;
          color: #90E0EF;
          text-transform: uppercase;
        }

        .emergency-call-card a {
          color: white;
          font-weight: 800;
          font-size: 1.1rem;
        }

        .footer-heading {
          color: white;
          font-size: 1.1rem;
          margin-bottom: 24px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: #90E0EF;
        }

        .footer-address p {
          display: flex;
          gap: 10px;
          font-size: 0.9rem;
          margin-bottom: 14px;
          color: rgba(255, 255, 255, 0.75);
          line-height: 1.5;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 30px;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .scroll-top-btn {
          width: 42px;
          height: 42px;
          background: var(--c-navy);
          border: 1px solid rgba(0, 180, 216, 0.3);
          color: #90E0EF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .scroll-top-btn:hover {
          background: var(--c-cyan);
          color: white;
          transform: translateY(-4px);
        }

        @media (max-width: 992px) {
          .footer-top {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .footer-top {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
