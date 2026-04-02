'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { UserCheck, Microscope, Heart, ClipboardList } from 'lucide-react';

const highlights = [
  {
    icon: UserCheck,
    title: 'Atención profesional',
    desc: 'Un equipo dental certificado y comprometido con tu bienestar desde la primera visita.',
    accent: 'bg-primary-light',
    iconColor: 'text-primary',
  },
  {
    icon: Microscope,
    title: 'Equipos modernos',
    desc: 'Tecnología dental de última generación para diagnósticos precisos y tratamientos cómodos.',
    accent: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Heart,
    title: 'Enfoque humano',
    desc: 'Nos tomamos el tiempo de escucharte. Tu comodidad y confianza son nuestra prioridad.',
    accent: 'bg-rose-50',
    iconColor: 'text-rose-500',
  },
  {
    icon: ClipboardList,
    title: 'Seguimiento personalizado',
    desc: 'Acompañamos cada etapa de tu tratamiento con planes claros y comunicación transparente.',
    accent: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
];

function HighlightCard({ item, index }: { item: typeof highlights[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-white rounded-2xl p-7 shadow-card card-lift border border-gray-border/50 flex flex-col gap-4"
    >
      <div className={`w-12 h-12 ${item.accent} rounded-xl flex items-center justify-center`}>
        <item.icon size={22} className={item.iconColor} />
      </div>
      <div>
        <h3 className="text-dark font-bold text-base mb-2">{item.title}</h3>
        <p className="text-gray-text text-sm leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function HighlightsSection() {
  return (
    <section className="py-16 sm:py-20 bg-gray-light">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, i) => (
            <HighlightCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}