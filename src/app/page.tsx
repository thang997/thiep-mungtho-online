"use client";

import { useEffect, useRef, useState } from "react";
import Invitation from "@/components/Invitation";
import MusicToggle from "@/components/MusicToggle";
import { MUSIC } from "@/lib/content";

/** Sự kiện được trình duyệt tính là "người dùng đã thao tác" — chỉ sau đó mới cho phát nhạc. */
const UNLOCK_EVENTS = ["pointerup", "keydown", "click"] as const;

/**
 * Mở link là thấy tờ thiệp ngay (không có màn phong bì).
 * Nhạc nền: thử phát ngay; trình duyệt chặn thì phát ở lần chạm / bấm phím đầu tiên của khách.
 */
export default function Page() {
  const [hasMusic, setHasMusic] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio(MUSIC.src);
    a.loop = true;
    a.volume = 0.7;
    audio.current = a;

    const unlock = () => {
      a.play().catch(() => {});
    };
    const stopListening = () => UNLOCK_EVENTS.forEach((e) => window.removeEventListener(e, unlock));

    a.addEventListener("playing", () => {
      setHasMusic(true);
      setPlaying(true);
      stopListening();
    });
    a.addEventListener("pause", () => setPlaying(false));
    // Thiếu file nhạc → không hiện nút, thiệp vẫn chạy bình thường.
    a.addEventListener("error", () => {
      setHasMusic(false);
      stopListening();
    });

    UNLOCK_EVENTS.forEach((e) => window.addEventListener(e, unlock));
    a.play().catch(() => {});

    return () => {
      stopListening();
      a.pause();
      audio.current = null;
    };
  }, []);

  const toggleMusic = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  return (
    <>
      <Invitation />
      {hasMusic && <MusicToggle playing={playing} onToggle={toggleMusic} title={MUSIC.title} />}
    </>
  );
}
