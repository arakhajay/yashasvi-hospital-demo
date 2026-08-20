import React, { useRef } from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const containerRef = useRef(null);

  const reviews = [
    {
      name: 'Swapnil Bhakare',
      role: 'Patient',
      rating: 5,
      text: 'All treatments are available at the hospital. Specialist doctors are present 24/7. Cost-effective and highly supportive nursing staff. Undoubtedly one of the best hospitals in Hadapsar.',
    },
    {
      name: 'Amol Bhujbal',
      role: 'Patient',
      rating: 5,
      text: 'The hospital provides top-class treatment. Very clean ambiance and cooperative staff. Dr. Rakesh sir is extremely helpful and treats every patient with genuine care.',
    },
    {
      name: 'Payal',
      role: 'Maternity Patient',
      rating: 5,
      text: 'Heartfelt gratitude to Dr. Rutuja Ma’am & Dr. Rakesh Hingane Sir for their expert medical guidance. They made my maternity journey smooth, safe, and positive.',
    },
    {
      name: 'Vinay K.',
      role: 'Patient',
      rating: 5,
      text: 'Friendly staff, pristine hygiene standards, and smooth insurance desk. Dr. Rutuja’s optimism gives immense confidence to patients.',
    },
    {
      name: 'Rahul S.',
      role: 'Patient',
      rating: 5,
      text: 'The most reliable healthcare center in Kale Padal. Fully equipped for pediatric and geriatric emergencies. TPA claim was handled effortlessly.',
    },
    {
      name: 'Priya M.',
      role: 'Patient',
      rating: 5,
      text: 'Outstanding nursing care. The doctors explained the entire treatment plan transparently. Highly recommended for family medical needs.',
    },
  ];

  useGSAP(() => {
    gsap.fromTo('.reviews-header',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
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
    <section id="reviews" className="section-padding reviews-section" ref={containerRef}>
      <div className="container">
        <div className="section-header reviews-header">
          <span className="badge-pill">
            <Sparkles size={14} className="icon-cyan" />
            <span>Wall of Patient Love</span>
          </span>
          <h2>Trusted By Families Across Hadapsar</h2>
          <p>Read real stories of healing, maternity comfort, and recovery from our valued patients.</p>
        </div>
      </div>

      <div className="marquee-wrapper mt-8">
        <div className="marquee-track">
          {[...reviews, ...reviews].map((rev, i) => (
            <div key={i} className="review-card glass-card">
              <div className="card-top">
                <Quote size={24} className="quote-icon" />
                <div className="stars">
                  {[...Array(rev.rating)].map((_, s) => (
                    <Star key={s} size={15} className="star-filled" />
                  ))}
                </div>
              </div>

              <p className="review-text">"{rev.text}"</p>

              <div className="patient-footer">
                <div className="patient-avatar">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="patient-name">{rev.name}</h4>
                  <span className="patient-tag">{rev.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .reviews-section {
          background: linear-gradient(180deg, #F4FAFC 0%, #CAF0F8 100%);
          overflow: hidden;
        }

        .marquee-wrapper {
          display: flex;
          overflow: hidden;
          user-select: none;
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }

        .marquee-track {
          display: flex;
          gap: 20px;
          animation: marqueeScroll 35s linear infinite;
          width: max-content;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .review-card {
          width: 340px;
          padding: 24px;
          background: white;
          border: 1px solid var(--border-light);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          flex-shrink: 0;
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .quote-icon {
          color: var(--c-cyan);
          opacity: 0.8;
        }

        .stars {
          display: flex;
          gap: 3px;
        }

        .star-filled {
          color: #F59E0B;
          fill: #F59E0B;
        }

        .review-text {
          font-size: 0.9rem;
          color: var(--text-body);
          line-height: 1.55;
          font-style: italic;
          margin-bottom: 20px;
        }

        .patient-footer {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .patient-avatar {
          width: 38px;
          height: 38px;
          background: var(--c-navy);
          color: #CAF0F8;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1rem;
        }

        .patient-name {
          font-size: 0.9rem;
          color: var(--c-navy);
          margin-bottom: 2px;
        }

        .patient-tag {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
