import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Menu, X, Calendar, Clock, ChevronRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: navRef });

  return (
    <header className="header-wrapper" ref={navRef}>
      {/* Top Info Bar */}
      <div className="top-bar-v3">
        <div className="container top-bar-inner">
          <div className="info-items">
            <a href="tel:7066994343" className="info-link">
              <Phone size={14} className="icon-cyan" />
              <span>7066994343</span>
            </a>
            <a href="mailto:yashasvihospital43@gmail.com" className="info-link hide-mobile">
              <Mail size={14} className="icon-cyan" />
              <span>yashasvihospital43@gmail.com</span>
            </a>
            <span className="info-text hide-tablet">
              <MapPin size={14} className="icon-cyan" />
              <span>Kale Padal, Hadapsar, Pune</span>
            </span>
          </div>

          <div className="top-bar-right">
            <span className="emergency-badge">
              <Clock size={13} />
              <span>24/7 Emergency & ICU Care</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className={`main-nav ${isScrolled ? 'nav-scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#" className="brand-logo">
            <div className="logo-icon">
              <span>Y</span>
            </div>
            <div className="logo-text">
              <span className="brand-title">YASHASVI</span>
              <span className="brand-sub">HOSPITAL</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="nav-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Specialties</a></li>
            <li><a href="#doctors">Our Doctors</a></li>
            <li><a href="#reviews">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          {/* CTA Actions */}
          <div className="nav-actions">
            <a href="tel:7066994343" className="btn btn-primary nav-cta">
              <Calendar size={18} />
              <span>Book Appointment</span>
            </a>
            <button 
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`mobile-drawer ${mobileOpen ? 'drawer-open' : ''}`}>
          <div className="drawer-inner">
            <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMobileOpen(false)}>About Us</a>
            <a href="#services" onClick={() => setMobileOpen(false)}>Specialties</a>
            <a href="#doctors" onClick={() => setMobileOpen(false)}>Our Doctors</a>
            <a href="#reviews" onClick={() => setMobileOpen(false)}>Testimonials</a>
            <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
            
            <div className="drawer-cta mt-6">
              <a href="tel:7066994343" className="btn btn-navy w-full">
                <Phone size={18} />
                <span>Call 7066994343</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        .header-wrapper {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
        }

        .top-bar-v3 {
          background: var(--c-navy);
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.825rem;
          padding: 8px 0;
          border-bottom: 1px solid rgba(144, 224, 239, 0.15);
        }

        .top-bar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .info-items {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .info-link, .info-text {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #CAF0F8;
          font-weight: 500;
        }

        .info-link:hover {
          color: #90E0EF;
        }

        .icon-cyan {
          color: #00B4D8;
        }

        .emergency-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(0, 180, 216, 0.2);
          color: #90E0EF;
          border: 1px solid rgba(0, 180, 216, 0.3);
          padding: 4px 12px;
          border-radius: 99px;
          font-weight: 600;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .main-nav {
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-light);
          padding: 16px 0;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-scrolled {
          padding: 10px 0;
          box-shadow: var(--shadow-md);
          background: rgba(255, 255, 255, 0.96);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 44px;
          height: 44px;
          background: linear-gradient(135deg, var(--c-navy) 0%, var(--c-ocean) 50%, var(--c-cyan) 100%);
          color: white;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 1.5rem;
          box-shadow: 0 6px 16px rgba(0, 119, 182, 0.3);
        }

        .brand-title {
          display: block;
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--c-navy);
          line-height: 1;
          letter-spacing: -0.01em;
        }

        .brand-sub {
          display: block;
          font-size: 0.65rem;
          font-weight: 800;
          color: var(--c-ocean);
          letter-spacing: 0.22em;
          margin-top: 2px;
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: 32px;
          list-style: none;
        }

        .nav-menu a {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--c-navy);
          position: relative;
          padding: 4px 0;
        }

        .nav-menu a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background: var(--c-cyan);
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        .nav-menu a:hover {
          color: var(--c-ocean);
        }

        .nav-menu a:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .mobile-toggle {
          display: none;
          background: transparent;
          color: var(--c-navy);
          padding: 8px;
        }

        .mobile-drawer {
          display: none;
          position: fixed;
          top: 100%;
          left: 0;
          width: 100%;
          background: white;
          border-bottom: 1px solid var(--border-light);
          box-shadow: var(--shadow-lg);
          transition: all 0.3s ease;
          overflow: hidden;
          max-height: 0;
        }

        .drawer-open {
          max-height: 400px;
          padding: 24px 0;
        }

        .drawer-inner {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 0 24px;
        }

        .drawer-inner a {
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--c-navy);
        }

        @media (max-width: 992px) {
          .nav-menu, .hide-tablet {
            display: none;
          }
          .mobile-toggle {
            display: flex;
          }
          .mobile-drawer {
            display: block;
          }
        }

        @media (max-width: 600px) {
          .hide-mobile {
            display: none;
          }
          .nav-cta span {
            display: none;
          }
          .nav-cta {
            padding: 10px;
            border-radius: 50%;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
