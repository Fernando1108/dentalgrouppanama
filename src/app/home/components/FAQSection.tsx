'use client';

import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: '¿Cómo puedo agendar una cita?',
    a: 'Puedes agendar tu cita directamente desde esta página haciendo clic en "Agendar cita", escribiéndonos por WhatsApp al número indicado, o llamándonos directamente. El proceso es rápido y sin complicaciones.',
  },
  {
    q: '¿Qué tratamientos ofrecen?',
    a: 'Ofrecemos una amplia gama de tratamientos: limpieza dental, ortodoncia con brackets y alineadores, diseño de sonrisa, implantes dentales, blanqueamiento profesional y evaluaciones integrales, entre otros.',
  },
  {
    q: '¿Atienden evaluación inicial?',
    a: 'Sí. Recomendamos comenzar siempre con una evaluación inicial completa. Incluye revisión clínica y radiografías digitales para diseñar un plan de tratamiento personalizado según tus necesidades.',
  },
  {
    q: '¿Dónde están ubicados?',
    a: 'Nuestra clínica está ubicada en Ciudad de Panamá. Puedes encontrar la dirección exacta en la sección de contacto o escribirnos por WhatsApp para indicarte cómo llegar.',
  },
  {
    q: '¿Puedo escribir por WhatsApp?',
    a: 'Por supuesto. Contamos con atención por WhatsApp para resolver dudas, agendar citas y orientarte sobre cualquier tratamiento. Encontrarás el botón de WhatsApp en esta misma página.',
  },
  {
    q: '¿Qué horario manejan?',
    a: 'Atendemos de lunes a viernes en horario de oficina y los sábados con citas programadas. Para confirmar disponibilidad y horarios exactos, comunícate con nosotros directamente.',
  },
];

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="border border-gray-border/60 rounded-2xl overflow-hidden bg-white shadow-card"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        aria-expanded={open}
      >
        <span className={`font-semibold text-base transition-colors duration-200 ${open ? 'text-primary' : 'text-dark group-hover:text-primary'}`}>
          {item.q}
        </span>
        <span className={`shrink-0 ml-4 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${open ? 'bg-primary text-white' : 'bg-gray-light text-gray-neutral group-hover:bg-primary-light group-hover:text-primary'}`}>
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-1 border-t border-gray-border/40">
              <p className="text-gray-text text-sm leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.25em] uppercase mb-4 bg-primary-light px-4 py-1.5 rounded-full">
            Preguntas frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark mb-5 tracking-tight">
            Resolvemos tus dudas
          </h2>
          <p className="text-gray-text text-base sm:text-lg leading-relaxed">
            Aquí encontrarás respuestas a las consultas más comunes de nuestros pacientes.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}