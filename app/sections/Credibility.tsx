"use client";

import { motion } from "framer-motion";

const partners = ["Blackstone", "Apollo", "KKR", "Vista", "Carlyle", "TPG"];

const endorsements = [
  {
    quote:
      "Accrue Flow has eliminated every capital call scramble. Their alerting saved us from wiring $6.4M out of sequence during a volatile week.",
    author: "Chief Investment Officer, Family Office $1.2B AUM",
    tag: "Escalation within 180 seconds"
  },
  {
    quote:
      "The hidden yield capture mandate is real—we documented $517K in incremental treasury gains in quarter one.",
    author: "Managing Director, Multi-family Office",
    tag: "Zero missed yield checkpoints"
  }
];

export function Credibility() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-20 md:px-12">
      <motion.p
        className="font-display text-xs uppercase tracking-[0.45em] text-white/30"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
      >
        Trusted by capital partners across
      </motion.p>
      <motion.div
        className="mt-6 flex flex-wrap items-center gap-6 text-sm uppercase tracking-[0.6em] text-white/25"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {partners.map((partner) => (
          <span key={partner}>{partner}</span>
        ))}
      </motion.div>
      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {endorsements.map((endorsement, index) => (
          <motion.blockquote
            key={endorsement.author}
            className="relative overflow-hidden rounded-3xl border border-white/5 bg-midnight/70 p-8"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-aurum/10 via-transparent to-transparent opacity-40" />
            <div className="relative">
              <p className="text-lg text-white/75">“{endorsement.quote}”</p>
              <footer className="mt-6 text-xs uppercase tracking-[0.35em] text-white/40">
                {endorsement.author}
              </footer>
              <span className="mt-4 inline-flex rounded-full border border-aurum/30 bg-aurum-deep/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-aurum">
                {endorsement.tag}
              </span>
            </div>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
