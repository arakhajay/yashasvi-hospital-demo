import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle, Menu, X, ChevronRight, Stethoscope, Heart, Baby, Activity, GraduationCap, Clock, CheckCircle, ArrowRight, Calendar, Star, Quote } from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const calculateTilt = (factor = 20) => {
    const x = (mousePos.x - window.innerWidth / 2) / factor;
    const y = (mousePos.y - window.innerHeight / 2) / factor;
    return { transform: `translate(${x}px, ${y}px)` };
  };

  const services = [
    { title: 'General Medicine', icon: <Stethoscope />, desc: 'Comprehensive diagnosis and treatment for all age groups with 24/7 care.', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80' },
    { title: 'Surgical Excellence', icon: <Activity />, desc: 'Advanced operation theaters for major and minor life-saving procedures.', img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80' },
    { title: 'Maternity Wings', icon: <Heart />, desc: 'Superior quality maternity care including high-risk pregnancy management.', img: 'https://images.unsplash.com/photo-1559839734-2b71f1e3c77d?auto=format&fit=crop&q=80' },
    { title: 'Paediatric Care', icon: <Baby />, desc: 'Dedicated child health wing with specialized pediatricians.', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80' },
  ];

  const testimonials = [
    {
      name: "Swapnil Bhakare",
      text: "All treatments are available at the hospital. Different specialist doctors are available. Cost-effective and highly supportive staff. One of the best hospitals in Hadapsar.",
      rating: 5,
      role: "Patient"
    },
    {
      name: "Amol Bhujbal",
      text: "The hospital provides excellent treatment. Clean ambiance and very cooperative staff. Dr. Rakesh sir is really helpful and treats patients with great care.",
      rating: 5,
      role: "Patient"
    },
    {
      name: "Payal",
      text: "Heartfelt thanks to Dr. Rutuja Ma'am and Dr. Rakesh Hingane Sir for their expert care and positivity. They made my recovery much easier.",
      rating: 5,
      role: "Maternity Patient"
    },
    {
      name: "Vinay K.",
      text: "Friendly staff and clean facilities. Dr. Rutuja's compassion and confidence bring a lot of positivity to the patients. Highly recommended for maternity services.",
      rating: 5,
      role: "Patient"
    },
    {
      name: "Rahul S.",
      text: "The best medical care in Kale Padal. Well-equipped for pediatric and geriatric patients. The insurance facility was also very smooth.",
      rating: 5,
      role: "Patient"
    },
    {
      name: "Priya M.",
      text: "Very reliable hospital. The nursing staff is very attentive and the doctors explained everything clearly. Cleanliness is top notch.",
      rating: 5,
      role: "Patient"
    }
  ];

  return (
    <div className="app-v2">
      {/* Top Contact Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="contact-links">
            <a href="tel:7066994343"><Phone size={14} /> 7066994343</a>
            <a href="mailto:yashasvihospital43@gmail.com"><Mail size={14} /> yashasvihospital43@gmail.com</a>
            <span><MapPin size={14} /> Kale Padal, Hadapsar, Pune</span>
          </div>
          <div className="social-mini">
            <a href="#"><Instagram size={14} /></a>
            <a href="#"><Facebook size={14} /></a>
            <a href="#"><MessageCircle size={14} /></a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-wrap">
          <div className="logo-section">
            <div className="logo-hex">Y</div>
            <div className="logo-text">
              <h3>YASHASVI</h3>
              <p>HOSPITAL</p>
            </div>
          </div>

          <ul className="nav-links">
            {['Home', 'About', 'Services', 'Team', 'Gallery', 'Contact'].map(item => (
              <li key={item}><a href={`#${item.toLowerCase()}`}>{item}</a></li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href="tel:7066994343" className="btn btn-primary magnetic-btn animate-pulse">
              Book Appointment <Calendar size={18} />
            </a>
            <button className="menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <div className={`mobile-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
           <div className="mobile-nav-links">
              {['Home', 'About', 'Services', 'Team', 'Gallery', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}>{item}</a>
              ))}
              <a href="tel:7066994343" className="btn btn-primary">Book Now</a>
           </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-v2" ref={heroRef}>
        <div className="hero-bg-accent" style={calculateTilt(40)}></div>
        <div className="container hero-container">
          <div className="hero-content-v2">
            <div className="trust-badge" style={calculateTilt(60)}>
               <GraduationCap size={16} /> <span>Trusted by 10,000+ Patients</span>
            </div>
            <h1 className="hero-title-v2">
              Region's Most <span className="text-gradient">Trusted</span> Healthcare Provider
            </h1>
            <p className="hero-desc-v2">
              Committed to your health since 2021. Yashasvi Hospital brings world-class medical expertise 
              under the leadership of Dr. Rakesh Hingane & Dr. Rutuja Lonkar-Hingane.
            </p>
            <div className="hero-actions-v2">
               <a href="#services" className="btn btn-primary btn-lg">Explore Services <ArrowRight size={20} /></a>
                <a href="https://g.co/kgs/Cxnxu1" className="btn btn-light"><MapPin /> Locate Us</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-img-wrap animate-float">
               <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80" alt="Doctor" className="main-doc-img" />
               <div className="experience-badge glass animate-float" style={{ animationDelay: '1s' }}>
                  <h3>24/7</h3>
                  <p>Support</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Ticker */}
      <div className="ticker-wrap">
        <div className="ticker">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="ticker-item-set">
              <span>Medicine</span><span className="dot"></span>
              <span>Surgery</span><span className="dot"></span>
              <span>Maternity</span><span className="dot"></span>
              <span>Paediatrics</span><span className="dot"></span>
              <span>Laparoscopy</span><span className="dot"></span>
              <span>Urology</span><span className="dot"></span>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="section bg-white">
        <div className="container about-grid-v2">
          <div className="about-visual-v2">
            <div className="image-mask">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80" alt="Hospital" />
            </div>
            <div className="since-badge glass">
              <span className="year">2021</span>
              <span className="text">Since</span>
            </div>
          </div>
          <div className="about-text-v2">
            <span className="section-label">A Legacy of Care</span>
            <h2>Excellence in Clinical Care & Compassion</h2>
            <p>
              Started in 2021, Yashasvi Hospital is situated in Kale padal, Hadapsar, Pune. 
              Ours is the only hospital in the local area that is well equipped to take care of 
              Pediatric, Adult, and Geriatric patients with specialized facilities.
            </p>
            <ul className="check-list">
              <li><CheckCircle className="check" /> Advanced Surgery & Operation Theatre</li>
              <li><CheckCircle className="check" /> High-Risk Pregnancy & Maternity care</li>
              <li><CheckCircle className="check" /> Specialized Paediatric Wings</li>
              <li><CheckCircle className="check" /> Dedicated Doctors' Team - Dr. Rakesh & Dr. Rutuja</li>
            </ul>
            <a href="#services" className="btn btn-dark">Learn More About Us</a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="section bg-accent">
        <div className="container">
          <div className="section-header-v2">
            <div className="header-left">
              <span className="section-label">Medical Specialties</span>
              <h2>A Wide Range of Services for Your Best Health</h2>
            </div>
            <a href="#contact" className="btn btn-outline-purple">Explore All <ChevronRight /></a>
          </div>

          <div className="services-grid-v2">
            {services.map((s, i) => (
              <div key={i} className="service-card-v2 glass tilt-card" style={calculateTilt(80)}>
                <div className="service-card-img">
                  <img src={s.img} alt={s.title} />
                  <div className="service-icon-floating">{s.icon}</div>
                </div>
                <div className="service-card-info">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <a href="#contact" className="service-link">Learn More <ArrowRight size={16} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Marquee */}
      <section id="reviews" className="section testimonials-section-v2 bg-white overflow-hidden">
        <div className="container">
          <div className="section-header-v2 text-center items-center">
            <span className="section-label mx-auto">Wall of Love</span>
            <h2 className="mx-auto mt-2">What Our Patients Say</h2>
          </div>
        </div>
        
        <div className="testimonials-marquee-container mt-12">
          <div className="marquee">
            <div className="marquee-content">
              {[...testimonials, ...testimonials].map((t, idx) => (
                <div key={idx} className="testimonial-card glass">
                  <div className="quote-icon"><Quote size={20} /></div>
                  <div className="rating">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="var(--secondary)" color="var(--secondary)" />
                    ))}
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="patient-info">
                    <div className="patient-avatar">
                      {t.name.charAt(0)}
                    </div>
                    <div className="patient-details">
                      <h4>{t.name}</h4>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="section bg-white appointment-section-v2">
        <div className="container">
          <div className="quick-book glass mx-auto">
            <div className="quick-book-header justify-center">
              <Mail className="icon" /> <span>Get In Touch</span>
            </div>
            <p className="text-center mb-8 text-muted">Have a question or want to book an appointment? Send us a message and we'll get back to you shortly.</p>
            
            <form className="contact-form-grid">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="+91 70669 94343" required />
              </div>
              <div className="form-group full-width">
                <label>Select Service</label>
                <select required>
                  <option value="">Choose a Department</option>
                  <option>General Medicine</option>
                  <option>Surgery</option>
                  <option>Maternity</option>
                  <option>Paediatrics</option>
                  <option>Other Enquiry</option>
                </select>
              </div>
              <div className="form-group full-width">
                <label>Your Message</label>
                <textarea placeholder="How can we help you?" rows="4" required></textarea>
              </div>
              <div className="form-group full-width">
                <button type="submit" className="book-btn-mini w-full">
                  Send Message <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer-v2">
        <div className="container footer-content-v2">
          <div className="footer-brand">
             <div className="logo-hex white">Y</div>
             <h3>YASHASVI</h3>
             <p>Committed to you. Always.</p>
             <div className="social-footer">
                <a href="#"><Instagram /></a>
                <a href="#"><Facebook /></a>
                <a href="#"><MessageCircle /></a>
             </div>
          </div>
          <div className="footer-links">
             <h4>Departments</h4>
             <ul>
               <li><a href="#">Medicine</a></li>
               <li><a href="#">Surgery</a></li>
               <li><a href="#">Gynecology</a></li>
               <li><a href="#">Pediatric</a></li>
             </ul>
          </div>
          <div className="footer-contact">
             <h4>Contact Details</h4>
             <p><MapPin size={16} /> Sr no 42, Kale Padal, Hadapsar, Pune 28.</p>
             <p><Phone size={16} /> 7066994343</p>
             <p><Mail size={16} /> yashasvihospital43@gmail.com</p>
             <a href="tel:7066994343" className="btn btn-primary mt-4">Emergency Help</a>
          </div>
        </div>
        <div className="footer-bottom">
           <div className="container bottom-wrap">
              <p>&copy; {new Date().getFullYear()} Yashasvi Hospital. All Rights Reserved.</p>
              <div className="legal">
                 <a href="#">Privacy Policy</a>
                 <a href="#">Terms of Service</a>
              </div>
           </div>
        </div>
      </footer>

      <style>{`
        /* Advanced V2 Styles */
        .top-bar {
          background: var(--primary-dark);
          color: white;
          padding: 8px 0;
          font-size: 0.8rem;
          font-weight: 500;
        }
        .top-bar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .contact-links { display: flex; gap: 20px; }
        .contact-links a { display: flex; align-items: center; gap: 6px; color: rgba(255,255,255,0.8); }
        .social-mini { display: flex; gap: 15px; }

        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: transparent;
          padding: 20px 0;
          transition: var(--transition-smooth);
        }
        .navbar.scrolled {
          background: var(--glass);
          backdrop-filter: blur(20px);
          padding: 12px 0;
          box-shadow: var(--shadow-sm);
        }
        .nav-wrap { display: flex; justify-content: space-between; align-items: center; }
        .logo-section { display: flex; align-items: center; gap: 12px; }
        .logo-hex {
          width: 45px;
          height: 45px;
          background: var(--primary);
          color: white;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.5rem;
          transform: rotate(-10deg);
        }
        .logo-hex.white { background: white; color: var(--primary); }
        .logo-text h3 { font-size: 1.2rem; margin: 0; color: var(--primary-dark); }
        .logo-text p { font-size: 0.65rem; font-weight: 700; color: var(--text-muted); margin-top: -4px; letter-spacing: 2px; }

        .nav-links { display: flex; gap: 30px; }
        .nav-links a { font-weight: 600; font-size: 0.95rem; color: var(--dark); }
        .nav-links a:hover { color: var(--primary); }

        .hero-v2 {
          min-height: 90vh;
          display: flex;
          align-items: center;
          position: relative;
          padding-top: 60px;
          overflow: hidden;
        }
        .hero-bg-accent {
          position: absolute;
          top: -20%;
          right: -10%;
          width: 60vw;
          height: 120%;
          background: linear-gradient(135deg, rgba(168, 81, 182, 0.05) 0%, rgba(236, 19, 236, 0.08) 100%);
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          z-index: -1;
        }
        .hero-container { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; align-items: center; }
        .trust-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(168, 81, 182, 0.1);
          color: var(--primary);
          padding: 8px 16px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.8rem;
          margin-bottom: 25px;
        }
        .hero-title-v2 { font-size: 4.5rem; line-height: 1.1; margin-bottom: 25px; }
        .text-gradient {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-desc-v2 { font-size: 1.2rem; color: var(--text-muted); margin-bottom: 40px; max-width: 90%; }
        .hero-actions-v2 { display: flex; gap: 20px; }
        .btn-lg { padding: 18px 40px; font-size: 1.1rem; }
        .btn-light { background: var(--accent); color: var(--primary-dark); }

        .hero-visual { position: relative; }
        .hero-img-wrap {
          position: relative;
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
        }
        .main-doc-img {
          width: 100%;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          box-shadow: var(--shadow-lg);
          border: 10px solid var(--white);
        }
        .experience-badge {
          position: absolute;
          top: 10%;
          right: -10%;
          padding: 25px;
          border-radius: 20px;
          text-align: center;
        }
        .quick-book {
           padding: 50px;
           border-radius: 32px;
           z-index: 10;
           max-width: 800px;
           box-shadow: var(--shadow-lg);
        }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .justify-center { justify-content: center; }
        .mb-8 { margin-bottom: 2rem; }
        .text-center { text-align: center; }
        .w-full { width: 100%; }
        
        .quick-book-header { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; font-weight: 800; color: var(--primary-dark); font-size: 2rem; }
        
        .contact-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }
        .form-group { display: flex; flex-direction: column; gap: 8px; }
        .form-group.full-width { grid-column: span 2; }
        .form-group label { font-weight: 700; font-size: 0.9rem; color: var(--primary-dark); margin-left: 5px; }
        
        .contact-form-grid input, .contact-form-grid select, .contact-form-grid textarea {
          padding: 15px 20px;
          border-radius: 16px;
          border: 1px solid rgba(0,0,0,0.08);
          background: rgba(255,255,255,0.8);
          font-weight: 500;
          font-family: inherit;
          font-size: 1rem;
          transition: var(--transition-fast);
        }
        .contact-form-grid input:focus, .contact-form-grid select:focus, .contact-form-grid textarea:focus {
          outline: none;
          border-color: var(--primary);
          background: white;
          box-shadow: 0 0 0 4px rgba(168, 81, 182, 0.1);
        }
        
        .book-btn-mini {
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 16px;
          padding: 18px 30px;
          font-weight: 700;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          transition: var(--transition-smooth);
          margin-top: 10px;
        }
        .book-btn-mini:hover { background: var(--primary-dark); transform: translateY(-3px); box-shadow: 0 10px 20px rgba(168, 81, 182, 0.2); }

        .ticker-wrap {
          background: var(--primary);
          padding: 20px 0;
          overflow: hidden;
          white-space: nowrap;
          box-shadow: 0 10px 30px rgba(168, 81, 182, 0.2);
        }
        .ticker { display: flex; animation: ticker 40s linear infinite; }
        .ticker-item-set { display: flex; align-items: center; }
        .ticker-item-set span {
          color: white;
          font-weight: 800;
          font-size: 1.4rem;
          margin: 0 40px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .dot { width: 8px; height: 8px; background: var(--secondary); border-radius: 50%; }

        .about-grid-v2 { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: center; }
        .image-mask img {
          width: 100%;
          height: 600px;
          object-fit: cover;
          border-radius: 50px 0 50px 0;
          box-shadow: var(--shadow-lg);
        }
        .about-visual-v2 { position: relative; }
        .since-badge {
          position: absolute;
          bottom: 40px;
          right: -20px;
          padding: 30px;
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .since-badge .year { font-size: 2.5rem; font-weight: 800; color: var(--primary); }
        .since-badge .text { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; }

        .section-label { color: var(--primary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; display: block; }
        .about-text-v2 h2 { font-size: 3rem; margin-bottom: 30px; }
        .check-list { margin: 30px 0; }
        .check-list li { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; font-weight: 600; color: var(--text-muted); }
        .check-list .check { color: var(--secondary); }

        .section-header-v2 { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 60px; }
        .section-header-v2 h2 { font-size: 3rem; margin-top: 10px; }
        .btn-outline-purple { border: 2px solid var(--primary); color: var(--primary); padding: 10px 25px; }

        .services-grid-v2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .service-card-v2 {
          background: white;
          border-radius: 30px;
          overflow: hidden;
          transition: var(--transition-smooth);
        }
        .service-card-v2:hover { transform: translateY(-15px); }
        .service-card-img { position: relative; height: 250px; }
        .service-card-img img { width: 100%; height: 100%; object-fit: cover; }
        .service-icon-floating {
          position: absolute;
          bottom: -25px;
          right: 30px;
          width: 60px;
          height: 60px;
          background: white;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
          box-shadow: var(--shadow-md);
        }
        .service-card-info { padding: 40px 30px 30px; }
        .service-card-info h3 { margin-bottom: 15px; font-size: 1.4rem; }
        .service-card-info p { color: var(--text-muted); margin-bottom: 25px; font-size: 0.95rem; }
        .service-link { display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--primary-dark); }

        .footer-v2 { background: var(--primary-dark); color: white; padding: 100px 0 0; }
        .footer-content-v2 { display: grid; grid-template-columns: 1.5fr 1fr 1.5fr; gap: 60px; padding-bottom: 80px; }
        .footer-brand h3 { color: white; margin: 15px 0; }
        .social-footer { display: flex; gap: 20px; margin-top: 25px; }
        .social-footer a { color: white; opacity: 0.6; }
        .social-footer a:hover { opacity: 1; transform: scale(1.2); }
        .footer-links h4, .footer-contact h4 { font-size: 1.2rem; margin-bottom: 30px; color: var(--primary-light); }
        .footer-links ul li { margin-bottom: 15px; opacity: 0.7; }
        .footer-links ul li a:hover { color: var(--secondary); opacity: 1; }
        .footer-contact p { display: flex; gap: 15px; margin-bottom: 20px; opacity: 0.7; }
        .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding: 30px 0; font-size: 0.9rem; opacity: 0.6; }
        .bottom-wrap { display: flex; justify-content: space-between; }
        .legal { display: flex; gap: 30px; }

        .menu-btn { display: none; background: none; border: none; color: var(--primary-dark); }

        @media (max-width: 1024px) {
          .hero-title-v2 { font-size: 3rem; }
          .hero-container, .about-grid-v2, .footer-content-v2 { grid-template-columns: 1fr; }
          .nav-links { display: none; }
          .menu-btn { display: block; }
          .hero-visual { margin-top: 60px; }
          .contact-form-grid { grid-template-columns: 1fr; }
          .form-group.full-width { grid-column: span 1; }
          .quick-book { padding: 30px 20px; }
        }

        .mobile-sidebar {
          position: fixed;
          top: 0;
          right: -100%;
          width: 80%;
          height: 100vh;
          background: white;
          z-index: 2000;
          transition: all 0.5s ease;
          padding: 100px 40px;
        }
        .mobile-sidebar.open { right: 0; }
        .mobile-nav-links { display: flex; flex-direction: column; gap: 30px; }
        .mobile-nav-links a { font-size: 1.5rem; font-weight: 700; color: var(--primary-dark); }

        /* Testimonials Styles */
        .testimonials-section-v2 {
          padding-bottom: 80px;
        }
        .testimonials-marquee-container {
          position: relative;
          display: flex;
          overflow: hidden;
          user-select: none;
          gap: 30px;
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        .marquee {
          flex-shrink: 0;
          display: flex;
          justify-content: space-around;
          min-width: 100%;
          gap: 30px;
        }
        .marquee-content {
          display: flex;
          gap: 30px;
          animation: scroll 40s linear infinite;
        }
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-50% - 15px)); }
        }
        .testimonial-card {
          width: 350px;
          flex-shrink: 0;
          padding: 30px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.4);
          border: 1px solid rgba(168, 81, 182, 0.1);
          display: flex;
          flex-direction: column;
          gap: 15px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .testimonial-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }
        .quote-icon {
          color: var(--primary);
          opacity: 0.3;
        }
        .rating {
          display: flex;
          gap: 4px;
        }
        .testimonial-text {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #4B5563;
          font-style: italic;
          min-height: 80px;
        }
        .patient-info {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: auto;
        }
        .patient-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.1rem;
        }
        .patient-details h4 {
          font-size: 1rem;
          margin: 0;
          color: var(--text);
        }
        .patient-details span {
          font-size: 0.8rem;
          color: #6B7280;
        }
      `}</style>
    </div>
  );
};

export default App;
