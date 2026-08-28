'use client';

interface SectionLabelProps {
  /** Section code, e.g. "MT001" */
  code: string;
  /** Section name, e.g. "ABOUT" */
  label: string;
}

/**
 * Reusable section header label used by About, Services, and Works sections.
 * Renders: ● MT001-ABOUT
 */
export default function SectionLabel({ code, label }: SectionLabelProps) {
  return (
    <div className="section-header-top overflow-hidden">
      <span className="section-header-label inline-flex items-center gap-3 font-heading text-label uppercase tracking-[0.15em]">
        <span className="w-1.5 h-1.5 bg-[var(--color-text)] inline-block -translate-y-[1px]" />
        {code}-{label}
      </span>
    </div>
  );
}
