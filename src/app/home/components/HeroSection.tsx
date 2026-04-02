'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, CalendarCheck, Shield, Cpu, Clock } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

const WA_NUMBER = '50700000000';
const WA_MESSAGE = encodeURIComponent('Hola, me gustaría agendar una cita y recibir más información sobre los tratamientos.');

const trustBadges = [
{ icon: Shield, label: 'Atención personalizada' },
{ icon: Cpu, label: 'Tecnología moderna' },
{ icon: Clock, label: 'Citas rápidas' }];


const floatVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.6 + i * 0.15, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }
  })
};

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-[100svh] flex items-center overflow-hidden bg-white pt-20">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_153a44aba-1772185179316.png"
          alt="Clínica dental moderna con equipo de alta tecnología"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />
        
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div className="max-w-xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary-light border border-primary/20 mb-6">
              
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-xs font-bold tracking-widest uppercase">
                Clínica Dental Premium · Panamá
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-[1.1] tracking-tight mb-6">
              
              Tu sonrisa,{' '}
              <span className="text-primary">nuestro</span>
              <br />
              compromiso
              <span className="text-primary">.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-gray-text text-lg leading-relaxed mb-8 max-w-md">
              
              Atención dental profesional, personalizada y con tecnología moderna en el corazón de Panamá. Cuida tu salud bucal con un equipo que realmente se preocupa por ti.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 mb-10">
              
              <button
                onClick={() => {
                  const el = document.querySelector('#contacto');
                  if (el) window.scrollTo({ top: (el as HTMLElement).offsetTop - 80, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-hover text-white font-bold text-base px-7 py-4 rounded-2xl shadow-cta hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
                
                <CalendarCheck size={18} />
                Agendar cita
              </button>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-gray-light text-dark font-bold text-base px-7 py-4 rounded-2xl border border-gray-border hover:border-gray-neutral transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-card">
                
                <MessageCircle size={18} className="text-[#25D366]" />
                Consultar por WhatsApp
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-3">
              
              {trustBadges.map((badge, i) =>
              <motion.div
                key={badge.label}
                custom={i}
                variants={floatVariants}
                initial="hidden"
                animate="visible"
                className="flex items-center gap-2 px-3.5 py-2 bg-white/80 backdrop-blur-sm border border-gray-border/80 rounded-xl shadow-card">
                
                  <badge.icon size={14} className="text-primary" />
                  <span className="text-xs font-semibold text-dark">{badge.label}</span>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Right: Floating Cards */}
          <div className="hidden lg:flex justify-end relative">
            <div className="relative w-[420px] h-[480px]">
              {/* Main image card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border border-white/60">
                
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1b47f3519-1772103278797.png"
                  alt="Dentista profesional atendiendo a paciente en clínica moderna"
                  fill
                  priority
                  className="object-cover"
                  sizes="420px" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-dark/30 via-transparent to-transparent" />
              </motion.div>

              {/* Stat card 1 — dark */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: -20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="absolute -left-12 top-16 bg-dark/90 backdrop-blur-xl border border-white/10 px-5 py-4 rounded-2xl shadow-float text-white">
                
                <div className="text-2xl font-extrabold leading-none mb-1">+5,000</div>
                <div className="text-xs text-white/70 font-medium uppercase tracking-wider">Pacientes atendidos</div>
              </motion.div>

              {/* Stat card 2 — white */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.7, delay: 1.0 }}
                className="absolute -right-6 bottom-20 bg-white/95 backdrop-blur-xl border border-gray-border/60 px-5 py-4 rounded-2xl shadow-float">
                
                <div className="flex items-center gap-2 mb-1">
                  {[1, 2, 3, 4, 5].map((s) =>
                  <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="#BE2B24"><polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.8 5.8,21 7,14.1 2,9.3 8.9,8.3" /></svg>
                  )}
                </div>
                <div className="text-sm font-bold text-dark">4.9 / 5</div>
                <div className="text-xs text-gray-text font-medium">Satisfacción del paciente</div>
              </motion.div>

              {/* Stat card 3 — primary */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.15 }}
                className="absolute left-4 -bottom-4 bg-primary px-5 py-3.5 rounded-2xl shadow-cta text-white">
                
                <div className="text-lg font-extrabold leading-none mb-0.5">15+ años</div>
                <div className="text-xs text-white/80 font-medium">de experiencia clínica</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
    </section>);

}