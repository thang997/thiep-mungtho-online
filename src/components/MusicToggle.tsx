"use client";

type Props = { playing: boolean; onToggle: () => void; title: string };

/** Nút bật/tắt nhạc cố định ở góc phải: nền đỏ thẫm, viền và biểu tượng vàng kim. */
export default function MusicToggle({ playing, onToggle, title }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? `Tắt nhạc (${title})` : `Bật nhạc (${title})`}
      title={title}
      className="btn fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full border border-gold bg-crimson-deep text-gold shadow-lg min-[1100px]:right-[calc(50%-14rem-4.5rem)]"
    >
      <svg viewBox="0 0 24 24" className="block size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
        {!playing && <path d="M3 3l18 18" />}
      </svg>
    </button>
  );
}
