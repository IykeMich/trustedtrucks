// Section tagline: short amber bar + violet caps. `n` kept for call-site compatibility; not rendered.
export function Kicker({ children, className = "" }: { n?: string; children: React.ReactNode; className?: string }) {
  return <p className={`tagline self-start ${className}`}>{children}</p>;
}
