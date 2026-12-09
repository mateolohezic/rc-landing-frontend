'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { sedes } from '@/data/sedes';
import equipoImg from '@/assets/empresas/equipo-cinta.webp';

export const SedesEmpresas = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="w-full py-20 lg:py-32 px-4 bg-gradient-to-b from-neutral-950 via-black to-neutral-950">
      <div
        ref={ref}
        className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[2/3] w-full max-w-lg mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60"
        >
          <Image
            src={equipoImg}
            alt="Dos socias sonriendo en las cintas de una sede de RC Gym"
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-red-500 uppercase tracking-widest text-sm font-bold mb-4"
          >
            Dónde entrenan
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl lg:text-5xl font-black uppercase leading-[0.95] tracking-tight"
          >
            Tu equipo entrena en la sede
            <span className="block text-red-500">que le queda cerca</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-white/80"
          >
            Cada miembro del equipo elige entre las 6 sedes la de su casa o la de su trabajo. En
            todas entrena con musculación, funcional y clases grupales. En Terrazas tiene pileta
            climatizada, y según la sede suma Pilates, calistenia y nutrición.
          </motion.p>

          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sedes.map((s, i) => (
              <motion.li
                key={s.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                className="px-4 py-3 rounded-lg bg-white/[0.04] border border-white/10"
              >
                <p className="font-black uppercase tracking-tight">{s.title}</p>
                <p className="text-sm text-white/60">{s.location}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
