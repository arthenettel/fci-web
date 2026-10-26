/** Listones ondulados en los colores de las tres carreras, como en las láminas oficiales. */
export function Ribbons({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 500" fill="none" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none ${className}`} aria-hidden>
      <path d="M40 470 C 160 360, 120 220, 260 180 S 470 210, 580 60" stroke="var(--color-idm)" strokeWidth="34" strokeLinecap="round" opacity="0.55" />
      <path d="M120 520 C 230 410, 260 300, 380 280 S 560 300, 640 170" stroke="var(--color-itcc)" strokeWidth="26" strokeLinecap="round" opacity="0.35" />
      <path d="M260 560 C 330 470, 420 420, 500 420 S 620 380, 660 300" stroke="var(--color-isc)" strokeWidth="20" strokeLinecap="round" opacity="0.3" />
      <circle cx="430" cy="110" r="70" stroke="var(--color-itcc)" strokeWidth="18" opacity="0.18" />
    </svg>
  );
}
