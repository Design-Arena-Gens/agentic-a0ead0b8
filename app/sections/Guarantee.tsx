"use client";

import { motion } from "framer-motion";
import { ShieldCheckIcon, LockClosedIcon } from "@heroicons/react/24/outline";

const assurances = [
  {
    title: "Capital Call Guarantee",
    detail:
      "We wire on your behalf if a call is missed. Backstopped by an insured liquidity reserve and audited by KPMG.",
    metric: "$15M",
    meta: "Liquidity facility on standby"
  },
  {
    title: "Vault-Grade Security",
    detail:
      "Hardware key enforcement, SOC 2 Type II controls, and quantum-resistant encryption protocols across every integration.",
    metric: "12",
    meta: "independent attack surfaces monitored"
  },
  {
    title: "Yield Capture Mandate",
    detail:
      "Your idle cash is swept through our institutional treasury partners targeting 5.2% annualized return on sidelined capital.",
    metric: "5.2%",
    meta: "target APY on idle liquidity"
  }
];

export function Guarantee() {
  return (
    <section className="relative bg-obsidian/70 py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aurum/40 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6 md:flex-row md:px-12">
        <motion.div
          className="md:w-1/3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <div className="gradient-border mb-8 rounded-3xl">
            <div className="relative flex items-center gap-4 rounded-3xl bg-midnight/70 px-6 py-5">
              <ShieldCheckIcon className="h-8 w-8 text-aurum" />
              <p className="font-display text-sm uppercase tracking-[0.3em] text-aurum">
                Zero Default Covenant
              </p>
            </div>
          </div>
          <h2 className="font-display text-4xl text-white">
            We guarantee you will never miss a capital call—and uncover $500K+ in hidden yield.
          </h2>
          <p className="mt-6 text-base text-white/65">
            If we fail to intercept a capital call or recover the projected yield, we fund the delta. Our risk engine runs 24/7 with fully transparent audit trails and instant escalation protocols.
          </p>
          <div className="mt-10 flex items-center gap-4 text-sm text-white/50">
            <LockClosedIcon className="h-5 w-5 text-aurum" />
            <span>Banking partners: JP Morgan, Bank of New York Mellon, State Street.</span>
          </div>
        </motion.div>
        <div className="grid flex-1 gap-6 md:grid-cols-3">
          {assurances.map((assurance, index) => (
            <motion.div
              key={assurance.title}
              className="relative overflow-hidden rounded-3xl border border-white/5 bg-midnight/60 p-6"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/3 via-transparent to-aurum/5 opacity-30" />
              <div className="relative">
                <p className="font-display text-3xl text-aurum">{assurance.metric}</p>
                <p className="text-xs uppercase tracking-[0.4em] text-white/40">{assurance.meta}</p>
                <h3 className="mt-6 font-display text-xl text-white">{assurance.title}</h3>
                <p className="mt-3 text-sm text-white/60">{assurance.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
