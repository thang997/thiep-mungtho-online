"use client";

import Image from "next/image";
import { CELEBRATION, HERO_PHOTO, HONOREES, INVITE, PARTY, PHOTOS } from "@/lib/content";
import { guestLines, plainName, useGuestRaw } from "@/lib/guest";
import { calendarUrl, formatParty, mapEmbedUrl, mapsUrl } from "@/lib/party";
import Album from "./Album";
import Countdown from "./Countdown";
import FloatingWishes from "./FloatingWishes";
import MonthCalendar from "./MonthCalendar";
import { Divider, SectionTitle, ThoMedallion } from "./Ornaments";
import Reveal from "./Reveal";
import Rsvp from "./Rsvp";
import Share from "./Share";
import Wishes from "./Wishes";
import { BTN_PRIMARY, BTN_SECONDARY } from "@/lib/ui";

export default function Invitation() {
  const d = formatParty();
  const guestRaw = useGuestRaw();
  const guest = plainName(guestRaw);

  return (
    <main className="screen-enter lacquer min-h-dvh">
      <FloatingWishes />

      {/* ---------- Phần đầu trên nền đỏ ---------- */}
      <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 pt-12 pb-20 text-center">
        <div className="key-band absolute inset-x-0 top-5" aria-hidden />

        <ThoMedallion size={92} />
        <p className="mt-6 font-display text-[2rem] leading-tight font-semibold tracking-wide text-gold-soft uppercase">
          {CELEBRATION.kicker}
        </p>
        <div className="my-5">
          <Divider tone="red" />
        </div>
        {HONOREES.map((h) => (
          <h1 key={h.name} className="font-display text-[2rem] leading-snug font-medium text-paper">
            {h.name}
          </h1>
        ))}

        <div className="photo-frame mt-9 w-[min(74vw,300px)]">
          <Image
            src={HERO_PHOTO.src}
            alt={HERO_PHOTO.alt}
            width={HERO_PHOTO.w}
            height={HERO_PHOTO.h}
            priority
            sizes="300px"
            className="aspect-[3/4] h-auto w-full object-cover object-[50%_75%]"
          />
        </div>

        <p className="mt-9 text-sm font-semibold tracking-[0.35em] text-gold uppercase">{CELEBRATION.tagline}</p>

        <div className="absolute bottom-6 flex flex-col items-center gap-1 text-gold/70" aria-hidden>
          <span className="text-[0.7rem] tracking-[0.3em] uppercase">Kính mời xem tiếp</span>
          <svg viewBox="0 0 24 12" className="h-3 w-6" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M3 2l9 8 9-8" />
          </svg>
        </div>
      </section>

      {/* ---------- Tờ thiệp giấy ngà: toàn bộ nội dung từ lời mời trở xuống ---------- */}
      <div className="relative px-4 pt-4 pb-28">
        <div className="frame mx-auto max-w-md">
          <div className="flex flex-col gap-14 px-6 py-14">
            {/* ---------- Lời mời ---------- */}
            <Reveal as="section" className="text-center">
              <SectionTitle
                kicker={INVITE.greeting}
                title={
                  guest
                    ? guestLines(guestRaw).map((l, i) => (
                        <span key={i} className="block">
                          {l}
                        </span>
                      ))
                    : "Quý khách"
                }
              />
              <p className="-mt-3 mb-6 text-sm tracking-wide text-ink/60">tới dự lễ mừng thọ</p>
              <p className="text-[1.05rem] leading-loose text-ink/90">{INVITE.message}</p>
            </Reveal>

            <Divider />

            {/* ---------- Thời gian ---------- */}
            <Reveal as="section" className="text-center">
              <SectionTitle kicker="Thời gian" title={`${d.time} · ${d.weekday}`} />
              <div className="mx-auto flex w-fit items-center gap-5 border-y border-caramel/50 px-4 py-4">
                <span className="text-sm tracking-widest text-ink/70 uppercase">Tháng {d.month}</span>
                <span className="border-x border-caramel/50 px-6 font-display text-6xl font-semibold text-cocoa">
                  {d.day}
                </span>
                <span className="text-sm tracking-widest text-ink/70 uppercase">Năm {d.year}</span>
              </div>
              {PARTY.lunar && <p className="mt-3 text-sm text-ink/70 italic">({PARTY.lunar})</p>}
              <div className="mt-7">
                <MonthCalendar />
              </div>
              <div className="mt-7">
                <Countdown />
              </div>
              <a href={calendarUrl()} target="_blank" rel="noopener noreferrer" className={`${BTN_SECONDARY} mt-7 text-sm`}>
                Thêm vào lịch
              </a>
            </Reveal>

            <Divider />

            {/* ---------- Địa điểm ---------- */}
            <Reveal as="section" className="text-center">
              <SectionTitle kicker="Địa điểm" title={PARTY.venueName} />
              <p className="leading-relaxed text-ink/90">{PARTY.address}</p>
              {PARTY.landmark && <p className="mt-1 text-sm text-ink/60">({PARTY.landmark})</p>}
              <div className="mt-6 border border-caramel/50 bg-cream p-1">
                <iframe
                  src={mapEmbedUrl()}
                  title={`Bản đồ ${PARTY.venueName}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-60 w-full border-0"
                />
              </div>
              <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className={`${BTN_PRIMARY} mt-6`}>
                Chỉ đường
              </a>
            </Reveal>

            <Divider />

            {/* ---------- Album (ẩn nếu chưa có ảnh trong content.ts) ---------- */}
            {PHOTOS.length > 0 && (
              <>
                <section>
                  <Reveal>
                    <SectionTitle kicker="Kỷ niệm" title="Ảnh gia đình" />
                  </Reveal>
                  <Album photos={PHOTOS} />
                </section>

                <Divider />
              </>
            )}

            {/* ---------- Lời chúc ---------- */}
            <Reveal as="section">
              <SectionTitle kicker="Kính chúc" title={`Lời chúc đến ${CELEBRATION.toWhom}`} />
              <Wishes />
            </Reveal>

            <Divider />

            {/* ---------- Xác nhận tham dự ---------- */}
            <Reveal as="section">
              <SectionTitle kicker="Hồi âm" title="Xác nhận tham dự" />
              <Rsvp />
            </Reveal>

            <Divider />

            {/* ---------- Lời kết ---------- */}
            <Reveal as="section" className="text-center">
              <p className="font-display text-2xl font-medium text-balance text-cocoa">Rất hân hạnh được đón tiếp</p>
              <p className="mt-6 text-xs font-semibold tracking-[0.35em] text-caramel uppercase">{INVITE.signature}</p>
              <div className="mt-10">
                <Share />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}
