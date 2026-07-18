import { useEffect, useRef, useState } from 'react';
import { Mail, Clock, ArrowRight, MapPin, Heart, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Instagram } from '../components/icons/Instagram';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  { q: 'Who is The Lioness Co best suited for?', a: 'We work with founders, small business owners, professional service firms, and sales teams who want to build sustainable revenue through authentic relationship-building. Our ideal clients are ambitious, open to growth, and ready to take action.' },
  { q: 'How does the coaching process work?', a: 'We start with a complimentary discovery call to understand your goals and challenges. From there, we design a personalised coaching plan tailored to your needs. Sessions can be conducted virtually or in-person.' },
  { q: 'What is your pricing structure?', a: 'We offer flexible engagement models including one-time sessions, monthly coaching packages, and project-based consulting. Visit our Coaching page for detailed pricing, or book a call to discuss a custom solution.' },
  { q: 'Do you work with teams or just individuals?', a: 'Both! We offer 1:1 coaching for individuals as well as team coaching and workshops. Our team programs are designed to align your entire sales function and create consistency in approach and results.' },
  { q: 'Can workshops be delivered online?', a: 'Absolutely. While we love the energy of in-person workshops, our virtual sessions are equally engaging and effective. We use interactive tools to ensure participation and practical application.' },
  { q: 'What industries do you specialise in?', a: 'We work across a range of service-based industries including professional services, beauty and wellness, recruitment, finance, and e-commerce. Our frameworks are adaptable to any industry where relationship-based selling is key.' },
];

