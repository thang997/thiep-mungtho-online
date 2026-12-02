"use client";

import { CELEBRATION, HONOREES, INVITE, PARTY, PHOTOS } from "@/lib/content";
import { guestLines, plainName, useGuestRaw } from "@/lib/guest";
import { calendarUrl, formatParty, mapEmbedUrl, mapsUrl } from "@/lib/party";
import { BTN_PRIMARY, BTN_SECONDARY } from "@/lib/ui";
import Album from "./Album";
import Countdown from "./Countdown";
import FloatingWishes from "./FloatingWishes";
import MonthCalendar from "./MonthCalendar";
import { Divider, SectionTitle, ThoMedallion } from "./Ornaments";
import Reveal from "./Reveal";
import Rsvp from "./Rsvp";
import Share from "./Share";
import Wishes from "./Wishes";

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

/** Nút nhỏ trên tờ thiệp chính — đủ để hai nút nằm cạnh nhau trên điện thoại. */
const CARD_BTN = "!gap-1.5 !px-3 !py-2 !text-[0.75rem]";

/** "15:00" → "15 giờ", "15:30" → "15 giờ 30". */
function spokenTime(t: string) {
  const [h, m] = t.split(":");
  return `${Number(h)} giờ${m !== "00" ? ` ${m}` : ""}`;
}

export default function Invitation() {
  const d = formatParty();
  const guestRaw = useGuestRaw();
  const guest = plainName(guestRaw);

  return (
    <main className="screen-enter min-h-dvh px-3 pt-6 pb-28">
      <FloatingWishes />

      <div className="mx-auto flex max-w-md flex-col gap-6">
        {/* ================= Tờ thiệp chính ================= */}
        <article className="invite-card px-6 pt-12 pb-14 text-center">
          <p className="text-[0.7rem] font-semibold tracking-[0.35em] text-caramel uppercase">Thiệp mời</p>

          <ThoMedallion className="mx-auto mt-5" />

          <h1 className="mt-6 font-display text-[2.5rem] leading-none font-semibold text-cocoa">{CELEBRATION.kicker}</h1>
          <p className="mt-3 font-display text-[1.05rem] text-caramel italic">{CELEBRATION.blessing}</p>

          <Divider className="mt-4" />

          <p className="mt-5 text-sm text-ink/80">{INVITE.greeting}</p>
          <p className="mt-1 text-[1.05rem] leading-snug font-semibold text-cocoa">
            {guest
              ? guestLines(guestRaw).map((l, i) => (
                  <span key={i} className="block">
                    {l}
                  </span>
                ))
              : INVITE.defaultGuest}
          </p>
          <p className="mt-1 text-sm text-ink/80">{INVITE.occasion}</p>

          <div className="mt-5 space-y-0.5">
            {HONOREES.map((h) => (
              <h2 key={h.name} className="font-display text-[1.65rem] leading-snug font-semibold text-cocoa">
                {h.name}
              </h2>
            ))}
          </div>
          {CELEBRATION.tagline && (
            <p className="mt-1.5 font-display text-[1.05rem] text-ink/80 italic">{CELEBRATION.tagline}</p>
          )}

          {/* Bảng thời gian | địa điểm */}
          <div className="mt-7 grid grid-cols-2 border-y border-sand text-center">
            <div className="border-r border-sand px-2 py-4">
              <p className="text-[0.65rem] font-semibold tracking-[0.25em] text-caramel uppercase">Thời gian</p>
              <p className="mt-1.5 text-sm font-semibold whitespace-nowrap text-ink">
                {spokenTime(d.time)}, {d.weekday}
              </p>
              <p className="text-[0.8rem] text-ink/85">
                Ngày {d.day}/{d.month}/{d.year}
              </p>
              {PARTY.lunar && <p className="mt-0.5 text-xs text-ink/70 italic">({PARTY.lunar})</p>}
            </div>
            <div className="px-2 py-4">
              <p className="text-[0.65rem] font-semibold tracking-[0.25em] text-caramel uppercase">Địa điểm</p>
              <p className="mt-1.5 text-sm font-semibold text-ink">{PARTY.venueName}</p>
              <p className="text-[0.8rem] leading-snug text-ink/85">{PARTY.address}</p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink/80 italic">{INVITE.closing}</p>

          {INVITE.host ? (
            <>
              <p className="mt-6 text-[0.65rem] font-semibold tracking-[0.3em] text-caramel uppercase">
                Thay mặt gia đình kính mời
              </p>
              <p className="mt-1 font-display text-lg text-cocoa italic">{INVITE.host}</p>
            </>
          ) : (
            <p className="mt-6 font-display text-lg text-cocoa italic">{INVITE.signature}</p>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className={`${BTN_PRIMARY} ${CARD_BTN}`}>
              <PinIcon /> Xem đường đi
            </a>
            {INVITE.phone ? (
              <a href={`tel:${INVITE.phone.replace(/\s/g, "")}`} className={`${BTN_SECONDARY} ${CARD_BTN}`}>
                <PhoneIcon /> Gọi xác nhận: {INVITE.phone}
              </a>
            ) : (
              <a href="#xac-nhan" className={`${BTN_SECONDARY} ${CARD_BTN}`}>
                Xác nhận tham dự
              </a>
            )}
          </div>
        </article>

        {/* ================= Các thẻ bên dưới ================= */}
        {PHOTOS.length > 0 && (
          <Reveal as="section" className="card px-5 py-9">
            <SectionTitle kicker="Kỷ niệm" title="Ảnh gia đình" />
            <Album photos={PHOTOS} />
          </Reveal>
        )}

        <Reveal as="section" className="card px-5 py-9 text-center">
          <SectionTitle kicker="Thời gian" title={`${spokenTime(d.time)}, ${d.weekday}`} />
          <MonthCalendar />
          <div className="mt-6">
            <Countdown />
          </div>
          <a href={calendarUrl()} target="_blank" rel="noopener noreferrer" className={`${BTN_SECONDARY} mt-6`}>
            Thêm vào lịch
          </a>
        </Reveal>

        <Reveal as="section" className="card px-5 py-9 text-center">
          <SectionTitle kicker="Địa điểm" title={PARTY.venueName} />
          <p className="leading-relaxed text-ink/90">{PARTY.address}</p>
          {PARTY.landmark && <p className="mt-1 text-sm text-ink/60">({PARTY.landmark})</p>}
          <div className="mt-5 border border-sand bg-cream p-1">
            <iframe
              src={mapEmbedUrl()}
              title={`Bản đồ ${PARTY.venueName}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-60 w-full border-0"
            />
          </div>
          <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className={`${BTN_PRIMARY} mt-5`}>
            <PinIcon /> Xem đường đi
          </a>
        </Reveal>

        <Reveal as="section" className="card px-5 py-9">
          <SectionTitle kicker="Kính chúc" title={`Lời chúc đến ${CELEBRATION.toWhom}`} />
          <Wishes />
        </Reveal>

        <Reveal as="section" className="card px-5 py-9">
          <div id="xac-nhan" className="scroll-mt-10" />
          <SectionTitle kicker="Hồi âm" title="Xác nhận tham dự" />
          <Rsvp />
        </Reveal>

        <Reveal as="section" className="card px-5 py-9 text-center">
          <p className="font-display text-xl font-medium text-balance text-cocoa">Rất hân hạnh được đón tiếp</p>
          <Divider className="mt-4" />
          <div className="mt-6">
            <Share />
          </div>
        </Reveal>
      </div>
    </main>
  );
}
