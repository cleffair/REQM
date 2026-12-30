interface EyebrowProps {
  label: string;
  accent?: 'red' | 'neon' | 'silver';
  className?: string;
}

const BAR_CLASS: Record<'red' | 'neon' | 'silver', string> = {
  red: 'bg-[#D71936]',
  neon: 'bg-[#FF2A45]',
  silver: 'bg-[#D9D9E0]',
};

/** Section label with a short accent rule, used to index homepage chapters. */
export function Eyebrow({ label, accent = 'red', className = '' }: EyebrowProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`h-px w-8 ${BAR_CLASS[accent]}`} aria-hidden="true" />
      <span className="font-display text-eyebrow font-medium uppercase tracking-[0.26em] text-[#D9D9E0]/80">
        {label}
      </span>
    </div>
  );
}