export default function Contact() {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    website: '',
    role: '',
    about: '',
    success: '',
    goals: '',
    help: '',
    gain: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const payload = {
        access_key: import.meta.env.VITE_WEB3FORMS_KEY,
        subject: `New Pre-Consultation Form from ${formData.name}`,
        ...formData
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', business: '', website: '', role: '', about: '', success: '', goals: '', help: '', gain: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again later.');
    }
  };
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
          <img src="/assets/emma-hero.jpg" alt="" className="w-full h-full object-cover opacity-15 sm:opacity-25" />
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <p className="font-script text-[28px] sm:text-[32px] lg:text-[42px] text-white/80">Get In Touch</p>
          <h1 className="font-header text-white mt-2 text-hero-page">Let&apos;s Start a Conversation</h1>
        </div>
      </section>

      {/* CONTACT FORM + INFO */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-10 sm:gap-12 lg:gap-16">
            {/* LEFT - CONTACT INFO */}
            <div className="w-full lg:w-2/5">
              <h2 className="reveal font-header text-[22px] sm:text-[26px] mb-6 sm:mb-8 text-theme-heading transition-colors duration-400">Contact Information</h2>
              <div className="space-y-6 mb-10">
                {[
                  { icon: Mail, label: 'Email', value: 'emma@thelionessco.com.au', href: 'mailto:emma@thelionessco.com.au' },
                  { icon: Instagram, label: 'Instagram', value: '@thelionessco', href: 'https://instagram.com/thelionessco' },
                  { icon: Clock, label: 'Response Time', value: 'Within 24 hours', href: null },
                  { icon: MapPin, label: 'Location', value: 'Australia-wide (Virtual & In-Person)', href: null },
                ].map((item) => (
                  <div key={item.label} className="reveal flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(217,146,122,0.08)', borderRadius: 14 }}>
                      <item.icon size={18} style={{ color: '#d9927a' }} />
                    </div>
                    <div>
                      <p className="font-body text-[11px] font-medium uppercase tracking-[1.5px] mb-1" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="font-body text-[15px] text-theme-heading transition-colors duration-400 hover:opacity-80">{item.value}</a>
                      ) : (
                        <p className="font-body text-[15px] text-theme-heading transition-colors duration-400">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="reveal p-6 sm:p-8 bg-theme-cream transition-colors duration-400" style={{ borderRadius: 24, border: '1px solid var(--border-card)' }}>
                <h3 className="font-header text-[18px] sm:text-[20px] mb-3 text-theme-heading transition-colors duration-400">Book a Discovery Call</h3>
                <p className="font-body text-[13px] sm:text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>The fastest way to get started. Book a complimentary 30-minute call to discuss your goals.</p>
                <a href="mailto:emma@thelionessco.com.au?subject=Discovery%20Call%20Booking" className="font-body text-[10px] font-semibold uppercase tracking-[2px] inline-flex items-center gap-2 transition-all hover:gap-3" style={{ color: '#d9927a' }}>Book Now <ArrowRight size={12} /></a>
              </div>

              <div className="reveal mt-5 sm:mt-6 p-6 sm:p-8 transition-colors duration-400" style={{ borderRadius: 24, border: '1px solid var(--border-card)', backgroundColor: 'rgba(217,146,122,0.04)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Heart size={16} style={{ color: '#d9927a' }} fill="#d9927a" />
                  <span className="font-header text-[15px] sm:text-[16px] text-theme-heading">Quick Response Guarantee</span>
                </div>
                <p className="font-body text-[12px] sm:text-[13px]" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  We respond to all enquiries within 24 hours. Your success journey starts with a simple conversation.
                </p>
              </div>
            </div>

            {/* RIGHT - FORM */}
            <div className="w-full lg:w-3/5">
              <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
                {status === 'success' && (
                  <div className="p-4 bg-green-50 text-green-800 rounded-2xl border border-green-200 flex items-center gap-3">
                    <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                    <p className="font-body text-[14px]">Thank you! Your pre-consultation form has been submitted successfully.</p>
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-4 bg-red-50 text-red-800 rounded-2xl border border-red-200 flex items-center gap-3">
                    <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                    <p className="font-body text-[14px]">{errorMessage}</p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>What is your name? *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required disabled={status === 'loading'} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all disabled:opacity-50" style={{ borderRadius: 9999, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="Your name" />
                  </div>
                  <div>
                    <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>What is your email? *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required disabled={status === 'loading'} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all disabled:opacity-50" style={{ borderRadius: 9999, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="your@email.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>What is your business/company? *</label>
                    <input type="text" name="business" value={formData.business} onChange={handleChange} required disabled={status === 'loading'} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all disabled:opacity-50" style={{ borderRadius: 9999, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="Business name" />
                  </div>
                  <div>
                    <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>Website (if possible)</label>
                    <input type="text" name="website" value={formData.website} onChange={handleChange} disabled={status === 'loading'} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all disabled:opacity-50" style={{ borderRadius: 9999, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="https://" />
                  </div>
                </div>
                <div>
                  <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>Please describe your role? *</label>
                  <select name="role" value={formData.role} onChange={handleChange} required disabled={status === 'loading'} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all disabled:opacity-50" style={{ borderRadius: 9999, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }}>
                    <option value="">Select your role</option>
                    <option value="Founder/Owner">Founder/Owner</option>
                    <option value="Sole Trader">Sole Trader</option>
                    <option value="Team Leader">Team Leader</option>
                    <option value="Sales Person">Sales Person</option>
                    <option value="Small Business Owner">Small Business Owner</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>Tell me about your business/company? *</label>
                  <textarea name="about" value={formData.about} onChange={handleChange} required disabled={status === 'loading'} rows={3} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all resize-none disabled:opacity-50" style={{ borderRadius: 20, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="What do you do, who do you serve, etc." />
                </div>
                <div>
                  <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>How do you define success?</label>
                  <textarea name="success" value={formData.success} onChange={handleChange} disabled={status === 'loading'} rows={2} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all resize-none disabled:opacity-50" style={{ borderRadius: 20, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="e.g., Hitting a specific revenue target, building a self-sustaining team, or working fewer hours." />
                </div>
                <div>
                  <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>What are your goals?</label>
                  <textarea name="goals" value={formData.goals} onChange={handleChange} disabled={status === 'loading'} rows={2} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all resize-none disabled:opacity-50" style={{ borderRadius: 20, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="e.g., Increase our close rates by 20%, launch a new service, or refine our pitch." />
                </div>
                <div>
                  <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>Where can I be of most help?</label>
                  <textarea name="help" value={formData.help} onChange={handleChange} disabled={status === 'loading'} rows={2} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all resize-none disabled:opacity-50" style={{ borderRadius: 20, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="e.g., I struggle with handling objections, I need a clearer sales process, or I want my team aligned." />
                </div>
                <div>
                  <label className="font-body text-[11px] font-medium uppercase tracking-[1px] mb-2 block" style={{ color: 'var(--text-muted)' }}>What do you hope to gain from my expertise?</label>
                  <textarea name="gain" value={formData.gain} onChange={handleChange} disabled={status === 'loading'} rows={2} className="w-full font-body text-[14px] px-5 py-3.5 outline-none transition-all resize-none disabled:opacity-50" style={{ borderRadius: 20, border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-cream)', color: 'var(--text-primary)' }} placeholder="e.g., A repeatable sales framework, more confidence on discovery calls, or strategic accountability." />
                </div>
                <button type="submit" disabled={status === 'loading'} className="btn-solid btn-mobile-full mt-4 flex items-center justify-center gap-2">
                  {status === 'loading' ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : 'Send Pre-Consultation Form'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE + WARMTH SECTION */}
      <section className="py-0 overflow-hidden bg-theme-cream transition-colors duration-400" ref={addRef}>
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch">
            <div className="w-full lg:w-2/5 relative px-4 sm:px-5 lg:px-0">
              <img src="/assets/emma-planning.jpg" alt="Emma planning" className="reveal w-full h-[280px] sm:h-[350px] lg:h-[500px] object-cover img-feminine" />
            </div>
            <div className="w-full lg:w-3/5 flex items-center px-4 sm:px-5 lg:px-16 py-10 sm:py-12 lg:py-20">
              <div>
                <p className="reveal font-script text-[26px] sm:text-section-subtitle" style={{ color: '#d9927a' }}>Looking Forward to Meeting You</p>
                <h2 className="reveal font-header mt-2 mb-5 sm:mb-6 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(22px, 4vw, 38px)', lineHeight: 1.2 }}>
                  Every Great Partnership Starts With a Conversation
                </h2>
                <div className="reveal divider-gold mb-6" />
                <p className="reveal font-body text-[14px] mb-5 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  Whether you are ready to dive in or just exploring your options, I would love to hear from you. There is no pressure — just a friendly conversation about where you are and where you want to be.
                </p>
                <p className="reveal font-body text-[14px] mb-8 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                  I personally read and respond to every message. Your goals matter, and I am here to help you achieve them.
                </p>
                <div className="reveal flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: 'rgba(217,146,122,0.1)', borderRadius: 9999 }}>
                    <Heart size={16} style={{ color: '#d9927a' }} fill="#d9927a" />
                  </div>
                  <span className="font-body text-[13px] font-medium" style={{ color: 'var(--text-heading)' }}>Emma Fay, Founder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-5 lg:px-10 bg-theme-card transition-colors duration-400" ref={addRef}>
        <div className="max-w-[800px] mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="reveal font-script text-section-subtitle" style={{ color: '#d9927a' }}>FAQ</p>
            <h2 className="reveal font-header mt-2 text-theme-heading transition-colors duration-400" style={{ fontSize: 'clamp(24px, 5vw, 42px)' }}>Common Questions</h2>
          </div>
          <div className="space-y-0">
            {FAQS.map((faq, i) => (
              <details key={i} className="group reveal" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <summary className="flex items-center justify-between py-5 sm:py-6 cursor-pointer list-none gap-4">
                  <span className="font-header text-[15px] sm:text-[17px] pr-0 text-theme-heading transition-colors duration-400">{faq.q}</span>
                  <span className="text-[20px] sm:text-[22px] font-light transition-transform group-open:rotate-45 flex-shrink-0" style={{ color: '#d9927a' }}>+</span>
                </summary>
                <p className="font-body text-[13px] sm:text-[14px] pb-5 sm:pb-6 transition-colors duration-400" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
