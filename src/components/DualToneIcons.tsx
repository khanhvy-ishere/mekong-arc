/* Dual-tone line icons (Electric Sky + Royal Navy) — inline SVG, currentColor-driven */

interface IconProps {
  className?: string;
  size?: number;
}

function base(className?: string, size = 20) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
}

export function IconArrowUpRight({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="M7 17 17 7" className="text-royal" />
      <path d="M9 7h8v8" className="text-sky" />
    </svg>
  );
}

export function IconChart({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="M4 20V10" className="text-royal" />
      <path d="M10 20V4" className="text-sky" />
      <path d="M16 20v-7" className="text-royal" />
      <path d="M22 20H2" className="text-sky" />
    </svg>
  );
}

export function IconGlobe({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <circle cx="12" cy="12" r="9" className="text-royal" />
      <path d="M3 12h18" className="text-sky" />
      <path
        d="M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3Z"
        className="text-sky"
      />
    </svg>
  );
}

export function IconSearch({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <circle cx="11" cy="11" r="7" className="text-royal" />
      <path d="m20 20-3.8-3.8" className="text-sky" />
    </svg>
  );
}

export function IconCopy({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <rect x="9" y="9" width="11" height="11" rx="2" className="text-royal" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" className="text-sky" />
    </svg>
  );
}

export function IconCheck({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="m4 12.5 5 5L20 6.5" className="text-sky" />
    </svg>
  );
}

export function IconBook({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" className="text-sky" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" className="text-royal" />
    </svg>
  );
}

export function IconBuilding({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <rect x="5" y="3" width="14" height="18" rx="1" className="text-royal" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" className="text-sky" />
      <path d="M10 21v-3h4v3" className="text-sky" />
    </svg>
  );
}

export function IconChevron({ className, size }: IconProps) {
  return (
    <svg {...base(className, size)}>
      <path d="m6 9 6 6 6-6" className="text-royal" />
    </svg>
  );
}