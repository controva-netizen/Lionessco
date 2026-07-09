import { Link } from 'react-router-dom';
import { Camera, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const FOOTER_COLS = [
  {
    heading: 'Services',
    links: [
      { label: 'Sales Coaching', href: '/coaching' },
      { label: 'Workshops', href: '/workshops' },
      { label: 'Strategy', href: '/services' },
      { label: 'Business Development', href: '/services' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Emma', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book a Call', href: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Free Guides', href: '/resources' },
      { label: 'Templates', href: '/resources' },
      { label: 'Newsletter', href: '/contact' },
    ],
  },
];

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="px-5 pb-5 pt-10">
      {/* Rounded floating footer container */}
      <div
        className="max-w-[1280px] mx-auto pt-14 pb-8 px-8 lg:px-12"
        style={{
          backgroundColor: theme === 'dark' ? '#15151c' : '#2d2d2d',
          borderRadius: 32,
          boxShadow: theme === 'dark'
            ? '0 4px 30px rgba(0,0,0,0.4)'
            : '0 4px 30px rgba(0,0,0,0.1)',
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="overflow-hidden shrink-0" style={{ height: '52px', width: '42px' }}>
              <img
                src="/assets/logo-primary.png"
                alt="The Lioness Co"
                style={{ height: '130px', width: 'auto', marginTop: '-6px', objectFit: 'contain' }}
              />
            </div>
            <p className="font-body text-[14px] mb-6 max-w-[280px]" style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
              Boutique revenue growth consultancy helping ambitious businesses build
              commercial confidence and sustainable revenue.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/thelionessco"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 9999, color: 'rgba(255,255,255,0.4)' }}
                aria-label="Instagram"
              >
                <Camera size={16} />
              </a>
              <a
                href="mailto:emma@thelionessco.com.au"
                className="w-10 h-10 flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 9999, color: 'rgba(255,255,255,0.4)' }}
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <p className="font-body text-[11px] font-semibold uppercase tracking-[2px] text-white mb-5">
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="font-body text-[14px] transition-colors duration-300 hover:text-white"
                      style={{ color: 'rgba(255,255,255,0.45)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between pt-6 gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="font-body text-[12px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
            &copy; 2025 The Lioness Co. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="font-body text-[12px]" style={{ color: 'rgba(255,255,255,0.3)' }}>Privacy Policy</span>
            <span className="font-body text-[12px]" style={{ color: 'rgba(255,255,255,0.3)' }}>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
