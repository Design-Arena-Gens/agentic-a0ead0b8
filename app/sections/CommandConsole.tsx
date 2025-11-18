"use client";

import { motion } from "framer-motion";
import { BanknotesIcon, BoltIcon, WifiIcon } from "@heroicons/react/24/outline";

const consoleWidgets = [
  {
    title: "Capital Timeline",
    detail: "Realtime synced schedule of every fund commitment, reconciled against your treasury posture.",
    icon: BanknotesIcon,
    datapoints: [
      { label: "Calls intercepted", value: "184" },
      { label: "Next event", value: "Arbor Equity IV — $1.8M — 6 days" }
    ]
  },
  {
    title: "Liquidity runway",
    detail: "Forward-looking cash ladder with scenario stress testing and automated funding routes.",
    icon: BoltIcon,
    datapoints: [
      { label: "Coverage", value: "120 days" },
      { label: "Stress pass", value: "Fed +200bps" }
    ]
  },
  {
    title: "Secure transmissions",
    detail: "Biometric-confirmed approvals across family offices and trustees with immutable audit logs.",
    icon: WifiIcon,
    datapoints: [
      { label: "Latency", value: "61 ms" },
      { label: "Escalations", value: "0" }
    ]
  }
];

export function CommandConsole() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24 md:px-12">
      <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-display text-sm uppercase tracking-[0.35em] text-aurum">Operations Console</p>
          <h2 className="mt-5 font-display text-4xl text-white md:text-5xl">
            One command interface for every cash commitment.
          </h2>
        </motion.div>
        <motion.p
          className="max-w-xl text-base text-white/65"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Configurable dashboards with cold storage policy enforcement, strike thresholds, and TimeLock overrides. Built for CIOs orchestrating multi-generational wealth.
        </motion.p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {consoleWidgets.map((widget, index) => (
          <motion.article
            key={widget.title}
            className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-white/3 via-obsidian/80 to-midnight/90 p-8"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-aurum/10 via-transparent to-transparent opacity-40" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-aurum/30 bg-aurum-deep/20">
                  <widget.icon className="h-6 w-6 text-aurum" />
                </span>
                <h3 className="font-display text-xl text-white">{widget.title}</h3>
              </div>
              <p className="text-sm text-white/60">{widget.detail}</p>
              <div className="mt-8 space-y-3 rounded-2xl border border-white/5 bg-midnight/70 p-4">
                {widget.datapoints.map((data) => (
                  <div key={data.label} className="flex items-center justify-between text-sm">
                    <span className="uppercase tracking-[0.35em] text-white/40">{data.label}</span>
                    <span className="font-display text-white/80">{data.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
