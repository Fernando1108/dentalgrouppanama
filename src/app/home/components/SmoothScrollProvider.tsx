'use client';

import React, { useEffect, useRef } from 'react';

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<unknown>(null);

  useEffect(() => {
    let lenis: { destroy?: () => void; raf?: (time: number) => void } | null = null;
    let rafId: number;

    const initLenis = async () => {
      try {
        const LenisModule = await import('lenis');
        const Lenis = LenisModule.default;
        lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        lenisRef.current = lenis;

        const raf = (time: number) => {
          if (lenis && lenis.raf) lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      } catch {
        // Lenis not available, fallback to native scroll
      }
    };

    initLenis();

    return () => {
      cancelAnimationFrame(rafId);
      if (lenis && lenis.destroy) lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}