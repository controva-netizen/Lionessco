import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Workshops', href: '/workshops' },
  { label: 'Coaching', href: '/coaching' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // At top of home page: invisible/absorbed. On scroll: pill pops out.
  // On other pages: always show pill.
  const showPill = scrolled || !isHome;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-5 pt-4 lg:pt-5">
        <div
          className="flex items-center justify-between w-full max-w-[1160px] h-[60px] lg:h-[64px] px-5 lg:px-7 transition-all duration-500"
          style={{
            backgroundColor: showPill
              ? theme === 'dark'
                ? 'rgba(26,26,36,0.92)'
                : 'rgba(255,255,255,0.92)'
              : 'transparent',
            backdropFilter: showPill ? 'blur(16px)' : 'none',
            WebkitBackdropFilter: showPill ? 'blur(16px)' : 'none',
            borderRadius: showPill ? 9999 : 0,
            boxShadow: showPill
              ? theme === 'dark'
                ? '0 4px 30px rgba(0,0,0,0.3), 0 1px 3px rgba(0,0,0,0.2)'
                : '0 4px 30px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)'
              : 'none',
            border: showPill
              ? theme === 'dark'
                ? '1px solid rgba(255,255,255,0.06)'
                : '1px solid rgba(0,0,0,0.04)'
              : '1px solid transparent',
          }}
        >
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="overflow-hidden shrink-0" style={{ height: '36px', width: '28px' }}>
              <img
                src="/assets/logo-primary.png"
                alt="The Lioness Co"
                style={{ height: '90px', width: 'auto', marginTop: '-4px', objectFit: 'contain' }}
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-body text-[11px] font-medium uppercase tracking-[1.5px] relative group transition-colors duration-300"
                style={{ color: showPill ? (theme === 'dark' ? 'rgba(255,255,255,0.7)' : '#4a4a4a') : 'rgba(255,255,255,0.85)' }}
              >
                {link.label}
                <span
                  className="absolute left-0 bottom-[-3px] h-[1.5px] w-0 group-hover:w-full transition-all duration-300"
                  style={{ backgroundColor: '#d9927a' }}
                />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                borderRadius: 9999,
                backgroundColor: showPill
                  ? theme === 'dark'
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(0,0,0,0.04)'
                  : 'rgba(255,255,255,0.12)',
              }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon size={15} color={showPill ? '#4a4a4a' : '#fff'} />
              ) : (
                <Sun size={15} color={showPill ? '#fff' : '#fff'} />
              )}
            </button>

            <Link
              to="/contact"
              className="btn-solid text-center"
            >
              Book a Call
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center"
              style={{
                borderRadius: 9999,
                backgroundColor: showPill
                  ? theme === 'dark'
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(0,0,0,0.04)'
                  : 'rgba(255,255,255,0.12)',
              }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon size={14} color={showPill ? '#4a4a4a' : '#fff'} />
              ) : (
                <Sun size={14} color="#fff" />
              )}
            </button>
            <button className="p-1.5" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Menu size={20} color={showPill ? (theme === 'dark' ? '#fff' : '#4a4a4a') : '#fff'} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] flex flex-col"
          style={{ backgroundColor: theme === 'dark' ? '#1a1a24' : '#faf6f3' }}
        >
          <div className="flex items-center justify-between px-5 h-[80px]">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <div className="overflow-hidden" style={{ height: '40px', width: '32px' }}>
                <img
                  src="/assets/logo-primary.png"
                  alt="The Lioness Co"
                  style={{ height: '100px', width: 'auto', marginTop: '-4px', objectFit: 'contain' }}
                />
              </div>
            </Link>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X size={20} color={theme === 'dark' ? '#fff' : '#4a4a4a'} />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-display text-[26px]"
                style={{ color: theme === 'dark' ? '#fff' : '#4a4a4a' }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="btn-solid mt-4"
              onClick={() => setMobileOpen(false)}
            >
              Book a Call
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
