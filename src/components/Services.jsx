import React, { useState, useRef } from 'react';
import { Stethoscope, Activity, Heart, Baby, ShieldAlert, Sparkles, ArrowRight, X, Check } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedService, setSelectedService] = useState(null);
  const servicesRef = useRef(null);

  const categories = [
    { id: 'all', name: 'All Specialties' },
    { id: 'medicine', name: 'General Medicine' },
    { id: 'surgery', name: 'Surgery & Laparoscopy' },
    { id: 'maternity', name: 'Maternity Care' },
    { id: 'paediatrics', name: 'Child Care' },
  ];

  const serviceList = [
    {
      id: 1,
      cat: 'medicine',
      title: 'General Medicine',
      icon: <Stethoscope size={28} />,
      shortDesc: 'Comprehensive diagnosis & 24/7 treatment for acute & chronic health conditions.',
      fullDesc: 'Our General Medicine department provides round-the-clock diagnostic care for viral fevers, diabetes management, hypertension, respiratory ailments, infectious diseases, and routine health checkups under expert physician supervision.',
      features: ['24/7 OPD & IPD Consultations', 'Diabetes & Thyroid Management', 'Infectious Disease Care', 'Preventive Health Checkups'],
      img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 2,
      cat: 'surgery',
      title: 'Surgical & Laparoscopy',
      icon: <Activity size={28} />,
      shortDesc: 'Advanced operation theatres for keyhole laparoscopic and general surgical procedures.',
      fullDesc: 'Equipped with ultra-modern operation suites, our surgical department specializes in minimally invasive laparoscopic surgeries (gallbladder, appendix, hernia), trauma care, and emergency abdominal surgeries with rapid recovery protocols.',
      features: ['Minimally Invasive Laparoscopy', 'Hernia & Appendix Surgery', 'Trauma & Emergency Surgery', 'Sterile Modular OT Suite'],
      img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 3,
      cat: 'maternity',
      title: 'Maternity & Gynaecology',
      icon: <Heart size={28} />,
      shortDesc: 'Holistic care for high-risk pregnancies, painless deliveries, & women’s wellness.',
      fullDesc: 'Helmed by Dr. Rutuja Lonkar-Hingane, our maternity wing offers reassuring care throughout pregnancy. From prenatal genetic counseling to painless normal delivery, C-section suites, and gynecological disorder management.',
      features: ['High-Risk Pregnancy Suite', 'Painless & Normal Delivery', 'Fetal Monitoring', 'PCOS & Fertility Guidance'],
      img: 'https://images.unsplash.com/photo-1559839734-2b71f1e3c77d?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 4,
      cat: 'paediatrics',
      title: 'Paediatric & Newborn Care',
      icon: <Baby size={28} />,
      shortDesc: 'Gentle, specialized medical care for newborns, toddlers, and teenagers.',
      fullDesc: 'Child-friendly pediatric clinic offering complete immunization schedules, infant nutrition advice, growth milestone tracking, respiratory illness management, and dedicated pediatric ward beds.',
      features: ['Infant & Child Immunization', 'Growth & Milestone Evaluation', 'Neonatal Support', 'Child Emergency Care'],
      img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 5,
      cat: 'surgery',
      title: 'Urology & Kidney Care',
      icon: <Activity size={28} />,
      shortDesc: 'Modern treatment for kidney stones, prostate care, and urinary tract conditions.',
      fullDesc: 'Advanced urological evaluation for kidney stone removal, urinary tract infection (UTI) resolution, prostate enlargement therapies, and reconstructive urology.',
      features: ['Endoscopic Stone Removal', 'UTI & Kidney Care', 'Prostate Treatment', 'Outpatient Procedures'],
      img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 6,
      cat: 'medicine',
      title: '24/7 Emergency & ICU',
      icon: <ShieldAlert size={28} />,
      shortDesc: 'Immediate emergency stabilization, cardiac care, and multi-para ICU monitoring.',
      fullDesc: 'Our emergency department is staffed 24 hours a day with trauma care specialists, ventilators, defibrillators, oxygen lines, and swift ambulance support for critical emergencies.',
      features: ['24/7 Trauma Ambulance', 'Multi-para ICU Monitoring', 'Cardiac & Stroke Protocols', 'Dedicated Emergency Nursing'],
      img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const filteredServices = activeCategory === 'all' 
    ? serviceList 
    : serviceList.filter(s => s.cat === activeCategory);

  useGSAP(() => {
    gsap.fromTo('.service-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 90%',
          once: true,
        }
      }
    );
  }, { scope: servicesRef, dependencies: [activeCategory] });

  return (
    <section id="services" className="section-padding bg-accent-light" ref={servicesRef}>
      <div className="container">
        <div className="section-header">
          <span className="badge-pill">
            <Sparkles size={14} className="icon-cyan" />
            <span>Comprehensive Specialties</span>
          </span>
          <h2>A Wide Range of Medical Services for Your Health</h2>
          <p>
            From emergency critical care to maternity and pediatric wings, Yashasvi Hospital provides holistic healthcare under one roof in Hadapsar, Pune.
          </p>
        </div>

        <div className="category-tabs">
          {categories.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeCategory === tab.id ? 'tab-active' : ''}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>

        <div className="services-grid">
          {filteredServices.map(service => (
            <div key={service.id} className="service-card glass-card">
              <div className="service-img-wrapper">
                <img src={service.img} alt={service.title} />
                <div className="service-icon-floating">
                  {service.icon}
                </div>
              </div>

              <div className="service-body">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.shortDesc}</p>
                
                <button 
                  className="service-link-btn"
                  onClick={() => setSelectedService(service)}
                >
                  <span>Learn Details</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedService && (
        <div className="modal-backdrop" onClick={() => setSelectedService(null)}>
          <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedService(null)}>
              <X size={20} />
            </button>

            <div className="modal-header">
              <div className="modal-icon">{selectedService.icon}</div>
              <div>
                <h3 className="modal-title">{selectedService.title}</h3>
                <span className="modal-badge">{selectedService.cat.toUpperCase()}</span>
              </div>
            </div>

            <p className="modal-p">{selectedService.fullDesc}</p>

            <h4 className="modal-sub">Key Department Features:</h4>
            <ul className="modal-list">
              {selectedService.features.map((feat, i) => (
                <li key={i}>
                  <Check size={16} className="icon-cyan" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="modal-cta mt-6">
              <a href="tel:7066994343" className="btn btn-primary w-full">
                <span>Book {selectedService.title} Consultation</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .bg-accent-light {
          background: linear-gradient(180deg, #F4FAFC 0%, #CAF0F8 50%, #F4FAFC 100%);
        }

        .category-tabs {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .tab-btn {
          padding: 10px 22px;
          border-radius: 99px;
          background: white;
          border: 1px solid var(--border-light);
          color: var(--c-navy);
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .tab-btn:hover {
          border-color: var(--c-cyan);
          color: var(--c-ocean);
        }

        .tab-active {
          background: var(--c-navy);
          color: white;
          border-color: var(--c-navy);
          box-shadow: 0 4px 14px rgba(3, 4, 94, 0.25);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .service-card {
          padding: 0;
          overflow: hidden;
          background: white;
        }

        .service-img-wrapper {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .service-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .service-card:hover .service-img-wrapper img {
          transform: scale(1.06);
        }

        .service-icon-floating {
          position: absolute;
          bottom: 14px;
          right: 18px;
          width: 48px;
          height: 48px;
          background: white;
          color: var(--c-navy);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          border: 1px solid var(--border-light);
        }

        .service-body {
          padding: 24px 20px;
        }

        .service-title {
          font-size: 1.25rem;
          color: var(--c-navy);
          margin-bottom: 8px;
        }

        .service-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 18px;
          line-height: 1.55;
        }

        .service-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: var(--c-ocean);
          font-weight: 700;
          font-size: 0.9rem;
          padding: 0;
          transition: gap 0.3s ease;
        }

        .service-link-btn:hover {
          color: var(--c-cyan);
          gap: 12px;
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(3, 4, 94, 0.6);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .modal-content {
          max-width: 580px;
          width: 100%;
          background: white;
          padding: 36px;
          position: relative;
          box-shadow: var(--shadow-lg);
        }

        .modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(0, 0, 0, 0.05);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .modal-icon {
          width: 56px;
          height: 56px;
          background: var(--c-powder);
          color: var(--c-navy);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-title {
          font-size: 1.5rem;
          color: var(--c-navy);
        }

        .modal-badge {
          font-size: 0.75rem;
          background: var(--c-powder);
          color: var(--c-ocean);
          padding: 3px 10px;
          border-radius: 99px;
          font-weight: 700;
        }

        .modal-p {
          color: var(--text-muted);
          font-size: 0.975rem;
          line-height: 1.65;
          margin-bottom: 20px;
        }

        .modal-sub {
          font-size: 1rem;
          color: var(--c-navy);
          margin-bottom: 12px;
        }

        .modal-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .modal-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--text-body);
        }

        @media (max-width: 992px) {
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
    </section>
  );
};

export default Services;
