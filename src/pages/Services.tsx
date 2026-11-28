import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, TrendingUp, HeartHandshake, FileText, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { icon: Users, title: 'Sales Coaching (1:1 & Teams)', subtitle: 'Personalised coaching for individuals and teams', desc: 'Whether you are a solopreneur looking to build your confidence or a team leader wanting to develop your sales capability, our coaching programs are tailored to your specific needs.', features: ['1:1 private coaching sessions', 'Team coaching and group workshops', 'Sales mindset and confidence building', 'Accountability and progress tracking', 'Customised coaching plans'], link: '/coaching' },
  { icon: BookOpen, title: 'Sales Workshops & Training', subtitle: 'Interactive, practical learning experiences', desc: 'Our workshops are designed to be highly interactive and immediately actionable. We cover everything from prospecting to closing.', features: ['Prospecting & lead generation', 'Qualification frameworks', 'Pitch & presentation skills', 'Objection handling', 'Negotiation & closing techniques', 'Client retention strategies'], link: '/workshops' },
  { icon: TrendingUp, title: 'Commercial Strategy & Consulting', subtitle: 'Strategic guidance for sustainable growth', desc: 'We work with you to develop a comprehensive commercial strategy that aligns with your business goals.', features: ['Revenue growth strategy', 'Pricing & positioning analysis', 'Go-to-market planning', 'Sales process optimisation', 'Market & competitor analysis', 'KPI & performance frameworks'], link: '/contact' },
  { icon: HeartHandshake, title: 'Business Development Partner Services', subtitle: 'Embedded support for consistent pipeline growth', desc: 'For businesses that need hands-on business development support without the cost of a full-time employee.', features: ['Embedded business development', 'Pipeline building & management', 'Partner & channel development', 'CRM setup & optimisation', 'Lead nurturing systems', 'Flexible engagement models'], link: '/contact' },
  { icon: FileText, title: 'Revenue Growth Resources & Templates', subtitle: 'Proven tools you can implement immediately', desc: 'Access our library of proven sales frameworks, templates, and resources designed to accelerate your revenue growth.', features: ['Sales script templates', 'Email sequence frameworks', 'Proposal & quote templates', 'Pricing strategy guides', 'CRM best practices', 'Sales playbook templates'], link: '/resources' },
];

export default function Services() {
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
          <img src="/assets/emma-coaching.jpg" alt="" className="w-full h-full object-cover opacity-15 sm:opacity-30" />
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <p className="font-script text-[28px] sm:text-[32px] lg:text-[42px] text-white/80">What We Do</p>
          <h1 className="font-header text-white mt-2 text-hero-page">Everything You Need to Grow</h1>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="space-y-12 sm:space-y-16 lg:space-y-24">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              const isReversed = i % 2 !== 0;
              return (
                <div key={service.title} className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start gap-8 sm:gap-10 lg:gap-16`}>
                  <div className="w-full lg:w-2/5">
                    <div className="reveal p-7 sm:p-10 lg:p-14 h-full flex flex-col items-center justify-center text-center bg-theme-cream transition-colors duration-400" style={{ borderRadius: 24, minHeight: 240, border: '1px solid var(--border-card)' }}>
                      <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center mb-5 sm:mb-6" style={{ backgroundColor: 'rgba(217,146,122,0.1)', borderRadius: 18 }}>
                        <Icon size={26} className="sm:w-7 sm:h-7" style={{ color: '#d9927a' }} />
                      </div>
                      <h3 className="font-header text-[20px] sm:text-[22px] mb-2 text-theme-heading transition-colors duration-400">{service.title}</h3>
                      <p className="font-body text-[12px] sm:text-[13px]" style={{ color: 'var(--text-muted)' }}>{service.subtitle}</p>
                    </div>
                  </div>
                  <div className="w-full lg:w-3/5 pt-0 sm:pt-2">
                    <p className="reveal font-body text-[14px] sm:text-[15px] mb-5 sm:mb-6 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{service.desc}</p>
                    <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 sm:mb-8">
                      {service.features.map((f) => (
                        <div key={f} className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#d9927a' }} />
                          <p className="font-body text-[13px]" style={{ color: 'var(--text-primary)', opacity: 0.7 }}>{f}</p>
                        </div>
                      ))}
                    </div>
                    <Link to={service.link} className="reveal font-body text-[10px] font-semibold uppercase tracking-[2px] inline-flex items-center gap-2 transition-all hover:gap-3" style={{ color: '#d9927a' }}>Learn More <ArrowRight size={12} /></Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMAGE + TESTIMONIAL STRIP */}
      <section className="py-0 overflow-hidden bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch">
            <div className="w-full lg:w-2/5 relative px-4 sm:px-5 lg:px-0">
              <img loading="lazy" src="/assets/emma-handshake.jpg" alt="Business partnership" className="reveal w-full h-[280px] sm:h-[350px] lg:h-[500px] object-cover img-feminine" />
            </div>
            <div className="w-full lg:w-3/5 flex items-center px-4 sm:px-5 lg:px-16 py-10 sm:py-12 lg:py-20">
              <div>
                <p className="reveal font-script text-[26px] sm:text-section-subtitle" style={{ color: '#d9927a' }}>Partnership Approach</p>
                <h2 className="reveal font-header mt-2 mb-5 sm:mb-6 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)', lineHeight: 1.2 }}>
                  We Work Alongside You, Not Just For You
                </h2>
                <div className="reveal divider-gold mb-6" />
                <p className="reveal font-body text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  Every engagement is a true partnership. We embed ourselves in your business, understand your culture, and design solutions that fit your unique context — not generic templates.
                </p>
                <p className="reveal font-body text-[14px] mb-8 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  From initial discovery through implementation and beyond, you have a dedicated partner invested in your success.
                </p>
                <Link to="/contact" className="reveal btn-girly inline-flex items-center gap-2">Start a Partnership <ArrowRight size={12} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>How It Works</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400 text-section-title">Your Transformation Journey</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[{ step: '01', title: 'Discover', desc: 'We start with a deep dive into your business, goals, and current challenges.' }, { step: '02', title: 'Design', desc: 'Together we create a tailored strategy and action plan that aligns with your goals.' }, { step: '03', title: 'Deliver', desc: 'We implement the plan together, providing ongoing support and accountability.' }].map((item) => (
              <div key={item.step} className="reveal text-center p-7 sm:p-10 bg-theme-cream transition-colors duration-400" style={{ borderRadius: 24, border: '1px solid var(--border-card)' }}>
                <p className="font-header mb-4 sm:mb-5" style={{ fontSize: 'clamp(56px, 12vw, 72px)', color: '#d9927a', opacity: 0.12, lineHeight: 1 }}>{item.step}</p>
                <h3 className="font-header text-[22px] sm:text-[24px] mb-3 text-theme-heading transition-colors duration-400">{item.title}</h3>
                <p className="font-body text-[13px] sm:text-[14px] transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 lg:py-36 px-4 sm:px-5 lg:px-10 bg-theme-dark transition-colors duration-400" ref={addRef}>
        <div className="max-w-[700px] mx-auto text-center">
          <div className="reveal divider-gold mx-auto mb-6 sm:mb-8" />
          <h2 className="reveal font-header text-white mb-5 sm:mb-6" style={{ fontSize: 'clamp(26px, 6vw, 46px)' }}>Not Sure Which Service is Right?</h2>
          <Link to="/contact" className="reveal btn-girly-dark inline-block btn-mobile-full">Book Your Free Call</Link>
        </div>
      </section>
    </div>
  );
}
