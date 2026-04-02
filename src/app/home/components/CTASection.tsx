'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarCheck, MessageCircle } from 'lucide-react';

const WA_NUMBER = '50700000000';
const WA_MESSAGE = encodeURIComponent('Hola, me gustaría agendar una cita y recibir más información sobre los tratamientos.');

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contacto" className="py-20 sm:py-28 bg-gray-light relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="bg-white rounded-3xl sm:rounded-[2rem] p-8 sm:p-12 lg:p-16 shadow-2xl border border-gray-border/40 text-center"
        >
          {/* Eyebrow */}
          <span className="inline-block text-primary text-xs font-bold tracking-[0.25em] uppercase mb-6 bg-primary-light px-4 py-1.5 rounded-full">
            Da el primer paso
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark mb-5 tracking-tight leading-[1.1]">
            Tu sonrisa merece la mejor atención
          </h2>
          <p className="text-gray-text text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Agenda tu cita hoy y descubre por qué cientos de pacientes en Panamá confían en Dental Group Panama para el cuidado de su salud bucal.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <motion.a
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-hover text-white font-bold text-base px-8 py-4 rounded-2xl shadow-cta hover:shadow-xl transition-all duration-200"
            >
              <CalendarCheck size={19} />
              Agendar cita
            </motion.a>
            <motion.a
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-gray-light text-dark font-bold text-base px-8 py-4 rounded-2xl border border-gray-border hover:border-gray-neutral transition-all duration-200 shadow-card"
            >
              <MessageCircle size={19} className="text-[#25D366]" />
              Escribir por WhatsApp
            </motion.a>
          </div>

          {/* Contact details */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 pt-8 border-t border-gray-border/60">
            <div className="flex items-center gap-2 text-gray-text text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.9 16.2a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.81 5.5h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 13a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 20z"/></svg>
              <span className="font-medium">+507 000-0000</span>
            </div>
            <div className="flex items-center gap-2 text-gray-text text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span className="font-medium">contacto@dentalgrouppty.com</span>
            </div>
            <div className="flex items-center gap-2 text-gray-text text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span className="font-medium">Ciudad de Panamá, Panamá</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}