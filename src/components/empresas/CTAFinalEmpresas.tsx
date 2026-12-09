'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FormEmpresas } from './FormEmpresas';
import ctaImg from '@/assets/empresas/cta-running.webp';

export const CTAFinalEmpresas = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contacto" className="relative w-full bg-neutral-950">
      <div className="relative w-full">
        <Image
          src={ctaImg}
          alt="Corredores sonriendo en el Running RC"
          sizes="100vw"
          className="w-full h-auto"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-950 to-transparent"
        />
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-12 pb-20 lg:pt-16 lg:pb-28" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 lg:mb-12"
        >
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight uppercase leading-[0.95]">
            Armemos el
            <span className="block text-red-500">convenio</span>
          </h2>
          <p className="mt-6 text-lg lg:text-xl text-white/85 max-w-2xl mx-auto">
            Dejanos los datos de tu empresa y te escribimos para armar el plan.
          </p>
        </motion.div>

        <FormEmpresas />
      </div>
    </section>
  );
};
