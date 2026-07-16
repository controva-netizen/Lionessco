import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileText, Lock, ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FREE_RESOURCES = [
  { title: 'The Revenue Growth Checklist', desc: 'A comprehensive checklist to audit your current sales process and identify quick wins.', type: 'PDF Guide' },
  { title: '5 Sales Scripts That Actually Work', desc: 'Proven conversation frameworks for prospecting, discovery, and closing.', type: 'Template Pack' },
  { title: 'Pricing Strategy Workbook', desc: 'A step-by-step workbook to help you price your services with confidence.', type: 'Workbook' },
  { title: 'Email Sequence Templates', desc: 'Ready-to-use email templates for nurturing leads and converting opportunities.', type: 'Template Pack' },
];

const PAID_RESOURCES = [
  { title: 'The Complete Sales Playbook', desc: 'A comprehensive sales playbook with scripts, frameworks, and strategies for every stage of the sales process.', price: '$97', type: 'Digital Guide' },
  { title: 'Revenue Growth Masterclass', desc: 'A 6-module video course covering everything from mindset to closing.', price: '$297', type: 'Online Course' },
  { title: 'Business Development Toolkit', desc: 'The complete toolkit for building and managing your sales pipeline.', price: '$147', type: 'Toolkit' },
  { title: 'Proposal & Quote Template Pack', desc: 'Professional, conversion-optimised proposal and quote templates.', price: '$67', type: 'Template Pack' },
];

export default function Resources() {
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
          <img src="/assets/desk-flatlay.jpg" alt="" className="w-full h-full object-cover opacity-15 sm:opacity-30" />
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <p className="font-script text-[28px] sm:text-[32px] lg:text-[42px] text-white/80">Resources</p>
          <h1 className="font-header text-white mt-2 text-hero-page">Tools to Accelerate Your Growth</h1>
        </div>
      </section>

      {/* FREE RESOURCES */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>Free Downloads</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(24px, 5vw, 42px)' }}>Start With These Free Resources</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {FREE_RESOURCES.map((r, i) => (
              <Link to="/contact" key={r.title} className="reveal p-5 sm:p-7 flex items-start gap-4 sm:gap-5 bg-theme-cream transition-all hover:-translate-y-0.5 hover:shadow-lg transition-colors duration-400 cursor-pointer" style={{ borderRadius: 24, border: '1px solid var(--border-card)' }}>
                <div className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: 'rgba(217,146,122,0.1)', borderRadius: 14 }}>
                  <Download size={17} className="sm:w-[18px] sm:h-[18px]" style={{ color: '#d9927a' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-body text-[9px] sm:text-[10px] font-semibold uppercase tracking-[1.5px] px-2 py-0.5" style={{ backgroundColor: 'rgba(217,146,122,0.1)', color: '#d9927a', borderRadius: 9999 }}>{r.type}</span>
                    <span className="font-body text-[9px] sm:text-[10px] font-medium uppercase tracking-[1px]" style={{ color: '#c8a46a' }}>Contact to Download</span>
                  </div>
                  <h3 className="font-header text-[16px] sm:text-[18px] mb-1 text-theme-heading transition-colors duration-400">{r.title}</h3>
                  <p className="font-body text-[12px] sm:text-[13px] transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{r.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSPACE IMAGE SECTION */}
      <section className="py-0 overflow-hidden bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row-reverse items-stretch">
            <div className="w-full lg:w-2/5 relative px-4 sm:px-5 lg:px-0">
              <img src="/assets/workspace-pink.jpg" alt="Feminine workspace" className="reveal w-full h-[280px] sm:h-[350px] lg:h-[500px] object-cover img-feminine" />
            </div>
            <div className="w-full lg:w-3/5 flex items-center px-4 sm:px-5 lg:px-16 py-10 sm:py-12 lg:py-20">
              <div>
                <p className="reveal font-script text-[26px] sm:text-section-subtitle" style={{ color: '#d9927a' }}>Created With Care</p>
                <h2 className="reveal font-header mt-2 mb-5 sm:mb-6 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)', lineHeight: 1.2 }}>
                  Tools Designed for Real Business Results
                </h2>
                <div className="reveal divider-gold mb-6" />
                <p className="reveal font-body text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  Every resource in our library has been developed, tested, and refined through years of hands-on commercial experience. These are not generic templates — they are proven frameworks that work.
                </p>
                <p className="reveal font-body text-[14px] mb-8 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  Whether you are just starting out or looking to optimise your existing sales process, our resources give you the structure and confidence to take action immediately.
                </p>
                <div className="reveal flex items-center gap-2">
                  <Sparkles size={16} style={{ color: '#c8a46a' }} />
                  <span className="font-body text-[13px]" style={{ color: 'var(--text-muted)' }}>New resources added every month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PREMIUM RESOURCES */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>Premium Resources</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(24px, 5vw, 42px)' }}>Take Your Growth to the Next Level</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {PAID_RESOURCES.map((r, i) => (
              <div key={r.title} className="reveal p-6 sm:p-8 h-full flex flex-col bg-theme-cream transition-colors duration-400" style={{ borderRadius: 24, border: '1px solid var(--border-card)', borderTop: '3px solid #d9927a', boxShadow: 'var(--shadow-card)' }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center" style={{ backgroundColor: 'rgba(217,146,122,0.08)', borderRadius: 14 }}>
                    <FileText size={17} className="sm:w-[18px] sm:h-[18px]" style={{ color: '#d9927a' }} />
                  </div>
                  <span className="font-header text-[24px] sm:text-[28px]" style={{ color: '#d9927a' }}>{r.price}</span>
                </div>
                <span className="font-body text-[9px] sm:text-[10px] font-semibold uppercase tracking-[1.5px] mb-2" style={{ color: 'var(--text-muted)', opacity: 0.7 }}>{r.type}</span>
                <h3 className="font-header text-[18px] sm:text-[20px] mb-3 text-theme-heading transition-colors duration-400">{r.title}</h3>
                <p className="font-body text-[13px] sm:text-[14px] mb-6 flex-1 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{r.desc}</p>
                <button className="font-body text-[10px] font-semibold uppercase tracking-[2.5px] py-3.5 w-full transition-all hover:opacity-90" style={{ backgroundColor: 'var(--bg-dark)', color: '#fff', borderRadius: 9999 }}>Pre Order</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 sm:py-24 lg:py-36 px-4 sm:px-5 lg:px-10 bg-theme-dark transition-colors duration-400" ref={addRef}>
        <div className="max-w-[600px] mx-auto text-center">
          <Lock size={26} className="sm:w-7 sm:h-7 mx-auto mb-5 sm:mb-6 reveal" style={{ color: '#d9927a' }} />
          <h2 className="reveal font-header text-white mb-4" style={{ fontSize: 'clamp(24px, 5vw, 38px)' }}>Join The Inner Circle</h2>
          <p className="reveal font-body text-[14px] sm:text-[15px] mb-6 sm:mb-8" style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>
            Get exclusive sales insights, revenue growth tips, and early access to new resources delivered straight to your inbox.
          </p>
          <div className="reveal flex flex-col sm:flex-row gap-3">
            <input type="email" placeholder="Your email address" className="flex-1 font-body text-[14px] px-5 py-3.5 outline-none" style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 9999 }} />
            <button className="btn-solid btn-mobile-full">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}
