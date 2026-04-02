'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';


const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = (el as HTMLElement).offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-nav border-b border-gray-border/60'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav('#inicio')}
              className="flex items-center gap-2.5 group"
              aria-label="Dental Group Panama - Inicio"
            >
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.5 2 6 4.5 6 7c0 1.5.5 2.8 1.3 3.8L8 20c.3 1.1 1.3 2 2.4 2h3.2c1.1 0 2.1-.9 2.4-2l.7-9.2C17.5 9.8 18 8.5 18 7c0-2.5-2.5-5-6-5z" fill="white" opacity="0.9"/>
                  <path d="M9 7c0-1.7 1.3-3 3-3s3 1.3 3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-bold text-sm tracking-tight transition-colors duration-300 ${scrolled ? 'text-dark' : 'text-dark'}`}>
                  Dental Group
                </span>
                <span className="text-primary font-semibold text-xs tracking-wider uppercase">
                  Panama
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNav(item.href)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    scrolled
                      ? 'text-gray-text hover:text-dark hover:bg-gray-light' :'text-dark/80 hover:text-dark hover:bg-dark/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+50700000000"
                className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
                  scrolled ? 'text-gray-text hover:text-dark' : 'text-dark/70 hover:text-dark'
                }`}
              >
                <Phone size={15} />
                <span>+507 000-0000</span>
              </a>
              <button
                onClick={() => handleNav('#contacto')}
                className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-cta hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                Agendar cita
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-dark hover:bg-gray-light transition-colors"
              aria-label="Menú"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-40 bg-white/98 backdrop-blur-xl pt-20"
          >
            <nav className="flex flex-col px-6 pt-6 gap-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  onClick={() => handleNav(item.href)}
                  className="text-left px-4 py-3.5 text-lg font-medium text-dark hover:text-primary hover:bg-primary-light rounded-xl transition-all duration-200"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => handleNav('#contacto')}
                className="mt-4 bg-primary text-white font-semibold text-base py-4 rounded-2xl shadow-cta"
              >
                Agendar cita
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}