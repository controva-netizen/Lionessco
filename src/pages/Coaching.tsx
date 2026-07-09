import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, Heart } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROGRAMS = [
  { name: 'Clarity Session', price: '$497', period: 'one-time', desc: 'A focused 90-minute session to identify your biggest sales opportunities and create a clear action plan.', features: ['90-minute 1:1 coaching session', 'Sales opportunity audit', 'Personalised action plan', 'Email follow-up support'], featured: false, cta: 'Book Now' },
  { name: 'Growth Partner', price: '$1,997', period: '/month', desc: 'Ongoing coaching support for business owners ready to transform their sales performance and build sustainable revenue.', features: ['Two 60-min coaching sessions/month', 'Unlimited email & messaging support', 'Custom sales framework development', 'Pipeline review & optimisation', 'Monthly progress tracking', 'Access to resource library'], featured: true, cta: 'Apply Now' },
  { name: 'VIP Intensive', price: '$4,997', period: 'one-time', desc: 'A full-day immersive experience designed to overhaul your sales strategy, systems, and skills in one powerful session.', features: ['Full-day (6-hour) intensive session', 'Pre-intensive business audit', 'Complete sales strategy overhaul', 'Custom playbook & frameworks', '30 days of follow-up support', 'Priority access to future programs'], featured: false, cta: 'Apply Now' },
];

const COACHING_AREAS = [
  'Sales mindset & confidence building', 'Prospecting & lead generation', 'Discovery & qualification',
  'Pitching & presenting with impact', 'Objection handling', 'Negotiation & closing',
  'Client retention & growth', 'Sales process design', 'Team coaching & leadership', 'Pricing & positioning strategy',
];

