import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, CheckCircle, ArrowRight, Star, Tag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WORKSHOPS = [
  { title: '101', duration: '2 Hours', price: '$350 pp', audience: 'Individuals & Small Teams', desc: 'A focused session designed to transform your relationship with selling. We cover mindset, practical techniques, and a personalised action plan.', outcomes: ['Overcome fear of selling and rejection', 'Develop an authentic sales approach', 'Learn proven conversation frameworks', 'Create your personal sales action plan'] },
  { title: '102', duration: '4 Hours', price: '$595 pp', audience: 'Teams & Business Owners', desc: 'A comprehensive workshop that takes you through the entire sales process — from prospecting to closing.', outcomes: ['Build a repeatable sales process', 'Master lead qualification frameworks', 'Develop compelling value propositions', 'Create team accountability systems'] },
  { title: 'Intensive', duration: '2 Days', price: '$1,505 pp', audience: 'Sales Leaders & Management', desc: 'Designed for leaders who want to build high-performing sales teams.', outcomes: ['Learn to coach your team to sell better', 'Build effective pipeline management', 'Develop team motivation strategies', 'Create sustainable sales culture'] },
  { title: 'Custom Workshop', duration: 'Flexible', audience: 'Tailored to Your Needs', desc: 'Have specific challenges or goals? We design completely bespoke workshops tailored to your industry, team, and objectives.', outcomes: ['Fully customised content', 'Industry-specific case studies', 'Interactive exercises & role-play', 'Follow-up support included'] },
];

export default function Workshops() {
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
          <img src="/assets/emma-speaking.jpg" alt="" className="w-full h-full object-cover opacity-15 sm:opacity-30" />
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <p className="font-script text-[28px] sm:text-[32px] lg:text-[42px] text-white/80">Workshops</p>
          <h1 className="font-header text-white mt-2 text-hero-page">Training That Delivers Results</h1>
        </div>
      </section>

      {/* WORKSHOP CARDS */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            {WORKSHOPS.map((w, i) => (
              <div key={w.title} className="reveal p-6 sm:p-8 lg:p-10 h-full bg-theme-cream transition-colors duration-400" style={{ borderRadius: 24, border: '1px solid var(--border-card)', borderTop: '3px solid #d9927a', boxShadow: 'var(--shadow-card)' }}>
                <h3 className="font-header text-[21px] sm:text-[24px] mb-4 text-theme-heading transition-colors duration-400">{w.title}</h3>
                <div className="flex flex-wrap gap-3 sm:gap-4 mb-5">
                  <span className="font-body text-[11px] sm:text-[12px] flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}><Clock size={14} /> {w.duration}</span>
                  {w.price && <span className="font-body text-[11px] sm:text-[12px] flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}><Tag size={14} /> {w.price}</span>}
                  <span className="font-body text-[11px] sm:text-[12px] flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}><Users size={14} /> {w.audience}</span>
                </div>
                <p className="font-body text-[13px] sm:text-[14px] mb-6 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{w.desc}</p>
                <div className="space-y-2 mb-8">
                  {w.outcomes.map((o) => (
                    <div key={o} className="flex items-start gap-2.5">
                      <CheckCircle size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#d9927a' }} />
                      <p className="font-body text-[12px] sm:text-[13px]" style={{ color: 'var(--text-primary)', opacity: 0.7 }}>{o}</p>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="btn-girly inline-flex items-center justify-center gap-2 btn-mobile-full">Enquire Now <ArrowRight size={12} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE + EXPERIENCE SECTION */}
      <section className="py-0 overflow-hidden bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row-reverse items-stretch">
            <div className="w-full lg:w-2/5 relative px-4 sm:px-5 lg:px-0">
              <img loading="lazy" src="/assets/emma-workshop.jpg" alt="Workshop presentation" className="reveal w-full h-[280px] sm:h-[350px] lg:h-[500px] object-cover img-feminine" />
            </div>
            <div className="w-full lg:w-3/5 flex items-center px-4 sm:px-5 lg:px-16 py-10 sm:py-12 lg:py-20">
              <div>
                <p className="reveal font-script text-[26px] sm:text-section-subtitle" style={{ color: '#d9927a' }}>The Experience</p>
                <h2 className="reveal font-header mt-2 mb-5 sm:mb-6 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)', lineHeight: 1.2 }}>
                  Interactive, Engaging, Immediately Actionable
                </h2>
                <div className="reveal divider-gold mb-6" />
                <p className="reveal font-body text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  No death by PowerPoint. Every workshop is designed with interactive exercises, real-world role-play, and practical application. You will leave with tools you can use the very next day.
                </p>
                <p className="reveal font-body text-[14px] mb-8 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  With small group sizes, everyone gets personalised attention. Whether in-person or virtual, the energy is always high and the learning is always real.
                </p>
                <div className="reveal flex items-center gap-2">
                  <Star size={16} style={{ color: '#c8a46a' }} fill="#c8a46a" />
                  <span className="font-body text-[13px]" style={{ color: 'var(--text-muted)' }}>Rated 4.9/5 by over 200 workshop participants</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY OUR WORKSHOPS */}
      <section className="section-p bg-theme-dark transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>Our Approach</p>
            <h2 className="reveal font-header text-white mt-2 text-section-title">Why Our Workshops Get Results</h2>
            <div className="reveal divider-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[{ title: 'Interactive Learning', desc: 'No death by PowerPoint. Every session includes hands-on exercises, role-play, and real-world application.' }, { title: 'Industry Relevant', desc: 'Content tailored to your specific industry, market, and customer type.' }, { title: 'Actionable Frameworks', desc: 'Leave with practical tools, templates, and frameworks you can use the very next day.' }, { title: 'Follow-Up Support', desc: 'Post-session resources and optional coaching support to ensure implementation.' }, { title: 'Proven Methods', desc: 'Techniques refined over two decades of commercial leadership.' }, { title: 'Small Group Format', desc: 'Intimate group sizes ensure everyone gets personalised attention.' }].map((item) => (
              <div key={item.title} className="reveal p-6 sm:p-8" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24 }}>
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle size={22} style={{ color: '#d9927a' }} className="shrink-0" />
                  <h4 className="font-header text-[17px] sm:text-[18px] text-white m-0">{item.title}</h4>
                </div>
                <p className="font-body text-[12px] sm:text-[13px]" style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 lg:py-36 px-4 sm:px-5 lg:px-10" style={{ backgroundColor: '#d9927a' }} ref={addRef}>
        <div className="max-w-[700px] mx-auto text-center">
          <div className="reveal divider-gold mx-auto mb-6 sm:mb-8" />
          <h2 className="reveal font-header text-white mb-5 sm:mb-6" style={{ fontSize: 'clamp(26px, 6vw, 46px)' }}>Ready to Upskill Your Team?</h2>
          <Link to="/contact" className="reveal btn-girly-dark inline-block btn-mobile-full">Enquire About Workshops</Link>
        </div>
      </section>
    </div>
  );
}
