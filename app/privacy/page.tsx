import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-24 text-white/70 md:px-12">
      <Link href="/" className="text-aurum hover:text-aurum-soft">← Back to Accrue Flow</Link>
      <h1 className="mt-10 font-display text-4xl text-white">Privacy & Security</h1>
      <p className="mt-6 text-sm leading-relaxed text-white/60">
        Accrue Flow operates under stringent confidentiality protocols. All data is encrypted at rest and in transit using AES-256 and TLS 1.3. We maintain SOC 2 Type II compliance and conduct quarterly penetration testing with third-party auditors.
      </p>
      <h2 className="mt-10 font-display text-2xl text-white">Data Collection</h2>
      <p className="mt-4 text-sm text-white/60">
        We collect only the information necessary to orchestrate your capital calls, including fund commitments, capital schedules, and authorized banking instructions. Personal data is never shared with counterparties without explicit approval.
      </p>
      <h2 className="mt-10 font-display text-2xl text-white">Security Architecture</h2>
      <ul className="mt-4 space-y-3 text-sm text-white/60">
        <li>• Hardware-backed multi-factor authentication for every login.</li>
        <li>• Segregated environments for data ingestion, analysis, and execution.</li>
        <li>• Immutable audit logs retained for 10 years.</li>
        <li>• Dedicated security operations center monitoring 24/7.</li>
      </ul>
      <h2 className="mt-10 font-display text-2xl text-white">Commitment</h2>
      <p className="mt-4 text-sm text-white/60">
        We will notify clients of any material changes to this policy. For detailed documentation or security inquiries, contact our security liaison at security@accrueflow.com.
      </p>
    </main>
  );
}
