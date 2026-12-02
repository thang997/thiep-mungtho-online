"use client";

import { useEffect, useRef, useState } from "react";
import { timeAgo, type Wish } from "@/lib/guestbook";
import { useWishes } from "@/lib/useWishes";

const EVERY_MS = 3000; // bao lâu bay ra một lời chúc
const LIFE_MS = 8000; // bong bóng ngắn sống bao lâu (khớp animation .wish-float)

/** Lời chúc dài hiện đầy đủ nên cần lâu hơn để đọc, và lời chúc sau phải chờ lâu hơn kẻo đè lên. */
const lifeOf = (w: Wish) => Math.min(LIFE_MS + Math.max(0, w.message.length - 60) * 45, 20000);
const gapAfter = (w: Wish) => EVERY_MS + Math.min(Math.max(0, w.message.length - 60) * 20, 6000);

type Bubble = { id: number; wish: Wish; life: number };

/**
 * Lời chúc bay lên sát mép trái khung thiệp, luôn ở gần đáy màn hình, mờ dần — kiểu bình luận livestream.
 * Chạy vòng lặp hết danh sách; lời chúc vừa gửi bay ra ngay. Không chặn chạm/cuộn trang.
 */
export default function FloatingWishes() {
  const { wishes, latest } = useWishes();
  const [on, setOn] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const nextId = useRef(0);
  const cursor = useRef(0);
  const shownLatest = useRef<Wish | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const push = (wish: Wish) => {
    const id = nextId.current++;
    const life = lifeOf(wish);
    setBubbles((b) => [...b, { id, wish, life }]);
    setTimeout(() => setBubbles((b) => b.filter((x) => x.id !== id)), life);
  };

  // Vòng lặp: cứ EVERY_MS lại thả lời chúc kế tiếp
  useEffect(() => {
    if (!on || reduced || wishes.length === 0) return;
    // Lời chúc vừa gửi nằm ở đầu danh sách → quay về đầu để nó bay ra ngay
    if (latest && shownLatest.current !== latest) {
      shownLatest.current = latest;
      cursor.current = 0;
    }
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = wishes[cursor.current % wishes.length];
      push(w);
      cursor.current++;
      timer = setTimeout(tick, gapAfter(w));
    };
    tick();
    return () => clearTimeout(timer);
  }, [on, reduced, wishes, latest]);

  if (reduced || wishes.length === 0) return null;

  return (
    <>
      {/*
        Màn rộng (≥1100px): cột lời chúc nằm NGOÀI khung thiệp, sát mép trái khung (khung rộng 28rem, giữa màn).
        Điện thoại: không có chỗ ngoài khung → bong bóng nhỏ, trong hơn, chỉ bay thấp ở đáy màn hình.
      */}
      <div
        className="wish-lane pointer-events-none fixed bottom-20 left-3 z-30 h-44 w-[min(64vw,250px)] min-[1100px]:left-auto min-[1100px]:right-[calc(50%+15rem)] min-[1100px]:h-[60vh] min-[1100px]:w-[260px]"
        aria-hidden
      >
        {on &&
          bubbles.map((b) => (
            <div
              key={b.id}
              style={{ animationDuration: `${b.life}ms` }}
              className="wish-float absolute bottom-0 left-0 max-w-full border-l-2 border-caramel bg-paper/90 px-3 py-2 shadow-lg min-[1100px]:right-0 min-[1100px]:left-auto min-[1100px]:px-4 min-[1100px]:py-2.5"
            >
              <p className="flex items-baseline justify-between gap-2 text-xs">
                <span className="min-w-0 break-words font-display text-sm font-semibold text-cocoa">{b.wish.name}</span>
                <span className="shrink-0 text-[11px] text-ink/55">{timeAgo(b.wish.time)}</span>
              </p>
              <p className="mt-0.5 whitespace-pre-line break-words text-[13px] leading-snug text-ink/85">{b.wish.message}</p>
            </div>
          ))}
      </div>
      <button
        type="button"
        onClick={() => {
          setOn((v) => !v);
          setBubbles([]);
        }}
        aria-label={on ? "Tắt lời chúc bay" : "Bật lời chúc bay"}
        className={`btn fixed bottom-4 left-4 z-40 grid size-12 place-items-center rounded-full border border-gold bg-crimson-deep shadow-lg min-[1100px]:left-[calc(50%-14rem-4.5rem)] ${
          on ? "text-gold" : "text-gold/40"
        }`}
      >
        <svg viewBox="0 0 24 24" className="block size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
          <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth="2.6" />
          {!on && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </>
  );
}
