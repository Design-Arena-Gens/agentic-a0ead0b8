"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const benefits = [
  {
    title: "Dedicated liquidity strategist",
    detail: "Former Blackstone treasury lead architecting your capital choreography, standing meetings every Monday 8am EST."
  },
  {
    title: "Institutional data corridor",
    detail: "Direct pipes into Intralinks, eFront, Juniper Square, and Carta with reconciliation inside 90 seconds."
  },
  {
    title: "Priority execution",
    detail: "Capital call sweeps executed via tri-party agreements with JPMorgan and BNY Mellon under your entity."
  },
  {
    title: "Founding rate locked",
    detail: "$15,000 annual membership flat for life. Limited to 120 qualified investors."
  }
];

const requirements = [
  "$20M+ net worth or $5M+ investable assets",
  "Private equity commitments across 4+ managers",
  "Existing banking relationship with Tier 1 institution",
  "Willingness to undergo rapid onboarding diligence"
];

export function Membership() {
  return (
    <section id="membership" className="relative mx-auto max-w-6xl px-6 py-24 md:px-12">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-display text-sm uppercase tracking-[0.35em] text-aurum">Founding Membership</p>
          <h2 className="mt-5 font-display text-4xl text-white md:text-5xl">Reserved for 120 ultra-high-net-worth families.</h2>
          <p className="mt-6 max-w-xl text-base text-white/65">
            Secure your seat in the founding cohort. Full deployment within 21 days. Wire instructions and onboarding guides transmitted only after encrypted identity verification.
          </p>
          <div className="mt-10 space-y-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-3xl border border-aurum/20 bg-obsidian/60 p-6">
                <h3 className="font-display text-xl text-aurum-soft">{benefit.title}</h3>
                <p className="mt-3 text-sm text-white/60">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="relative rounded-3xl border border-white/10 bg-obsidian/80 p-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 via-transparent to-aurum/10 opacity-30" />
          <div className="relative">
            <p className="font-display text-xs uppercase tracking-[0.35em] text-white/50">Qualification</p>
            <h3 className="mt-4 font-display text-3xl text-white">Eligibility Checklist</h3>
            <ul className="mt-6 space-y-4 text-sm text-white/60">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-aurum" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-3xl border border-aurum/30 bg-aurum-deep/10 p-6 text-center">
              <p className="font-display text-sm uppercase tracking-[0.4em] text-aurum">Investment</p>
              <p className="mt-4 font-display text-5xl text-white">$15,000<span className="text-lg text-white/40">/year</span></p>
              <p className="mt-3 text-sm text-white/60">Founding cohort rate. Wire instructions released post diligence.</p>
            </div>
            <div className="mt-8">
              <Link
                href="https://cal.com/accrueflow/founding-cohort"
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center rounded-full border border-aurum/40 bg-aurum-deep/20 px-8 py-4 font-display text-base uppercase tracking-[0.35em] text-aurum transition hover:shadow-vault"
              >
                Initiate Secure Application
              </Link>
              <p className="mt-4 text-center text-xs text-white/40">
                We respond within 2 business hours. NDA executed automatically.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
