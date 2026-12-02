"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { CELEBRATION } from "@/lib/content";
import { BTN_PRIMARY, BTN_SECONDARY } from "@/lib/ui";

/** Link chung của thiệp (bỏ ?k= tên khách) — để khách chia sẻ tiếp không mang tên mình theo. */
function publicUrl() {
  return `${window.location.origin}/`;
}

/** Nút chia sẻ thiệp (Zalo/Messenger qua menu chia sẻ của điện thoại) + mã QR để in / tải về. */
export default function Share() {
  const [qr, setQr] = useState("");
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!showQr || qr) return;
    QRCode.toDataURL(publicUrl(), {
      width: 720,
      margin: 2,
      color: { dark: "#8a1515", light: "#fbf4e4" },
    }).then(setQr);
  }, [showQr, qr]);

  useEffect(() => {
    if (!showQr) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowQr(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showQr]);

  const share = async () => {
    const url = publicUrl();
    const data = { title: CELEBRATION.shareTitle, text: CELEBRATION.metaTitle, url };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        // người dùng bấm huỷ → thôi
        return;
      }
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={share}
          className={`${BTN_PRIMARY} text-sm`}
        >
          {copied ? "Đã chép đường link" : "Chia sẻ thiệp"}
        </button>
        <button
          type="button"
          onClick={() => setShowQr(true)}
          className={`${BTN_SECONDARY} text-sm`}
        >
          Mã QR
        </button>
      </div>

      {showQr && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mã QR thiệp mời"
          className="fixed inset-0 z-50 flex items-center justify-center bg-crimson-deep/85 p-6"
          onClick={() => setShowQr(false)}
        >
          <div className="invite-card w-full max-w-xs px-6 py-9 text-center" onClick={(e) => e.stopPropagation()}>
            <p className="text-xs font-semibold tracking-[0.3em] text-caramel uppercase">Quét để mở thiệp</p>
            <p className="mt-2 font-display text-xl font-semibold text-cocoa">{CELEBRATION.shareTitle}</p>
            <div className="mx-auto mt-4 aspect-square w-full max-w-60 overflow-hidden border border-caramel/40 bg-paper">
              {qr ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qr} alt="Mã QR mở thiệp" className="h-full w-full" />
              ) : (
                <div className="grid h-full place-items-center text-sm text-ink/50">Đang tạo mã...</div>
              )}
            </div>
            <div className="relative mt-5 flex justify-center gap-2">
              <a
                href={qr || undefined}
                download="thiep-mung-tho-qr.png"
                className={`${BTN_PRIMARY} px-4 py-2.5 text-sm`}
              >
                Tải ảnh QR
              </a>
              <button
                type="button"
                onClick={() => setShowQr(false)}
                className={`${BTN_SECONDARY} px-4 py-2.5 text-sm`}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
