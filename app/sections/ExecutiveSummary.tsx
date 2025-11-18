"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    title: "Sentinel Monitoring",
    description:
      "Encrypted feeds ingest capital notices from every GP, cross-validating amounts and deadlines with multi-factor verification.",
    metric: "0",
    suffix: "% defaults tolerated",
    accent: "aurum"
  },
  {
    title: "Liquidity Radar",
    description:
      "AI simulations stress-test capital calls across market scenarios, forecasting cash positions 90 days forward with 97.3% accuracy.",
    metric: "90",
    suffix: "day foresight window",
    accent: "white"
  },
  {
    title: "Yield Recovery",
    description:
      "Reallocate idle cash into institutionally screened T-bills and repo strategies, unlocking $500K+ previously missed yield annually.",
    metric: "$500K",
    suffix: "+ hidden yield captured",
    accent: "aurum-soft"
  }
];

export function ExecutiveSummary() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24 md:px-12">
      <div className="mb-16 grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-display text-sm uppercase tracking-[0.4em] text-aurum">
            Liquidity Intelligence Stack
          </p>
          <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">
            Precision that feels like a Swiss vault. Interfaces that drive like a Tesla.
          </h2>
        </motion.div>
        <motion.p
          className="text-lg text-white/70"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Accrue Flow fuses bank-grade custody orchestration with real-time AI foresight. Every position, every capital obligation, unified into a single command surface with biometric authorization and latency under 80ms.
        </motion.p>
      </div>
      <div className="section-grid">
        {pillars.map((pillar, index) => (
          <motion.article
            key={pillar.title}
            className="gradient-border relative overflow-hidden rounded-3xl p-[1px]"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="relative flex h-full flex-col justify-between rounded-3xl bg-obsidian/80 p-8">
              <div>
                <h3 className="font-display text-2xl text-aurum-soft">{pillar.title}</h3>
                <p className="mt-4 text-sm text-white/65">{pillar.description}</p>
              </div>
              <div className="mt-10">
                <p className="font-display text-4xl text-aurum">
                  {pillar.metric}
                  <span className="ml-2 text-base text-white/60">{pillar.suffix}</span>
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
