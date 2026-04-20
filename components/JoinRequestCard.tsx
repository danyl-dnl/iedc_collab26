"use client";

import { useState, useCallback } from "react";

/*
  All positions derived directly from the SVG canvas (1113 × 609):

  Message box  → x=103.5  y=226.5  w=905   h=225
    left  = 103.5 / 1113 = 9.30%
    top   = 226.5 / 609  = 37.19%
    right = (1113-103.5-905) / 1113 = 9.40%
    height =       225   / 609  = 36.95%

  Send button  → x=831    y=517    w=177   h=54
    right = (1113-831-177) / 1113 = 9.43%
    top   =        517    / 609  = 84.89%

  "Message" label   → floats on top border of the message box
  Title ~ y=115     → top = 115 / 609 = 18.88%

  Dot grid TR       → approx x=775, y=28 in the 1113×609 canvas
    right =  (1113-775-90) / 1113 ≈ 22.2%   top = 28/609 ≈ 4.6%

  Close btn ×       → approx x=1050, y=28
    right = (1113-1050-40) / 1113 ≈ 2.1%    top = 28/609 ≈ 4.6%

  Dot grid BL       → approx x=65, y=510
    left = 65/1113 ≈ 5.8%   bottom = (609-510-60)/609 ≈ 6.4%
*/

