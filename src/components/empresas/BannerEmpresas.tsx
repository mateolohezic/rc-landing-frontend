'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import bannerImg from '@/assets/empresas/entrenamiento-pelota.webp';

export const BannerEmpresas = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="w-full py-20 lg:py-28 px-4 bg-black">
      <div
        ref={ref}
        className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-red-500 uppercase tracking-widest text-sm font-bold mb-4">
            Lo que ve tu empresa
          </p>
          <p className="text-4xl lg:text-6xl font-black uppercase leading-[0.95] tracking-tight">
            Vas a saber
            <span className="block text-red-500">cuánta gente lo usa</span>
          </p>
          <p className="mt-6 text-white/70 text-base lg:text-lg max-w-lg">
            Con el informe sabés cuántos miembros del equipo se dieron de alta y con qué
            frecuencia entrenan. Y con charlas de bienestar y pausas activas en tu oficina, ayudamos a tu
            equipo a entender por qué entrenar importa.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative aspect-[2/3] w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60"
        >
          <Image
            src={bannerImg}
            alt="Socia de RC Gym entrenando con pelota medicinal"
            fill
            sizes="(max-width: 1024px) 90vw, 512px"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};
