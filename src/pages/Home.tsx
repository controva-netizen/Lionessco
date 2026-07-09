import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, BookOpen, HeartHandshake, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { num: '01', icon: Users, title: 'Sales Coaching', desc: '1:1 and team coaching to build confidence and close more deals with authenticity.', link: '/coaching' },
  { num: '02', icon: BookOpen, title: 'Workshops & Training', desc: 'Interactive sessions that equip your team with practical, real-world sales skills.', link: '/workshops' },
  { num: '03', icon: TrendingUp, title: 'Commercial Strategy', desc: 'Data-driven strategies and roadmaps to accelerate your revenue growth.', link: '/services' },
  { num: '04', icon: HeartHandshake, title: 'Business Development', desc: 'Embedded partner services to build pipeline and drive consistent growth.', link: '/services' },
  { num: '05', icon: Award, title: 'Growth Resources', desc: 'Proven templates, frameworks, and tools you can implement immediately.', link: '/resources' },
];

const STATS = [
  { value: '18+', label: 'Years Experience' },
  { value: '500+', label: 'Clients Coached' },
  { value: '$50M+', label: 'Revenue Generated' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const TESTIMONIALS = [
  { quote: "Emma completely transformed how our team approaches sales. Her coaching gave us the confidence and structure we needed to double our revenue in 6 months.", name: 'Sarah Mitchell', title: 'Founder, Bloom Studio' },
  { quote: "Working with The Lioness Co was a game-changer. Emma's practical frameworks and authentic approach helped me build a sales process that feels natural and gets real results.", name: 'Jessica Chen', title: 'CEO, Luxe Interiors' },
  { quote: "The VIP intensive was exactly what I needed. Emma helped me identify blind spots and create a clear roadmap for growth. Best investment I've made.", name: 'Amara Okafor', title: 'Director, Studio AO' },
];

function MarqueeStrip() {
  const text = 'Empower \u2022 Elevate \u2022 Evolve \u2022 Transform \u2022 Grow \u2022 Thrive \u2022 ';
  return (
    <div className="overflow-hidden py-5 bg-theme-dark transition-colors duration-400">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...Array(4)].map((_, i) => (
          <span key={i} className="font-header text-[15px] lg:text-[17px] tracking-[3px] uppercase mx-4" style={{ color: 'rgba(255,255,255,0.25)' }}>
            {text}{text}{text}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 });
      gsap.from('.hero-script', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.5 });
      gsap.from('.hero-desc', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.7 });
      gsap.from('.hero-btns', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.9 });
      gsap.from('.hero-img', { x: 60, opacity: 0, duration: 1.4, ease: 'power3.out', delay: 0.4 });

      sectionsRef.current.forEach((section) => {
        if (!section) return;
        const els = section.querySelectorAll('.reveal');
        gsap.fromTo(els, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  const addRef = (el: HTMLElement | null) => { if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el); };

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex items-center overflow-hidden" style={{ backgroundColor: '#d9927a' }}>
        <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full">
          <img src="/assets/hero-emma.jpg" alt="Emma Gronow" className="w-full h-full object-cover hero-img opacity-40 lg:opacity-100" style={{ filter: 'brightness(0.92)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(217,146,122,0.92) 0%, rgba(217,146,122,0.3) 35%, transparent 72%)' }} />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-5 lg:px-10 pt-28 sm:pt-32 pb-16 sm:pb-20 w-full">
          <div className="max-w-[580px]">
            <p className="font-body text-[10px] font-semibold uppercase tracking-[3px] sm:tracking-[4px] mb-4 sm:mb-6 hero-title" style={{ color: 'rgba(255,255,255,0.85)' }}>Revenue Growth Specialists</p>
            <h1 className="font-header text-white mb-2 hero-title text-hero-main">Build</h1>
            <h1 className="font-script text-white mb-6 hero-script text-hero-script">Commercial Confidence</h1>
            <p className="font-body text-[15px] sm:text-[16px] lg:text-[17px] mb-8 sm:mb-10 max-w-[460px] hero-desc" style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.7 }}>
              Boutique coaching and consulting for founders and businesses ready to generate sustainable revenue through authentic relationship-building.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 hero-btns">
              <Link to="/contact" className="btn-girly-dark text-center btn-mobile-full">Book a Discovery Call</Link>
              <Link to="/services" className="relative font-body text-[11px] font-medium uppercase tracking-[2.5px] text-white/90 px-8 py-3.5 border border-white/30 text-center overflow-hidden btn-mobile-full" style={{ borderRadius: 9999, transition: 'all 0.4s ease' }}>Explore Services</Link>
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {/* AS SEEN IN */}
      <section className="py-8 sm:py-10 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400">
        <div className="max-w-[1280px] mx-auto text-center">
          <div ref={addRef}>
            <p className="reveal font-body text-[10px] font-semibold uppercase tracking-[3px] mb-5 sm:mb-6" style={{ color: '#d9927a' }}>As Seen In</p>
            <div className="reveal flex flex-wrap items-center justify-center gap-5 sm:gap-8 lg:gap-14">
              {['VOGUE', 'Forbes', 'ELLE', 'Harpers Bazaar', 'marie claire'].map((name) => (
                <span key={name} className="font-header text-[13px] sm:text-[15px] lg:text-[19px] tracking-[2px]" style={{ color: 'var(--text-heading)', opacity: 0.15 }}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-p bg-theme transition-colors duration-400" ref={addRef}>
        <div className="container-m">
          <div className="text-center mb-12 sm:mb-16">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>What We Do</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400 text-section-title">Services Designed to Scale</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.num} to={s.link} className="reveal group p-6 sm:p-8 lg:p-10 bg-theme-card card-premium transition-colors duration-400">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 flex items-center justify-center" style={{ backgroundColor: 'rgba(217,146,122,0.1)', borderRadius: 14 }}>
                      <Icon size={20} style={{ color: '#d9927a' }} />
                    </div>
                    <span className="font-header text-[32px]" style={{ color: '#d9927a', opacity: 0.15, lineHeight: 1 }}>{s.num}</span>
                  </div>
                  <h3 className="font-header text-[18px] sm:text-[20px] mb-3 text-theme-heading transition-colors duration-400">{s.title}</h3>
                  <p className="font-body text-[13px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{s.desc}</p>
                  <span className="font-body text-[10px] font-semibold uppercase tracking-[2px] inline-flex items-center gap-2 transition-all group-hover:gap-3" style={{ color: '#d9927a' }}>
                    Learn More <ArrowRight size={12} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT EMMA */}
      <section className="py-16 sm:py-20 lg:py-0 overflow-hidden bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch">
            <div className="w-full lg:w-1/2 relative px-4 sm:px-5 lg:px-0">
              <img src="/assets/emma-hero.jpg" alt="Emma Gronow" className="reveal w-full h-[320px] sm:h-[400px] lg:h-[650px] object-cover img-feminine" />
            </div>
            <div className="w-full lg:w-1/2 flex items-center px-4 sm:px-5 lg:px-16 py-10 sm:py-12 lg:py-20">
              <div>
                <p className="reveal font-script text-[26px] sm:text-section-subtitle" style={{ color: '#d9927a' }}>Meet Emma</p>
                <h2 className="reveal font-header mt-2 mb-5 sm:mb-6 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)', lineHeight: 1.2 }}>
                  18+ Years of Commercial Leadership, Now Dedicated to Your Growth
                </h2>
                <div className="reveal divider-gold mb-6" />
                <p className="reveal font-body text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  After almost two decades in corporate sales and business development, I realised that talented people struggle with sales — not because they lack skill, but because they lack confidence, structure, and the right guidance.
                </p>
                <p className="reveal font-body text-[14px] mb-8 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  I created The Lioness Co to redefine sales as a relationship-building skill — helping people sell authentically while creating long-term commercial success.
                </p>
                <Link to="/about" className="reveal btn-girly inline-flex items-center gap-2">Read My Story <ArrowRight size={12} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-5 lg:px-10" style={{ backgroundColor: '#d9927a' }} ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="reveal text-center">
                <p className="font-header text-white mb-1" style={{ fontSize: 'clamp(30px, 8vw, 56px)', lineHeight: 1 }}>{stat.value}</p>
                <p className="font-body text-[10px] sm:text-[11px] font-semibold uppercase tracking-[1.5px] sm:tracking-[2px]" style={{ color: 'rgba(255,255,255,0.7)' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-p bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="container-m">
          <div className="text-center mb-12 sm:mb-14">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>The Process</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400 text-section-title">Your Transformation Journey</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { step: '01', title: 'Discover', desc: 'We start with a deep dive into your business, goals, and current challenges to understand exactly where you are and what you need.' },
              { step: '02', title: 'Design', desc: 'Together we create a tailored strategy and action plan that aligns with your goals, resources, and timeline for success.' },
              { step: '03', title: 'Deliver', desc: 'We implement the plan together, providing ongoing support, accountability, and adjustments as needed.' },
            ].map((item) => (
              <div key={item.step} className="reveal text-center p-7 sm:p-10 bg-theme-cream transition-colors duration-400" style={{ borderRadius: 24, border: '1px solid var(--border-card)' }}>
                <p className="font-header mb-4 sm:mb-5" style={{ fontSize: 'clamp(56px, 12vw, 72px)', color: '#d9927a', opacity: 0.12, lineHeight: 1 }}>{item.step}</p>
                <h3 className="font-header text-[22px] sm:text-[24px] mb-3 text-theme-heading transition-colors duration-400">{item.title}</h3>
                <p className="font-body text-[13px] transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-p bg-theme-dark transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>Testimonials</p>
            <h2 className="reveal font-header text-white mt-2 text-section-title">What Our Clients Say</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="reveal p-6 sm:p-8 lg:p-10" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24 }}>
                <p className="font-header text-[36px] sm:text-[42px] leading-none mb-4" style={{ color: '#d9927a', opacity: 0.4 }}>&ldquo;</p>
                <p className="font-body text-[13px] sm:text-[14px] italic mb-6 sm:mb-8" style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8 }}>{t.quote}</p>
                <div>
                  <p className="font-body text-[14px] font-medium text-white">{t.name}</p>
                  <p className="font-body text-[12px]" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 lg:py-36 px-4 sm:px-5 lg:px-10" style={{ backgroundColor: '#d9927a' }} ref={addRef}>
        <div className="max-w-[700px] mx-auto text-center">
          <div className="reveal divider-gold mx-auto mb-6 sm:mb-8" />
          <h2 className="reveal font-header text-white mb-5 sm:mb-6" style={{ fontSize: 'clamp(26px, 6vw, 52px)', lineHeight: 1.15 }}>Ready to Build the Business of Your Dreams?</h2>
          <p className="reveal font-body text-[15px] sm:text-[16px] mb-8 sm:mb-10 px-2 sm:px-0" style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.7 }}>
            Let&apos;s talk about where you are, where you want to be, and how we&apos;ll get you there. No pressure — just clarity.
          </p>
          <Link to="/contact" className="reveal btn-girly-dark inline-block btn-mobile-full">Book Your Free Discovery Call</Link>
        </div>
      </section>
    </div>
  );
}
