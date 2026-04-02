'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

const values = [
'Diagnóstico integral y plan de tratamiento personalizado',
'Atención cálida, sin prisa y con plena dedicación',
'Equipos certificados y protocolos de esterilización rigurosos',
'Comunicación clara en cada etapa del tratamiento'];


export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const imgRef = useRef(null);
  const imgInView = useInView(imgRef, { once: true, margin: '-80px' });

  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-gray-light">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -24 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative order-2 lg:order-1">
            
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_10756b275-1772324989067.png"
                alt="Equipo de dentistas profesionales de Dental Group Panama en clínica moderna"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              
              <div className="absolute inset-0 bg-gradient-to-br from-dark/10 to-transparent" />
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={imgInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-5 -right-4 sm:-right-8 bg-white rounded-2xl px-5 py-4 shadow-float border border-gray-border/60 max-w-[200px]">
              
              <div className="text-2xl font-extrabold text-primary mb-0.5">10+</div>
              <div className="text-xs font-semibold text-dark">especialidades dentales</div>
              <div className="text-xs text-gray-text mt-0.5">bajo un mismo techo</div>
            </motion.div>

            {/* Decorative circle */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-primary/8 -z-10" />
            <div className="absolute -top-3 -left-3 w-14 h-14 rounded-full bg-primary/12 -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="order-1 lg:order-2">
            
            <span className="inline-block text-primary text-xs font-bold tracking-[0.25em] uppercase mb-5 bg-primary-light px-4 py-1.5 rounded-full">
              Quiénes somos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark mb-6 tracking-tight leading-[1.1]">
              Un equipo que cuida tu sonrisa con vocación
            </h2>
            <p className="text-gray-text text-base sm:text-lg leading-relaxed mb-6">
              En Dental Group Panama somos un equipo de profesionales dentales comprometidos con brindar la más alta calidad de atención en un ambiente cómodo, seguro y acogedor.
            </p>
            <p className="text-gray-text text-base leading-relaxed mb-8">
              Creemos que una sonrisa saludable transforma la vida de las personas. Por eso, cada tratamiento es diseñado con atención al detalle, honestidad y el más profundo respeto por nuestros pacientes.
            </p>

            <ul className="space-y-3 mb-10">
              {values.map((val, i) =>
              <motion.li
                key={val}
                initial={{ opacity: 0, x: 16 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                className="flex items-start gap-3">
                
                  <CheckCircle size={18} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-dark text-sm font-medium leading-relaxed">{val}</span>
                </motion.li>
              )}
            </ul>

            <button
              onClick={() => {
                const el = document.querySelector('#contacto');
                if (el) window.scrollTo({ top: (el as HTMLElement).offsetTop - 80, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold px-7 py-4 rounded-2xl shadow-cta hover:shadow-xl transition-all duration-200 hover:scale-[1.02]">
              
              Conocer más sobre nosotros
            </button>
          </motion.div>
        </div>
      </div>
    </section>);

}