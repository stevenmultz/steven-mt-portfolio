interface SectionLabelProps {
  /** Optional section code, e.g. "SECTION-I" */
  code?: string;
  /** Section name, e.g. "SERVICES" */
  label: string;
}

/**
 * Reusable section header label used across sections.
 * Renders: ● CODE-LABEL or ● LABEL
 */
export default function SectionLabel({ code, label }: SectionLabelProps) {
  return (
    <div className="section-header-top overflow-hidden">
      <span className="section-header-label inline-flex items-center gap-3 font-heading text-label uppercase tracking-[0.15em]">
        <span className="w-1.5 h-1.5 bg-[var(--color-text)] inline-block -translate-y-[1px]" />
        {code ? `${code}-${label}` : label}
      </span>
    </div>
  );
}
