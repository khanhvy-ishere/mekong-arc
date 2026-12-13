import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function Logo({ dark = false }: { dark?: boolean }) {
  const wordmarkColor = dark ? "text-white" : "text-midnight";
  const subColor = dark ? "text-sky" : "text-royal";
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label={`${SITE_CONFIG.name} — home`}
    >
      <span className="flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full bg-crimson"
          aria-hidden
        />
        <span
          className={`font-display text-2xl font-bold tracking-tight ${wordmarkColor}`}
        >
          MA
        </span>
      </span>
      <span
        className="h-8 w-px bg-divider/70 dark:bg-white/20"
        aria-hidden
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[0.95rem] font-extrabold uppercase tracking-[0.22em] ${wordmarkColor}`}
        >
          Mekong Arc
        </span>
        <span
          className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] ${subColor}`}
        >
          {SITE_CONFIG.brandSuffix}
        </span>
      </span>
    </Link>
  );
}