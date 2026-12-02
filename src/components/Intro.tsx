"use client";

import Image from "next/image";
import { useState } from "react";
import { CELEBRATION, HONOREES, INTRO_PHOTO } from "@/lib/content";
import { useGuestName } from "@/lib/guest";
import { Divider } from "./Ornaments";

type Props = {
  /** Gọi ngay lúc chạm — dùng để phát nhạc (trình duyệt chỉ cho phát trong lần chạm này). */
  onTap: () => void;
  /** Gọi khi animation mở thiệp xong — chuyển sang màn nội dung. */
  onDone: () => void;
};

const OPEN_MS = 1700;
const EXIT_MS = 800;

export default function Intro({ onTap, onDone }: Props) {
  const [open, setOpen] = useState(false);
  const [exiting, setExiting] = useState(false);
  const guest = useGuestName();

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    onTap();
    setTimeout(() => setExiting(true), OPEN_MS);
    setTimeout(onDone, OPEN_MS + EXIT_MS);
  };

  return (
    <main
      className={`lacquer fixed inset-0 flex flex-col items-center justify-center gap-10 px-6 ${exiting ? "screen-exit" : ""}`}
    >
      <header className="text-center">
        <p className="text-xs font-semibold tracking-[0.45em] text-gold uppercase">Thiệp mời</p>
        <p className="mt-2 font-display text-3xl font-semibold tracking-wide text-gold-soft uppercase">
          {CELEBRATION.kicker}
        </p>
        <div className="my-4">
          <Divider tone="red" />
        </div>
        {HONOREES.map((h) => (
          <h1 key={h.name} className="font-display text-[1.9rem] leading-snug font-medium text-paper">
            {h.name}
          </h1>
        ))}
        {guest && (
          <p className="mt-6 text-paper/75">
            Kính gửi <span className="font-display text-xl font-semibold text-gold-soft">{guest}</span>
          </p>
        )}
      </header>

      <button
        type="button"
        onClick={handleOpen}
        aria-label="Mở thiệp"
        className={`envelope cursor-pointer ${open ? "is-open" : ""}`}
      >
        <span className="env-back" />
        <span className="env-card overflow-hidden">
          <Image
            src={INTRO_PHOTO.src}
            alt={INTRO_PHOTO.alt}
            width={INTRO_PHOTO.w}
            height={INTRO_PHOTO.h}
            priority
            sizes="300px"
            className="h-full w-full object-cover object-[50%_60%]"
          />
        </span>
        <span className="env-front" />
        <span className="env-flap" />
        {/* Ấn triện chữ Thọ */}
        <span className="env-seal grid size-16 place-items-center rounded-full bg-gold font-han text-3xl text-crimson-deep shadow-lg ring-1 ring-gold-soft ring-offset-2 ring-offset-gold">
          壽
        </span>
      </button>

      <p
        className={`text-xs tracking-[0.3em] text-gold/80 uppercase transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
      >
        Chạm vào thiệp để mở
      </p>
    </main>
  );
}
