import Image from "next/image";

type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="flex items-center gap-3" aria-label="Phoenix Power Nutrition">
      <span className="logo-frame" aria-hidden="true">
        <Image className="size-full object-cover" src="/images/brand/phoenix-logo-cropped.jpeg" alt="" width={600} height={600} priority />
        <span className="logo-overlay" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-xl font-bold uppercase tracking-[0.08em] text-white">
            Phoenix
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--brand-accent)]">
            Power Nutrition
          </span>
        </span>
      )}
    </span>
  );
}