export default function Coaching() {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionsRef.current.forEach((section) => {
        if (!section) return;
        const els = section.querySelectorAll('.reveal');
        gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' } });
      });
    });
    return () => ctx.revert();
  }, []);
  const addRef = (el: HTMLElement | null) => { if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el); };

  return (
    <div className="pt-[100px]">
      {/* HERO */}
      <section className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-5 lg:px-10 overflow-hidden" style={{ backgroundColor: '#d9927a' }}>
        <div className="absolute top-0 right-0 w-full sm:w-1/3 h-full">
          <img src="/assets/emma-video-call.jpg" alt="" className="w-full h-full object-cover opacity-15 sm:opacity-30" />
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <p className="font-script text-[28px] sm:text-[32px] lg:text-[42px] text-white/80">Coaching</p>
          <h1 className="font-header text-white mt-2 text-hero-page">Personalised Coaching for Lasting Results</h1>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>Investment</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400 text-section-title">Choose Your Program</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {PROGRAMS.map((plan, i) => (
              <div key={plan.name} className="reveal relative p-6 sm:p-8 lg:p-10 h-full flex flex-col transition-all duration-300 hover:-translate-y-1" style={{
                backgroundColor: plan.featured ? '#2d2d2d' : 'var(--bg-cream)',
                borderRadius: 24,
                border: plan.featured ? '2px solid #d9927a' : '1px solid var(--border-card)',
                boxShadow: plan.featured ? '0 8px 40px rgba(0,0,0,0.12)' : 'var(--shadow-card)',
                transform: plan.featured ? 'scale(1.02)' : 'scale(1)',
              }}>
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 font-body text-[10px] font-semibold uppercase tracking-[2px] text-white px-4 py-1.5 flex items-center gap-1.5" style={{ backgroundColor: '#d9927a', borderRadius: 9999 }}>
                    <Star size={12} /> Most Popular
                  </div>
                )}
                <h3 className="font-header text-[20px] sm:text-[22px] mb-2" style={{ color: plan.featured ? '#fff' : 'var(--text-heading)' }}>{plan.name}</h3>
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="font-header" style={{ fontSize: 'clamp(32px, 8vw, 42px)', color: '#d9927a', lineHeight: 1 }}>{plan.price}</span>
                  <span className="font-body text-[12px] sm:text-[13px]" style={{ color: plan.featured ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)' }}>{plan.period}</span>
                </div>
                <p className="font-body text-[13px] sm:text-[14px] mb-6" style={{ color: plan.featured ? 'rgba(255,255,255,0.65)' : 'var(--text-muted)', lineHeight: 1.7 }}>{plan.desc}</p>
                <ul className="space-y-2 sm:space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#d9927a' }} />
                      <span className="font-body text-[13px]" style={{ color: plan.featured ? 'rgba(255,255,255,0.7)' : 'var(--text-primary)', opacity: plan.featured ? 1 : 0.75 }}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`block w-full text-center ${plan.featured ? 'btn-solid' : 'btn-girly'}`} style={{ paddingLeft: '12px', paddingRight: '12px' }}>{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE + COACHING PHILOSOPHY */}
      <section className="py-0 overflow-hidden bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch">
            <div className="w-full lg:w-2/5 relative px-4 sm:px-5 lg:px-0">
              <img src="/assets/emma-coaching.jpg" alt="1:1 Coaching session" className="reveal w-full h-[280px] sm:h-[350px] lg:h-[500px] object-cover img-feminine" />
            </div>
            <div className="w-full lg:w-3/5 flex items-center px-4 sm:px-5 lg:px-16 py-10 sm:py-12 lg:py-20">
              <div>
                <p className="reveal font-script text-[26px] sm:text-section-subtitle" style={{ color: '#d9927a' }}>The Coaching Experience</p>
                <h2 className="reveal font-header mt-2 mb-5 sm:mb-6 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)', lineHeight: 1.2 }}>
                  A Safe Space to Grow Your Confidence
                </h2>
                <div className="reveal divider-gold mb-6" />
                <p className="reveal font-body text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  Coaching with The Lioness Co is a judgement-free zone. Whether you are terrified of sales or just looking to refine your approach, we meet you exactly where you are.
                </p>
                <p className="reveal font-body text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  Every session blends practical strategy with mindset work — because selling well is as much about confidence as it is about technique.
                </p>
                <p className="reveal font-body text-[14px] mb-8 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  You will leave each session with clear action items, renewed motivation, and the tools to turn conversation into revenue.
                </p>
                <div className="reveal flex items-center gap-2">
                  <Heart size={16} style={{ color: '#d9927a' }} fill="#d9927a" />
                  <span className="font-body text-[13px]" style={{ color: 'var(--text-muted)' }}>100% confidential, supportive, and tailored to you</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COACHING AREAS */}
      <section className="section-p bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-20">
            <div className="w-full lg:w-2/5">
              <p className="reveal font-script text-[26px] sm:text-[28px]" style={{ color: '#d9927a' }}>What We Cover</p>
              <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)' }}>Coaching Tailored to Your Needs</h2>
              <div className="reveal divider-gold mt-5" />
              <p className="reveal font-body text-[13px] sm:text-[14px] mt-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                Every coaching engagement is personalised. We focus on the areas that will have the biggest impact on your revenue growth.
              </p>
            </div>
            <div className="w-full lg:w-3/5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COACHING_AREAS.map((area) => (
                  <div key={area} className="reveal flex items-center gap-3 p-3.5 sm:p-4 bg-theme-cream transition-colors duration-400" style={{ borderRadius: 20, border: '1px solid var(--border-card)' }}>
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#d9927a' }} />
                    <p className="font-body text-[13px] sm:text-[14px] text-theme-heading transition-colors duration-400" style={{ opacity: 0.8 }}>{area}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 lg:py-36 px-4 sm:px-5 lg:px-10" style={{ backgroundColor: '#d9927a' }} ref={addRef}>
        <div className="max-w-[700px] mx-auto text-center">
          <div className="reveal divider-gold mx-auto mb-6 sm:mb-8" />
          <h2 className="reveal font-header text-white mb-5 sm:mb-6" style={{ fontSize: 'clamp(26px, 6vw, 46px)' }}>Ready to Transform Your Sales Performance?</h2>
          <Link to="/contact" className="reveal btn-girly-dark inline-block btn-mobile-full">Book a Discovery Call</Link>
        </div>
      </section>
    </div>
  );
}
