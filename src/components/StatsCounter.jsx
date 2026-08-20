import React, { useRef } from 'react';
import { Users, UserCheck, Clock, Award } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const StatsCounter = () => {
  const containerRef = useRef(null);

  const stats = [
    { label: 'Happy Patients', value: 10000, suffix: '+', icon: <Users size={26} /> },
    { label: 'Specialist Doctors', value: 15, suffix: '+', icon: <UserCheck size={26} /> },
    { label: 'Emergency Support', value: 24, suffix: '/7', icon: <Clock size={26} /> },
    { label: 'Care Satisfaction', value: 99, suffix: '%', icon: <Award size={26} /> },
  ];

  useGSAP(() => {
    const numElements = containerRef.current.querySelectorAll('.stat-number');

    numElements.forEach((el) => {
      const targetVal = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';

      gsap.fromTo(el, 
        { innerText: 0 },
        {
          innerText: targetVal,
          duration: 2,
          ease: 'power2.out',
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 95%',
            once: true,
          },
          onUpdate: function() {
            el.innerText = Math.ceil(el.innerText).toLocaleString() + suffix;
          }
        }
      );
    });

    gsap.fromTo('.stat-card',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 95%',
          once: true,
        }
      }
    );

  }, { scope: containerRef });

  return (
    <section className="stats-section" ref={containerRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((item, idx) => (
            <div key={idx} className="stat-card glass-card">
              <div className="stat-icon-wrapper">
                {item.icon}
              </div>
              <div className="stat-content">
                <h3 
                  className="stat-number" 
                  data-target={item.value} 
                  data-suffix={item.suffix}
                >
                  {item.value.toLocaleString()}{item.suffix}
                </h3>
                <p className="stat-label">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .stats-section {
          padding: 40px 0;
          margin-top: -30px;
          position: relative;
          z-index: 20;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .stat-card {
          padding: 24px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid var(--border-light);
        }

        .stat-icon-wrapper {
          width: 52px;
          height: 52px;
          background: linear-gradient(135deg, rgba(3, 4, 94, 0.08) 0%, rgba(0, 180, 216, 0.15) 100%);
          color: var(--c-navy);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--c-navy);
          line-height: 1.1;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
          margin-top: 2px;
        }

        @media (max-width: 992px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          .stats-section {
            margin-top: 0;
            padding: 30px 0;
          }
        }
      `}</style>
    </section>
  );
};

export default StatsCounter;
