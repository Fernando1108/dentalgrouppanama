'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { UserRound, ScanSearch, ShieldCheck, Cpu, FileText, Users } from 'lucide-react';

const benefits = [
{
  icon: UserRound,
  title: 'Atención personalizada',
  desc: 'Cada paciente recibe un plan de tratamiento único, adaptado a sus necesidades y objetivos.'
},
{
  icon: ScanSearch,
  title: 'Diagnóstico integral',
  desc: 'Evaluación completa con tecnología digital para detectar y prevenir problemas a tiempo.'
},
{
  icon: ShieldCheck,
  title: 'Ambiente cómodo y seguro',
  desc: 'Protocolos estrictos de esterilización y un entorno diseñado para tu bienestar y tranquilidad.'
},
{
  icon: Cpu,
  title: 'Tecnología actual',
  desc: 'Equipos de última generación para tratamientos más precisos, rápidos y cómodos.'
},
{
  icon: FileText,
  title: 'Procesos claros',
  desc: 'Explicamos cada paso del tratamiento con transparencia. Siempre sabrás qué esperar.'
},
{
  icon: Users,
  title: 'Acompañamiento profesional',
  desc: 'Te acompañamos antes, durante y después de cada tratamiento con seguimiento dedicado.'
}];


function BenefitCard({ item, index }: {item: typeof benefits[0];index: number;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index % 3 * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
      className="flex gap-5 group">
      
      <div className="shrink-0 w-12 h-12 bg-primary-light group-hover:bg-primary rounded-xl flex items-center justify-center transition-colors duration-300 shadow-sm">
        <item.icon size={21} className="text-primary group-hover:text-white transition-colors duration-300" />
      </div>
      <div>
        <h3 className="text-dark font-bold text-base mb-2">{item.title}</h3>
        <p className="text-gray-text text-sm leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>);

}

export default function BenefitsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="beneficios" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24 items-center">
          {/* Left: header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}>
            
            <span className="inline-block text-primary text-xs font-bold tracking-[0.25em] uppercase mb-5 bg-primary-light px-4 py-1.5 rounded-full">
              ¿Por qué elegirnos?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark mb-6 tracking-tight leading-[1.1]">
              Una experiencia dental diferente
            </h2>
            <p className="text-gray-text text-base sm:text-lg leading-relaxed mb-8">
              En Dental Group Panama combinamos experiencia clínica, tecnología moderna y un genuino compromiso con cada paciente.
            </p>
            {/* Decorative visual */}
            <div className="relative rounded-2xl overflow-hidden h-48 sm:h-56 shadow-card border border-gray-border/40">
              <AppImage
                src="https://images.unsplash.com/photo-1728327764077-c62dfbaf35a1"
                alt="Interior moderno y limpio de clínica dental Dental Group Panama"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 400px" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl">
                <span className="text-dark text-xs font-bold">Instalaciones modernas · Panamá</span>
              </div>
            </div>
          </motion.div>

          {/* Right: benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
            {benefits.map((item, i) =>
            <BenefitCard key={item.title} item={item} index={i} />
            )}
          </div>
        </div>
      </div>
    </section>);

}

// Need AppImage import here
import AppImage from '@/components/ui/AppImage'
;