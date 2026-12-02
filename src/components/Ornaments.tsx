/** Hoạ tiết dùng chung: huy hiệu chữ Thọ, đường phân cách, tiêu đề mục. Không chuyển động. */

/** Huy hiệu chữ Thọ (壽): tròn đỏ, viền vàng kim đôi, chữ vàng. */
export function ThoMedallion({ size = 76, className = "" }: { size?: number; className?: string }) {
  return (
    <div
      className={`relative grid place-items-center rounded-full bg-cocoa ${className}`}
      style={{ width: size, height: size, boxShadow: "0 0 0 2px var(--paper), 0 0 0 3px var(--gold)" }}
      aria-hidden
    >
      <span className="absolute inset-[4px] rounded-full border border-gold/70" />
      <span className="relative font-han leading-none text-gold-soft" style={{ fontSize: size * 0.52 }}>
        壽
      </span>
    </div>
  );
}

/** Đường phân cách: đường vàng kim mảnh, giữa là hình thoi nhỏ. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 text-gold ${className}`} aria-hidden>
      <span className="h-px w-24 bg-gradient-to-r from-transparent to-current" />
      <svg viewBox="0 0 10 10" className="size-2">
        <path d="M5 0l5 5-5 5-5-5z" fill="currentColor" />
      </svg>
      <span className="h-px w-24 bg-gradient-to-l from-transparent to-current" />
    </div>
  );
}

/** Tiêu đề thẻ: dòng chữ in hoa nhỏ vàng kim + tiêu đề có chân màu đỏ. */
export function SectionTitle({ kicker, title }: { kicker: string; title: React.ReactNode }) {
  return (
    <div className="mb-6 text-center">
      <p className="text-[0.7rem] font-semibold tracking-[0.3em] text-caramel uppercase">{kicker}</p>
      <h2 className="mt-1.5 font-display text-[1.6rem] leading-snug font-semibold text-cocoa">{title}</h2>
    </div>
  );
}
