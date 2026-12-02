/** Hoạ tiết dùng chung: huy hiệu chữ Thọ, đường phân cách, tiêu đề mục. Không chuyển động. */

/** Huy hiệu chữ Thọ (壽) trong hai vòng tròn vàng kim. */
export function ThoMedallion({ size = 96, className = "" }: { size?: number; className?: string }) {
  return (
    <div
      className={`relative grid place-items-center rounded-full ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="48" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="var(--gold)" strokeWidth="0.6" strokeDasharray="1.5 2.5" />
        <circle cx="50" cy="50" r="39" fill="var(--crimson-deep)" fillOpacity="0.35" stroke="var(--gold)" strokeWidth="1.2" />
      </svg>
      <span className="relative font-han leading-none text-gold" style={{ fontSize: size * 0.46 }}>
        壽
      </span>
    </div>
  );
}

/** Đường phân cách: hai đường vàng kim, giữa là hình thoi lồng. `tone` theo nền (giấy ngà / nền đỏ). */
export function Divider({ tone = "paper" }: { tone?: "paper" | "red" }) {
  const c = tone === "paper" ? "text-caramel" : "text-gold";
  return (
    <div className={`flex items-center justify-center gap-3 ${c}`} aria-hidden>
      <span className="h-px w-16 bg-current opacity-50" />
      <svg viewBox="0 0 28 14" className="h-3.5 w-7">
        <path d="M14 1l6 6-6 6-6-6z" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M14 4.5l2.5 2.5-2.5 2.5-2.5-2.5z" fill="currentColor" />
        <path d="M1 7h5M22 7h5" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span className="h-px w-16 bg-current opacity-50" />
    </div>
  );
}

/** Tiêu đề mục trên giấy ngà: dòng chữ in hoa nhỏ vàng kim + tiêu đề có chân màu đỏ. */
export function SectionTitle({ kicker, title }: { kicker: string; title: React.ReactNode }) {
  return (
    <div className="mb-7 text-center">
      <p className="text-xs font-semibold tracking-[0.35em] text-caramel uppercase">{kicker}</p>
      <h2 className="mt-2 font-display text-[1.75rem] leading-snug font-semibold text-cocoa">{title}</h2>
    </div>
  );
}
