"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeroCanvas } from "../components/HeroCanvas";

export function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-midnight/80 to-midnight" />
      <div className="hero-glow" />
      <HeroCanvas />
      <div className="noise-overlay" />
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center md:px-12">
        <motion.span
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm uppercase tracking-[0.32em] text-white/70"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Founding Members | Limited Cohort
        </motion.span>
        <motion.h1
          className="font-display text-[48px] leading-[1.05] text-gradient md:text-[64px] lg:text-[72px]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          Your Private Equity Cash Flow. Visualized. Guaranteed.
        </motion.h1>
        <motion.p
          className="mt-6 max-w-3xl text-lg text-white/80 md:text-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          AI that watches your capital calls 24/7. Forecasts cash needs 90 days out. Guarantees zero defaults.
        </motion.p>
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
        >
          <Link
            href="#membership"
            className="group inline-flex items-center gap-3 rounded-full border border-aurum/40 bg-aurum-deep/20 px-10 py-4 font-display text-lg uppercase tracking-[0.4em] text-aurum transition hover:shadow-vault"
          >
            Secure Your Allocation
            <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
