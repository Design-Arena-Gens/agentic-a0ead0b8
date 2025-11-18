import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-midnight/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-white/40 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <span className="font-display text-base text-aurum">Accrue Flow</span>
          <p className="mt-2 text-xs uppercase tracking-[0.35em]">Private Equity Liquidity Intelligence</p>
        </div>
        <div className="flex gap-6">
          <Link href="#membership" className="hover:text-aurum">
            Founding Cohort
          </Link>
          <Link href="mailto:founders@accrueflow.com" className="hover:text-aurum">
            Contact
          </Link>
          <Link href="/privacy" className="hover:text-aurum">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
