import React, { useRef } from 'react';
import { GraduationCap, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DoctorTeam = () => {
  const teamRef = useRef(null);

  const doctors = [
    {
      name: 'Dr. Rakesh Hingane',
      role: 'Consultant Physician & Surgeon',
      specs: ['Internal Medicine', 'Laparoscopy', 'Emergency & Critical Care', 'Adult & Geriatric Care'],
      exp: '10+ Years Care',
      desc: 'Expert general physician and surgeon with a focus on quick recovery, accurate diagnosis, and personalized patient wellness in Hadapsar.',
      img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800',
    },
    {
      name: 'Dr. Rutuja Lonkar-Hingane',
      role: 'Consultant Obstetrician & Gynecologist',
      specs: ['High-Risk Pregnancy', 'Normal & Painless Delivery', 'Infertility Guidance', 'Paediatric Wellness'],
      exp: '10+ Years Care',
      desc: 'Compassionate maternity specialist dedicated to safe deliveries, mother & child nutrition, and advanced gynecological treatments.',
      img: 'https://images.unsplash.com/photo-1594824813566-88855ce78905?auto=format&fit=crop&q=80&w=800',
    },
  ];

  useGSAP(() => {
    gsap.fromTo('.doctor-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: teamRef.current,
          start: 'top 95%',
          once: true,
        }
      }
    );
  }, { scope: teamRef });

  return (
    <section id="doctors" className="section-padding bg-white" ref={teamRef}>
      <div className="container">
        <div className="section-header">
          <span className="badge-pill">
            <Sparkles size={14} className="icon-cyan" />
            <span>Expert Medical Leadership</span>
          </span>
          <h2>Meet Our Lead Doctors & Specialists</h2>
          <p>
            Dedicated doctors committed to patient safety, empathy, and state-of-the-art treatment for every member of your family.
          </p>
        </div>

        <div className="doctors-grid">
          {doctors.map((doc, idx) => (
            <div key={idx} className="doctor-card glass-card">
              <div className="doctor-img-box">
                <img src={doc.img} alt={doc.name} />
                <div className="exp-badge">
                  <GraduationCap size={16} />
                  <span>{doc.exp}</span>
                </div>
              </div>

              <div className="doctor-info">
                <h3 className="doctor-name">{doc.name}</h3>
                <span className="doctor-role">{doc.role}</span>
                <p className="doctor-desc">{doc.desc}</p>

                <h4 className="specs-title">Key Clinical Expertise:</h4>
                <div className="specs-pills">
                  {doc.specs.map((spec, i) => (
                    <span key={i} className="spec-pill">
                      <CheckCircle2 size={13} className="icon-cyan" />
                      <span>{spec}</span>
                    </span>
                  ))}
                </div>

                <div className="doctor-actions">
                  <a href="tel:7066994343" className="btn btn-navy btn-block">
                    <Calendar size={16} />
                    <span>Book OPD Consult</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 36px;
          max-width: 1080px;
          margin: 0 auto;
        }

        .doctor-card {
          padding: 28px;
          background: white;
          border: 1px solid var(--border-light);
          display: flex;
          flex-direction: column;
        }

        .doctor-img-box {
          position: relative;
          height: 280px;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 20px;
        }

        .doctor-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .exp-badge {
          position: absolute;
          bottom: 14px;
          left: 14px;
          background: var(--c-navy);
          color: white;
          padding: 6px 12px;
          border-radius: 99px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.775rem;
          font-weight: 700;
        }

        .doctor-name {
          font-size: 1.5rem;
          color: var(--c-navy);
          margin-bottom: 4px;
        }

        .doctor-role {
          display: block;
          font-size: 0.9rem;
          color: var(--c-ocean);
          font-weight: 700;
          margin-bottom: 14px;
        }

        .doctor-desc {
          font-size: 0.925rem;
          color: var(--text-muted);
          margin-bottom: 18px;
          line-height: 1.55;
        }

        .specs-title {
          font-size: 0.825rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--c-navy);
          margin-bottom: 10px;
        }

        .specs-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }

        .spec-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--c-powder);
          color: var(--c-navy);
          padding: 5px 10px;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .btn-block {
          width: 100%;
          justify-content: center;
        }

        @media (max-width: 868px) {
          .doctors-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default DoctorTeam;
