'use client'

import Link from "next/link";
import { motion } from "framer-motion";

export const EmpresasBanda = () => {
    return (
        <section className="w-full border-y border-white/10 bg-neutral-950">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full max-w-6xl mx-auto px-6 py-10 lg:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
            >
                <div>
                    <p className="text-red-500 uppercase tracking-widest text-xs font-bold mb-2">
                        Para empresas
                    </p>
                    <h2 className="text-2xl lg:text-3xl font-highrise-bold uppercase">
                        Convenio para empresas
                    </h2>
                    <p className="mt-2 text-white/60 max-w-xl">
                        Conseguí hasta 50% de descuento para que tu equipo entrene en la sede que le
                        queda cerca. Armamos el convenio a medida de tu empresa.
                    </p>
                </div>
                <Link
                    href="/empresas"
                    className="shrink-0 px-8 py-3 border border-white/30 hover:border-red-500 hover:text-red-400 rounded-full text-sm font-bold uppercase tracking-wider transition-colors"
                >
                    Ver el convenio
                </Link>
            </motion.div>
        </section>
    );
};