export default function JoinRequestCard() {
  const [message, setMessage] = useState(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac urna posuere nam volutpat justo feugiat. Dolor quis dictum risus, aliquam accumsan, justo, egestas."
  );
  const [isSending, setIsSending] = useState(false);

  const handleSend = useCallback(async () => {
    if (isSending || !message.trim()) return;
    setIsSending(true);
    await new Promise((res) => setTimeout(res, 1200));
    setIsSending(false);
  }, [isSending, message]);

  return (
    /*
      h-screen (NOT min-h-screen) so percentage heights/tops are
      always relative to exactly 100vh → positions match the SVG canvas ratios.
    */
    <div
      className="relative w-full overflow-hidden bg-white"
      style={{ height: "100vh", fontFamily: "var(--font-nunito, 'Nunito', sans-serif)" }}
    >

      {/* ══ TOP-LEFT BLOBS (pinned to viewport corners) ══════════════ */}

      {/* Layer 1 – lighter, slightly offset behind */}
      <svg
        className="absolute top-0 left-0 pointer-events-none"
        style={{ width: "28vw", opacity: 0.5, transform: "translate(-4%, -8%)" }}
        viewBox="0 0 270 246" fill="none" aria-hidden="true"
      >
        <path
          d="M119.318 2.582C148.372 4.892 174.595 13.327 198.295 28.392C228.326 47.48 270.707 65.617 269.991 98.354C269.276 131.055 220.069 141.409 195.294 165.659C167.817 192.554 160.116 242.73 119.318 245.834C78.532 248.937 52.888 207.798 29.067 178.305C9.961 154.65 0.965 127.434 0.202 98.354C-0.585 68.375 -0.295 34.752 24.771 14.598C49.28 -5.108 86.353 -0.038 119.318 2.582Z"
          fill="#F9D0D5"
        />
      </svg>

      {/* Layer 2 – more opaque, on top */}
      <svg
        className="absolute top-0 left-0 pointer-events-none"
        style={{ width: "24vw" }}
        viewBox="0 0 270 246" fill="none" aria-hidden="true"
      >
        <path
          d="M119.318 2.582C148.372 4.892 174.595 13.327 198.295 28.392C228.326 47.48 270.707 65.617 269.991 98.354C269.276 131.055 220.069 141.409 195.294 165.659C167.817 192.554 160.116 242.73 119.318 245.834C78.532 248.937 52.888 207.798 29.067 178.305C9.961 154.65 0.965 127.434 0.202 98.354C-0.585 68.375 -0.295 34.752 24.771 14.598C49.28 -5.108 86.353 -0.038 119.318 2.582Z"
          fill="url(#blobTL)"
        />
        <defs>
          <linearGradient id="blobTL" x1="0" y1="123" x2="270" y2="123" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EFA0AC" /><stop offset="1" stopColor="#F4BFCA" />
          </linearGradient>
        </defs>
      </svg>

      {/* ══ BOTTOM-RIGHT BLOB ════════════════════════════════════════ */}
      <svg
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{ width: "13vw", transform: "translate(10%, 15%)" }}
        viewBox="0 0 257 271" fill="none" aria-hidden="true"
      >
        <path
          d="M23.26 109.719C28.94 75.67 3.98 29.717 31.34 10.549C58.64 -8.571 88.31 31.367 118.23 43.195C140.59 52.033 166.91 50.834 182.19 70.177C199.32 91.869 211.56 122.378 202.35 149.7C193.51 175.904 160.02 177.425 139.94 195.481C113.06 219.64 102.01 271.298 67.36 271.061C32.89 270.826 10.19 229.512 0.63 194.53C-7.26 165.654 18.25 139.718 23.26 109.719Z"
          fill="url(#blobBR)"
        />
        <defs>
          <linearGradient id="blobBR" x1="0" y1="135" x2="257" y2="135" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EFA0AC" /><stop offset="1" stopColor="#F4BFCA" />
          </linearGradient>
        </defs>
      </svg>

      {/* ══ CONTENT WRAPPER — centred, max-w matches SVG canvas ═══════
          absolute inset-0 stretches exactly to h-screen → all
          percentage tops/heights below are % of 100vh = perfectly
          proportional to the original 609px canvas height.
      ═══════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 mx-auto max-w-[1113px] pointer-events-none">

        {/* ── TOP-RIGHT DOT GRID (3 cols × 6 rows = 18 dots)
              Canvas: x≈775, y≈28 → right≈22.2%, top≈4.6%          ── */}
        <div
          className="absolute pointer-events-none"
          style={{ top: "4.6%", right: "22.2%" }}
          aria-hidden="true"
        >
          <div className="grid grid-cols-3 gap-[12px]">
            {[...Array(18)].map((_, i) => (
              <div key={i} style={{ width: 9, height: 9, background: "#D9A4A4", borderRadius: 1 }} />
            ))}
          </div>
        </div>

        {/* ── CLOSE (×) BUTTON
              Canvas: x≈1050, y≈28 → right≈5.7%, top≈4.6%          ── */}
        <button
          onClick={() => {}}
          aria-label="Close"
          className="absolute z-20 hover:opacity-60 active:scale-95 transition-all duration-150 pointer-events-auto"
          style={{ top: "4.6%", right: "5.7%" }}
        >
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path
              fillRule="evenodd" clipRule="evenodd"
              d="M20 21.7675L29.12 30.885L30.89 29.1175L21.77 20L30.89 10.885L29.12 9.115L20 18.2325L10.89 9.115L9.12 10.885L18.23 20L9.12 29.115L10.89 30.885L20 21.7675Z"
              fill="#9E0000"
            />
          </svg>
        </button>

        {/* ── BOTTOM-LEFT DOT GRID (3 cols × 3 rows = 9 dots)
              Canvas: x≈65, y≈510 → left≈5.8%, bottom≈(609-570)/609≈6.4% ── */}
        <div
          className="absolute pointer-events-none"
          style={{ bottom: "6.4%", left: "5.8%" }}
          aria-hidden="true"
        >
          <div className="grid grid-cols-3 gap-[12px]">
            {[...Array(9)].map((_, i) => (
              <div key={i} style={{ width: 9, height: 9, background: "#D9A4A4", borderRadius: 1 }} />
            ))}
          </div>
        </div>

        {/* ── TITLE
              Canvas: text centred, y≈115 → top=18.9%               ── */}
        <h1
          className="absolute inset-x-0 text-center font-bold text-[#9E0000] tracking-tight pointer-events-auto"
          style={{
            top: "18.9%",
            fontSize: "clamp(22px, 3.5vw, 45px)",
            lineHeight: 1.35,
          }}
        >
          Join Project Request
        </h1>

        {/* ── MESSAGE BOX
              Canvas: x=103.5 y=226.5 w=905 h=225
              left=9.3%  top=37.19%  right=9.4%  height=36.95%      ── */}
        <div
          className="absolute pointer-events-auto"
          style={{
            top: "37.19%",
            left: "9.3%",
            right: "9.4%",
            height: "36.95%",
          }}
        >
          {/* Floating "Message" label on top border */}
          <div className="relative w-full h-full">
            <div
              className="absolute z-10 bg-white px-3 select-none"
              style={{ top: -20, left: 20 }}
            >
              <span
                className="font-bold text-[#9E0000]"
                style={{ fontSize: "clamp(13px, 1.5vw, 21px)", lineHeight: "40px" }}
              >
                Message
              </span>
            </div>

            {/* Bordered container */}
            <div
              className="w-full h-full border border-[#9E0000] rounded-[10px] bg-white
                         transition-shadow duration-200
                         focus-within:shadow-[0_0_0_3px_rgba(158,0,0,0.07)]"
            >
              <div className="w-full h-full px-8 pt-6 pb-4">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  spellCheck={false}
                  className="w-full h-full bg-transparent outline-none resize-none text-[#9E0000]/70"
                  style={{ fontSize: "clamp(11px, 1.1vw, 16px)", lineHeight: "1.75" }}
                  aria-label="Join request message"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── SEND BUTTON
              Canvas: x=831 y=517 w=177 h=54
              right=9.43%   top=84.89%                               ── */}
        <button
          onClick={handleSend}
          disabled={isSending}
          aria-label="Send join request"
          className="absolute flex items-center justify-between gap-3
                     bg-[#9E0000] rounded-[10px] text-white font-bold select-none
                     hover:bg-[#800000] active:scale-[0.97]
                     disabled:opacity-70 disabled:cursor-not-allowed
                     transition-all duration-200 pointer-events-auto"
          style={{
            top: "84.89%",
            right: "9.43%",
            width: "clamp(110px, 15.9vw, 177px)",
            height: "clamp(36px, 8.87vh, 54px)",
            fontSize: "clamp(12px, 1.25vw, 19px)",
            paddingLeft: "clamp(12px, 1.6vw, 24px)",
            paddingRight: "clamp(12px, 1.6vw, 24px)",
            boxShadow: "inset 0px 4px 4px rgba(238,146,146,0.55)",
          }}
        >
          <span>{isSending ? "Sending…" : "Send"}</span>
          {isSending ? (
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
              <path d="M10 2a8 8 0 0 1 8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="16" viewBox="0 0 21 18" fill="none" aria-hidden="true">
              <path d="M0 18L21 9L0 0V7L15 9L0 11V18Z" fill="white" />
            </svg>
          )}
        </button>

      </div>
    </div>
  );
}
