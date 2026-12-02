import { PARTY } from "@/lib/content";

const WEEK = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

/** Lịch tháng của ngày tiệc (tuần bắt đầu thứ Hai), ngày tiệc đánh dấu bằng ấn tròn đỏ son. */
export default function MonthCalendar() {
  const [y, m, d] = PARTY.start.split("T")[0].split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  // getUTCDay: 0 = CN → đổi về 0 = T2
  const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <div className="mx-auto w-full max-w-[340px] overflow-hidden border border-caramel/50 bg-[#fffdf7]">
      <div className="border-b border-caramel/50 bg-cocoa py-3.5 text-center font-display text-xl font-semibold tracking-wide text-gold-soft">
        Tháng {m} / {y}
      </div>
      <div className="grid grid-cols-7 gap-y-2 px-4 pt-4 pb-5 text-center">
        {WEEK.map((w) => (
          <div key={w} className={`pb-1 text-xs font-semibold ${w === "CN" ? "text-cocoa" : "text-ink/60"}`}>
            {w}
          </div>
        ))}
        {cells.map((day, i) =>
          day === d ? (
            <div key={i} className="relative mx-auto grid size-10 place-items-center" aria-label={`Ngày ${day} — ngày tiệc`}>
              <span className="absolute inset-0 rounded-full bg-cocoa ring-1 ring-caramel ring-offset-2 ring-offset-[#fffdf7]" aria-hidden />
              <span className="relative text-sm font-semibold text-paper">{day}</span>
            </div>
          ) : (
            <div key={i} className={`grid h-10 place-items-center text-sm ${day && i % 7 === 6 ? "text-cocoa" : "text-ink/80"}`}>
              {day ?? ""}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
