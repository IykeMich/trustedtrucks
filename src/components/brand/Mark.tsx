// The official TrustedTrucks “T” mark with its amber dot, redrawn from the live site's header SVG.
export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <path
        d="M4.75 2H27.25a2.75 2.75 0 0 1 0 5.5h-6.6a1.9 1.9 0 0 0-1.9 1.9v11.15a2.75 2.75 0 0 1-5.5 0V9.4a1.9 1.9 0 0 0-1.9-1.9h-6.6a2.75 2.75 0 0 1 0-5.5Z"
        fill="currentColor"
      />
      <circle cx="16" cy="27.3" r="3.25" fill="#ffad00" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark />
      <span className="text-[0.95rem] font-semibold tracking-[0.16em] max-[399px]:tracking-[0.1em]">
        TRUSTEDTRUCKS<sup className="ml-0.5 text-[0.55em] font-normal tracking-normal">®</sup>
      </span>
    </span>
  );
}
