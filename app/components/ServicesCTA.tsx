"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Wrench } from "lucide-react"; 

export function ServicesCTA() {
  return (
    <section
      className="w-full py-20 px-6 bg-blue-50"
      aria-labelledby="cta-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }} 
        className="
          max-w-4xl mx-auto text-center 
          bg-white 
          border border-blue-200/50 
          shadow-2xl shadow-blue-500/20 
          rounded-3xl p-8 md:p-12
        "
      >
        
        <div className="flex justify-center mb-4">
            <Wrench className="w-10 h-10 text-blue-600" />
        </div>

        <h2
          id="cta-title"
          className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4"
        >
          Seu Instrumento Precisa de Calibração?
        </h2>

        <p
          id="cta-description"
          className="text-gray-600 text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto"
        >
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Link
            href="/servicos"
            aria-describedby="cta-description"
            className="
              inline-flex items-center justify-center gap-2
              bg-blue-600 text-white
              px-8 py-4 rounded-full font-bold text-lg
              hover:bg-blue-700 transition-all duration-300
              shadow-xl shadow-blue-800/25 hover:scale-[1.02]
              focus:outline-none focus:ring-4 focus:ring-blue-300
            "
          >
            Verifique Nossa Lista de Calibrações
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}