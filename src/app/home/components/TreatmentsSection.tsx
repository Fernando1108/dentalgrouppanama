'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Smile, Star, Zap, ScanLine, ClipboardCheck } from 'lucide-react';

const treatments = [
  {
    icon: Sparkles,
    title: 'Limpieza dental',
    desc: 'Eliminación de sarro, placa bacteriana y manchas superficiales. Mantén tu salud bucal en óptimas condiciones.',
    tag: 'Preventivo',
  },
  {
    icon: Smile,
    title: 'Ortodoncia',
    desc: 'Brackets tradicionales, cerámicos y alineadores invisibles para una sonrisa perfectamente alineada.',
    tag: 'Correctivo',
  },
  {
    icon: Star,
    title: 'Diseño de sonrisa',
    desc: 'Transformación estética integral. Carillas, coronas y tratamientos combinados para la sonrisa que siempre soñaste.',
    tag: 'Estético',
  },
  {
    icon: Zap,
    title: 'Implantes dentales',
    desc: 'Solución permanente y natural para dientes perdidos. Implantes de titanio de alta calidad con resultados duraderos.',
    tag: 'Restaurativo',
  },
  {
    icon: ScanLine,
    title: 'Blanqueamiento',
    desc: 'Tratamiento profesional para blanquear tu sonrisa de forma segura y efectiva, hasta 8 tonos más blanco.',
    tag: 'Estético',
  },
  {
    icon: ClipboardCheck,
    title: 'Evaluación general',
    desc: 'Diagnóstico completo con radiografías digitales y plan de tratamiento personalizado. El primer paso hacia tu sonrisa ideal.',
    tag: 'Diagnóstico',
  },
];

function TreatmentCard({ item, index }: { item: typeof treatments[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
      className="group bg-white rounded-2xl p-7 shadow-card border border-gray-border/50 flex flex-col gap-5 hover:border-primary/20 hover:shadow-card-hover transition-all duration-300 cursor-default"
    >
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 bg-primary-light group-hover:bg-primary rounded-xl flex items-center justify-center transition-colors duration-300">
          <item.icon size={21} className="text-primary group-hover:text-white transition-colors duration-300" />
        </div>
        <span className="text-[10px] font-bold text-gray-neutral uppercase tracking-widest bg-gray-light px-2.5 py-1 rounded-full">
          {item.tag}
        </span>
      </div>
      <div>
        <h3 className="text-dark font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-gray-text text-sm leading-relaxed">{item.desc}</p>
      </div>
      <div className="mt-auto pt-2 border-t border-gray-border/50">
        <span className="text-primary text-sm font-semibold group-hover:underline decoration-primary/40 underline-offset-2">
          Más información →
        </span>
      </div>
    </motion.div>
  );
}

export default function TreatmentsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="tratamientos" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-16"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.25em] uppercase mb-4 bg-primary-light px-4 py-1.5 rounded-full">
            Nuestros tratamientos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark mb-5 tracking-tight">
            Cuidado dental completo
          </h2>
          <p className="text-gray-text text-lg max-w-2xl mx-auto leading-relaxed">
            Ofrecemos una amplia gama de tratamientos dentales con los más altos estándares de calidad y tecnología moderna.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {treatments.map((item, i) => (
            <TreatmentCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => {
              const el = document.querySelector('#contacto');
              if (el) window.scrollTo({ top: (el as HTMLElement).offsetTop - 80, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold px-8 py-4 rounded-2xl shadow-cta hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
          >
            Consultar sobre un tratamiento
          </button>
        </motion.div>
      </div>
    </section>
  );
}