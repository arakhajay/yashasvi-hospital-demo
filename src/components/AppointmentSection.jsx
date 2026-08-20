import React, { useState, useRef } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AppointmentSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: 'General Medicine',
    doctor: 'Any Available Doctor',
    message: '',
  });

  const sectionRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  useGSAP(() => {
    gsap.fromTo('.contact-card-left',
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          once: true,
        }
      }
    );

    gsap.fromTo('.contact-card-right',
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          once: true,
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="contact" className="section-padding bg-white" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="badge-pill">
            <Sparkles size={14} className="icon-cyan" />
            <span>Fast & Convenient Care</span>
          </span>
          <h2>Book An Appointment or Visit Us</h2>
          <p>We are available 24/7 in Kale Padal, Hadapsar, Pune. Fill out the quick form or call us directly.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card-left glass-dark">
            <h3 className="contact-title">Hospital Contact Details</h3>
            <p className="contact-sub">Have a medical emergency or question? Reach our desk instantly.</p>

            <div className="contact-info-list mt-6">
              <div className="info-item">
                <div className="item-icon"><MapPin size={20} /></div>
                <div>
                  <strong>Address</strong>
                  <p>Sr. No. 42, Kale Padal, Hadapsar, Pune - 411028, Maharashtra</p>
                </div>
              </div>

              <div className="info-item">
                <div className="item-icon"><Phone size={20} /></div>
                <div>
                  <strong>Emergency Desk (24/7)</strong>
                  <a href="tel:7066994343">7066994343</a>
                </div>
              </div>

              <div className="info-item">
                <div className="item-icon"><Mail size={20} /></div>
                <div>
                  <strong>Official Email</strong>
                  <a href="mailto:yashasvihospital43@gmail.com">yashasvihospital43@gmail.com</a>
                </div>
              </div>

              <div className="info-item">
                <div className="item-icon"><Clock size={20} /></div>
                <div>
                  <strong>OPD Timing</strong>
                  <p>Mon - Sat: 9:00 AM - 9:00 PM | Emergency: 24/7 Open</p>
                </div>
              </div>
            </div>

            <div className="contact-map-btn mt-6">
              <a 
                href="https://g.co/kgs/Cxnxu1" 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-primary w-full"
              >
                <MapPin size={18} />
                <span>Open Google Maps Directions</span>
              </a>
            </div>
          </div>

          <div className="contact-card-right glass-card">
            <h3 className="form-heading">Online Appointment Form</h3>
            <p className="form-sub">Preferred slot confirmation will be texted to your phone number.</p>

            {submitted ? (
              <div className="success-toast">
                <CheckCircle2 size={44} className="icon-cyan" />
                <h4>Appointment Request Received!</h4>
                <p>Thank you, {formData.name}. Our hospital desk will call you back shortly on {formData.phone}.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="appointment-form">
                <div className="form-group">
                  <label>Full Patient Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name"
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input 
                    type="tel" 
                    placeholder="10-digit mobile number"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Department / Specialty</label>
                  <select 
                    value={formData.department}
                    onChange={e => setFormData({...formData, department: e.target.value})}
                  >
                    <option value="General Medicine">General Medicine & Fever</option>
                    <option value="Surgical & Laparoscopy">Surgical & Laparoscopy</option>
                    <option value="Maternity & Gynaecology">Maternity & Gynaecology</option>
                    <option value="Paediatric Care">Paediatric & Child Care</option>
                    <option value="Urology">Urology & Kidney Care</option>
                    <option value="Emergency & ICU">Emergency & ICU Support</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Preferred Doctor</label>
                  <select 
                    value={formData.doctor}
                    onChange={e => setFormData({...formData, doctor: e.target.value})}
                  >
                    <option value="Any Available Doctor">First Available Specialist</option>
                    <option value="Dr. Rakesh Hingane">Dr. Rakesh Hingane (Physician & Surgeon)</option>
                    <option value="Dr. Rutuja Lonkar-Hingane">Dr. Rutuja Lonkar-Hingane (Gynecologist)</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label>Symptoms / Medical Message</label>
                  <textarea 
                    rows="3" 
                    placeholder="Briefly describe your symptoms or query..."
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <div className="form-group full-width mt-2">
                  <button type="submit" className="btn btn-navy w-full">
                    <Send size={18} />
                    <span>Submit Appointment Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 36px;
        }

        .contact-card-left {
          padding: 32px;
          border-radius: 28px;
        }

        .contact-title {
          font-size: 1.6rem;
          color: white;
          margin-bottom: 6px;
        }

        .contact-sub {
          color: rgba(255, 255, 255, 0.75);
          font-size: 0.9rem;
        }

        .contact-info-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .info-item {
          display: flex;
          gap: 14px;
        }

        .item-icon {
          width: 42px;
          height: 42px;
          background: rgba(0, 180, 216, 0.2);
          color: #90E0EF;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .info-item strong {
          display: block;
          color: white;
          font-size: 0.9rem;
        }

        .info-item p, .info-item a {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.85rem;
        }

        .contact-card-right {
          padding: 32px;
          background: white;
        }

        .form-heading {
          font-size: 1.6rem;
          color: var(--c-navy);
          margin-bottom: 4px;
        }

        .form-sub {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: 24px;
        }

        .appointment-form {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          font-weight: 700;
          font-size: 0.825rem;
          color: var(--c-navy);
        }

        .form-group input, .form-group select, .form-group textarea {
          padding: 12px 16px;
          border-radius: 12px;
          border: 1px solid var(--border-light);
          background: var(--bg-page);
          font-family: inherit;
          font-size: 0.9rem;
          color: var(--text-body);
          transition: all 0.3s ease;
        }

        .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--c-cyan);
          background: white;
          box-shadow: 0 0 0 4px rgba(0, 180, 216, 0.15);
        }

        .success-toast {
          text-align: center;
          padding: 36px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .success-toast h4 {
          font-size: 1.3rem;
          color: var(--c-navy);
        }

        .success-toast p {
          color: var(--text-muted);
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
          .appointment-form {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  );
};

export default AppointmentSection;
