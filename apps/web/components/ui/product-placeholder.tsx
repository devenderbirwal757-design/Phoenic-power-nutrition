type ProductPlaceholderProps = { name: string };

export function ProductPlaceholder({ name }: ProductPlaceholderProps) {
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_50%_35%,rgba(199,242,58,0.13),transparent_45%),linear-gradient(145deg,var(--brand-surface-muted),var(--brand-surface))]">
      <div className="absolute h-32 w-32 rounded-full border border-[color:var(--brand-accent)]/25 bg-[color:var(--brand-accent)]/8" aria-hidden="true" />
      <div className="relative text-center">
        <p className="font-display text-4xl font-black uppercase tracking-tight text-white">PPN</p>
        <p className="mt-1 max-w-[10rem] text-[10px] font-bold uppercase tracking-[0.16em] text-[color:var(--brand-accent)]">{name}</p>
      </div>
    </div>
  );
}
