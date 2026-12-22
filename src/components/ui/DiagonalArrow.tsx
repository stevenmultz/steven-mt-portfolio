function ArrowSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="none"
      className={`w-full h-full ${className}`.trim()}
    >
      <path
        d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Diagonal up-right arrow icon with a kinetic swap-in hover effect
 * (requires a parent element with the `group` class).
 */
export default function DiagonalArrow({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex overflow-hidden w-[10px] h-[10px] md:w-[11px] md:h-[11px] shrink-0 ${className}`.trim()}
    >
      <ArrowSvg className="transition-transform duration-300 ease-out group-hover:translate-x-[120%] group-hover:-translate-y-[120%]" />
      <ArrowSvg className="absolute inset-0 -translate-x-[120%] translate-y-[120%] transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}
