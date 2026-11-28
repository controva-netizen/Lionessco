import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart, TrendingUp, Lightbulb, Shield } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VALUES = [
  { icon: Heart, title: 'Relationships Over Transactions', desc: 'We believe in building lasting partnerships, not one-off deals. Every interaction is an opportunity to create genuine connection.' },
  { icon: Shield, title: 'Authenticity Wins', desc: 'Genuine connection outperforms scripted sales tactics every time. We help you sell in a way that feels true to who you are.' },
  { icon: TrendingUp, title: 'Commercial Confidence', desc: 'We empower you with the skills and mindset to sell with certainty, clarity, and conviction.' },
  { icon: Lightbulb, title: 'Sustainable Revenue Growth', desc: 'We build systems that deliver results long after our work together ends. This is about lasting transformation.' },
];

const DIFFERENTIATORS = [
  '20 years of commercial leadership experience',
  'Practical, real-world frameworks — not theory',
  'Focus on long-term relationships over transactional selling',
  'Coaching that combines sales psychology with customer service excellence',
  'Boutique, highly personalised support',
  'Flexible engagement models without full-time employment costs',
  'Designed specifically for founders, small businesses and growing teams',
];

export default function About() {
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
      {/* Hero */}
      <section className="relative py-20 sm:py-24 lg:py-36 px-4 sm:px-5 lg:px-10 overflow-hidden" style={{ backgroundColor: '#d9927a' }}>
        <div className="absolute top-0 right-0 w-full sm:w-1/3 h-full">
          <img src="/assets/emma-planning.jpg" alt="" className="w-full h-full object-cover opacity-15 sm:opacity-30" />
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <p className="font-script text-[28px] sm:text-[32px] lg:text-[42px] text-white/80">About</p>
          <h1 className="font-header text-white mt-2 text-hero-page">The Lioness Co</h1>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-p bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16">
            {[
              { icon: Target, label: 'Our Mission', title: 'Empower, Strategise, Grow', text: 'To empower business owners with the confidence, strategies, and systems needed to achieve sustainable revenue growth and long-term success.' },
              { icon: Eye, label: 'Our Vision', title: 'The Trusted Growth Partner', text: 'To be the trusted revenue growth partner for ambitious business owners, helping them grow with confidence, clarity, and lasting impact.' },
            ].map((item) => (
              <div key={item.label} className="reveal flex items-start gap-4 sm:gap-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: 'rgba(217,146,122,0.08)', borderRadius: 14 }}>
                  <item.icon size={20} className="sm:w-[22px] sm:h-[22px]" style={{ color: '#d9927a' }} />
                </div>
                <div>
                  <p className="font-body text-[10px] font-semibold uppercase tracking-[2px] mb-2" style={{ color: '#d9927a' }}>{item.label}</p>
                  <h3 className="font-header text-[20px] sm:text-[24px] mb-2 sm:mb-3 text-theme-heading transition-colors duration-400">{item.title}</h3>
                  <p className="font-body text-[13px] sm:text-[14px] transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emma's Story */}
      <section className="py-16 sm:py-20 lg:py-0 overflow-hidden bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch">
            <div className="w-full lg:w-2/5 px-4 sm:px-5 lg:px-0">
              <img loading="lazy" src="/assets/emma-hero.jpg" alt="Emma Fay" className="reveal w-full h-[320px] sm:h-[400px] lg:h-full object-cover img-feminine" />
            </div>
            <div className="w-full lg:w-3/5 flex items-center px-4 sm:px-5 lg:px-16 py-10 sm:py-12 lg:py-20">
              <div>
                <p className="reveal font-script text-[26px] sm:text-section-subtitle" style={{ color: '#d9927a' }}>Meet Emma</p>
                <h2 className="reveal font-header mt-2 mb-5 sm:mb-6 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)', lineHeight: 1.2 }}>From Corporate Leader to Your Growth Partner</h2>
                <div className="reveal divider-gold mb-6" />
                <div className="space-y-4">
                  <p className="reveal font-body text-[14px] transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                    After two decades in corporate sales and business development, I realised many talented people struggle with sales — not because they lack intelligence or passion, but because they lack confidence, structure and guidance.
                  </p>
                  <p className="reveal font-body text-[14px] transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                    I created The Lioness Co to redefine sales as a relationship-building skill, helping people sell authentically while creating long-term commercial success.
                  </p>
                  <p className="reveal font-body text-[14px] transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                    My approach combines sales psychology with customer service excellence, ensuring that every strategy we build together feels natural, ethical, and effective.
                  </p>
                </div>
                <Link to="/contact" className="reveal btn-girly inline-flex items-center gap-2 mt-8">Work With Me <ArrowRight size={12} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-p bg-theme-dark transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>What We Stand For</p>
            <h2 className="reveal font-header text-white mt-2 text-section-title">Our Core Values</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="reveal p-6 sm:p-8 text-center" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24 }}>
                  <div className="w-12 h-12 mx-auto flex items-center justify-center mb-5" style={{ backgroundColor: 'rgba(217,146,122,0.12)', borderRadius: 14 }}>
                    <Icon size={22} style={{ color: '#d9927a' }} />
                  </div>
                  <h3 className="font-header text-[17px] sm:text-[18px] text-white mb-3">{v.title}</h3>
                  <p className="font-body text-[13px]" style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="section-p bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-20">
            <div className="w-full lg:w-2/5">
              <p className="reveal font-script text-[26px] sm:text-[28px]" style={{ color: '#d9927a' }}>Why Choose Us</p>
              <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)' }}>What Makes The Lioness Co Different</h2>
              <div className="reveal divider-gold mt-5" />
            </div>
            <div className="w-full lg:w-3/5">
              <div className="space-y-0">
                {DIFFERENTIATORS.map((item, i) => (
                  <div key={i} className="reveal flex items-start gap-3 sm:gap-4 py-4 sm:py-5" style={{ borderBottom: i < DIFFERENTIATORS.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#d9927a' }} />
                    <p className="font-body text-[14px] sm:text-[15px]" style={{ color: 'var(--text-primary)', opacity: 0.75, lineHeight: 1.6 }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>Who We Serve</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400 text-section-title">Our Ideal Clients</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {['Small Business Owners', 'Founders & Entrepreneurs', 'Professional Service Firms', 'Startups & Scale-ups', 'Sales Professionals', 'Business Development Teams', 'Women in Business', 'Corporate Teams'].map((client) => (
              <div key={client} className="reveal p-5 sm:p-7 text-center bg-theme-card transition-colors duration-400 flex items-center justify-center min-h-[80px]" style={{ borderRadius: 20, border: '1px solid var(--border-card)' }}>
                <p className="font-body text-[14px] sm:text-[16px] font-semibold text-theme-heading transition-colors duration-400">{client}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 lg:py-36 px-4 sm:px-5 lg:px-10" style={{ backgroundColor: '#d9927a' }} ref={addRef}>
        <div className="max-w-[700px] mx-auto text-center">
          <div className="reveal divider-gold mx-auto mb-6 sm:mb-8" />
          <h2 className="reveal font-header text-white mb-5 sm:mb-6" style={{ fontSize: 'clamp(26px, 6vw, 48px)', lineHeight: 1.15 }}>Let&apos;s Build Your Success Story</h2>
          <Link to="/contact" className="reveal btn-girly-dark inline-block btn-mobile-full">Book a Discovery Call</Link>
        </div>
      </section>
    </div>
  );
}
