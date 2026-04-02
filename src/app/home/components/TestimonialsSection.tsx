'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    name: 'María Rodríguez',
    role: 'Paciente · Diseño de sonrisa',
    quote: 'Llegué con mucha inseguridad respecto a mi sonrisa y el equipo me hizo sentir completamente cómoda desde el primer día. El resultado superó todas mis expectativas.',
    initials: 'MR',
    color: 'bg-rose-100 text-rose-600',
    stars: 5,
  },
  {
    name: 'Carlos Mendoza',
    role: 'Paciente · Implante dental',
    quote: 'Proceso claro, sin sorpresas y con un equipo que realmente explica cada paso. Mi implante quedó perfecto y la recuperación fue mucho más fácil de lo que esperaba.',
    initials: 'CM',
    color: 'bg-blue-100 text-blue-600',
    stars: 5,
  },
  {
    name: 'Sofía Vargas',
    role: 'Paciente · Ortodoncia',
    quote: 'Llevo un año con mis alineadores y el seguimiento ha sido impecable. Se nota que les importa el resultado final, no solo el proceso. Muy recomendados.',
    initials: 'SV',
    color: 'bg-emerald-100 text-emerald-600',
    stars: 5,
  },
];

function TestimonialCard({ item, index }: { item: typeof testimonials[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-white rounded-2xl p-7 sm:p-8 shadow-card border border-gray-border/50 flex flex-col gap-6 card-lift"
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: item.stars }).map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#BE2B24">
            <polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.8 5.8,21 7,14.1 2,9.3 8.9,8.3"/>
          </svg>
        ))}
      </div>

      {/* Quote mark */}
      <div className="quote-mark leading-none select-none">"</div>

      {/* Quote */}
      <p className="text-dark text-base leading-relaxed font-medium -mt-6">
        {item.quote}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-border/50">
        <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center font-bold text-sm`}>
          {item.initials}
        </div>
        <div>
          <div className="text-dark font-bold text-sm">{item.name}</div>
          <div className="text-gray-text text-xs">{item.role}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="testimonios" className="py-20 sm:py-28 bg-gray-light">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.25em] uppercase mb-4 bg-primary-light px-4 py-1.5 rounded-full">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark mb-5 tracking-tight">
            Lo que dicen nuestros pacientes
          </h2>
          <p className="text-gray-text text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Experiencias reales de pacientes que confiaron en nuestro equipo.
          </p>
          <p className="text-xs text-gray-neutral mt-3 italic">
            * Contenido de demostración para proyecto conceptual de portafolio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.map((item, i) => (
            <TestimonialCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}