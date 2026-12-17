import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        overHero
          ? 'bg-gradient-to-b from-[#161513]/70 via-[#161513]/30 to-transparent border-b border-white/10'
          : 'bg-[#F6F3ED]/92 backdrop-blur-md border-b border-[#191815]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        <Link to="/" aria-label="Dream Drafter Home" className="focus:outline-none">
          <BrandMark variant={overHero ? 'dark' : 'light'} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-[13px] tracking-[0.14em] uppercase font-medium transition-colors editorial-link ${
                  overHero
                    ? isActive
                      ? 'text-[#D6A542]'
                      : 'text-[#F6F3ED]/90 hover:text-white'
                    : isActive
                    ? 'text-[#C4912C]'
                    : 'text-[#191815]/80 hover:text-[#191815]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/consultation"
            className={`group inline-flex items-center gap-2 px-5 py-2.5 text-[12px] font-medium tracking-[0.14em] uppercase transition-all duration-300 border ${
              overHero
                ? 'border-[#F6F3ED]/40 text-[#F6F3ED] hover:bg-[#F6F3ED] hover:text-[#191815]'
                : 'border-[#191815] bg-[#191815] text-[#F6F3ED] hover:bg-[#C4912C] hover:border-[#C4912C] hover:text-[#191815]'
            }`}
          >
            Book Consultation
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`md:hidden p-2 rounded-sm transition-colors ${
            overHero ? 'text-[#F6F3ED]' : 'text-[#191815]'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#F6F3ED] border-b border-[#191815]/12 overflow-hidden"
          >
            <nav className="px-6 py-8 flex flex-col gap-5" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between py-2 border-b border-[#191815]/10 font-serif text-2xl ${
                      isActive ? 'text-[#C4912C]' : 'text-[#191815]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#5D5952]">0{idx + 1}</span>
                </NavLink>
              ))}
              <Link
                to="/consultation"
                className="mt-3 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#191815] text-[#F6F3ED] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#C4912C] hover:text-[#191815] transition-colors"
              >
                Book a Consultation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
