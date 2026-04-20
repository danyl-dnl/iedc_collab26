"use client";

import { useState, useCallback } from "react";

/* ══════════════════════════════════════════
   BRAND COLOUR  #9E0000
   SCREEN SIZE   375 × 812 px  (iPhone-standard)
══════════════════════════════════════════ */

/* ─────────── Send Arrow Icon ─────────── */
function SendArrowIcon() {
  return (
    <svg
      width="24"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 18L23.575 9L0 0V7L16.839 9L0 11V18Z"
        fill="white"
      />
    </svg>
  );
}

/* ─────────── Spinner Icon ─────────── */
function SpinnerIcon() {
  return (
    <svg
      className="anim-spin"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="10" cy="10" r="8"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="2.5"
      />
      <path
        d="M10 2a8 8 0 0 1 8 8"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ─────────── Phone Status Bar ─────────── */
function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-[100] h-[44px] bg-white flex items-center justify-between px-[32px]">
      <span
        className="text-[15px] text-black leading-[18px]"
        style={{ fontFamily: "var(--font-roboto, 'Roboto', sans-serif)", fontWeight: 400 }}
      >
        9:41
      </span>
      <div className="flex items-center gap-[6px]">
        {/* Cellular */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
           <path d="M1 10H2V12H1V10ZM5.5 7H6.5V12H5.5V7ZM10 4H11V12H10V4ZM14.5 1V12H15.5V1H14.5Z" fill="black"/>
        </svg>
        {/* WiFi */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <path fillRule="evenodd" clipRule="evenodd" d="M8.5 2C6.5 2 4.6 2.7 3.1 4L2 2.9C3.8 1.4 6 0.5 8.5 0.5C11 0.5 13.2 1.4 15 2.9L13.9 4C12.4 2.7 10.5 2 8.5 2ZM8.5 5.5C7.5 5.5 6.4 5.9 5.6 6.5L4.5 5.4C5.6 4.5 7 4 8.5 4C10 4 11.4 4.5 12.5 5.4L11.4 6.5C10.6 5.9 9.5 5.5 8.5 5.5ZM8.5 9C8 9 7.4 9.2 7 9.5L8.5 11L10 9.5C9.6 9.2 9 9 8.5 9Z" fill="black"/>
        </svg>
        {/* Battery */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="22" height="11" rx="2.5" stroke="black" strokeOpacity="0.35"/>
          <path d="M23 4V8C23.8 7.6 24.3 6.8 24.3 6C24.3 5.2 23.8 4.4 23 4Z" fill="black" fillOpacity="0.4"/>
          <rect x="2" y="2" width="19" height="8" rx="1.5" fill="black"/>
        </svg>
      </div>
    </div>
  );
}

export default function InviteToProjectMobile() {
  const [projectName, setProjectName] = useState("");
  const [inviteMessage, setInviteMessage] = useState(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac urna posuere nam volutpat justo feugiat. Dolor quis dictum risus, aliquam accumsan, justo, egestas."
  );
  const [isSending, setIsSending] = useState(false);

  const handleSend = useCallback(async () => {
    if (isSending) return;
    setIsSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSending(false);
  }, [isSending]);

  const handleClose = useCallback(() => {
    console.log("Mobile view closed");
  }, []);

  return (
    <div
      className="relative overflow-hidden shadow-2xl"
      style={{
        width: "375px",
        height: "812px",
        borderRadius: "30px",
        background: "#F1F4F5",
      }}
    >
      {/* ── Background Decorative Layer ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Top-left subtle triangle */}
        <div className="absolute top-0 left-0 opacity-40">
          <svg width="150" height="200" viewBox="0 0 150 200" fill="none">
             <path d="M56 90.5L-22.75 141.162L-22.75 39.8375L56 90.5Z" fill="#940202" fillOpacity="0.1"/>
             <path d="M13.9288 38.4227L79.0239 23.3203L56.573 89.8709L13.9288 38.4227Z" fill="#940202" fillOpacity="0.08"/>
          </svg>
        </div>

        {/* Bottom-right sharp triangle */}
        <div className="absolute bottom-0 right-0 opacity-60">
          <svg width="250" height="350" viewBox="0 0 250 350" fill="none">
            <path d="M224.946 356.555L297.436 468.003L146.862 464.007L224.946 356.555Z" fill="#940202" fillOpacity="0.15" transform="translate(-80, -180)"/>
            <path d="M256.584 341.196L356.992 495.57L148.425 490.034L256.584 341.196Z" fill="#9E0000" fillOpacity="0.1" transform="translate(-80, -180)"/>
          </svg>
        </div>

        {/* Top Right Dot Grid (3 cols x 6 rows) */}
        <div className="absolute" style={{ top: "13px", left: "279px" }}>
          <svg width="31" height="67" viewBox="0 0 31 67" fill="none">
            {[0, 12, 24, 36, 48, 60].flatMap((y) =>
              [0, 12.06, 24.13].map((x) => (
                <rect key={`tr-${x}-${y}`} x={x} y={y} width="6.03" height="6.03" rx="0.5" fill="#EACCCC" />
              ))
            )}
          </svg>
        </div>

        {/* Bottom Left Dot Grid (4 cols x 3 rows) */}
        <div className="absolute" style={{ top: "485px", left: "2px" }}>
          <svg width="42" height="30" viewBox="0 0 42 30" fill="none">
            {[0, 11.38, 22.76].flatMap((y) =>
              [0, 11, 22, 33].map((x) => (
                <rect key={`bl-${x}-${y}`} x={x} y={y} width="5.69" height="5.69" rx="0.5" fill="#D9A4A4" />
              ))
            )}
          </svg>
        </div>
      </div>

      {/* ── Content Area Wrapper (Curved Background) ── */}
      <div 
        className="absolute z-1 bg-white shadow-sm"
        style={{
          left: 0,
          top: "43px",
          width: "375px",
          height: "457px",
        }}
      />
      <div 
        className="absolute z-1"
        style={{
          left: "-15px",
          top: "424px",
          width: "406px",
          height: "152px",
          borderRadius: "100%",
          background: "white",
        }}
      />

      <StatusBar />

      {/* Close Button */}
      <button 
        onClick={handleClose}
        className="absolute z-50 hover:opacity-70 active:scale-95 transition-all"
        style={{ top: "72px", left: "336px", width: "32px", height: "30px" }}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="mx-auto mt-1">
          <path
            d="M1 1L17 17M17 1L1 17"
            stroke="#9E0000"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {/* Title (Properly Centered) */}
      <div className="absolute z-10 w-full top-[102px] flex justify-center px-[32px] anim-fade-slide-up">
        <h1 
          className="text-center font-bold text-[#9E0000] text-[31px] leading-[42px]"
          style={{ fontFamily: "var(--font-nunito, 'Nunito', sans-serif)" }}
        >
          Invite To Project
        </h1>
      </div>

      {/* Form Fields Section */}
      <div className="absolute z-20 w-full px-[26px] top-[167px] space-y-[31px]">
        {/* Project Name Field */}
        <div className="relative anim-fade-slide-up delay-100">
          <div className="absolute -top-[14px] left-[24px] z-30 bg-white px-2">
            <span 
              className="text-[#9E0000] text-[21px] font-bold leading-none"
              style={{ fontFamily: "var(--font-nunito, 'Nunito', sans-serif)" }}
            >
              Project Name
            </span>
          </div>
          <div className="w-full h-[50px] border border-[#9E0000] rounded-[10.5px] bg-white flex items-center px-[18px]">
            <input 
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Enter Project title"
              className="w-full bg-transparent outline-none text-[16px] text-[#9E0000]/80 placeholder:text-[#9E0000]/30"
              style={{ fontFamily: "var(--font-nunito, 'Nunito', sans-serif)", fontWeight: 400 }}
            />
          </div>
        </div>

        {/* Invite Message Field */}
        <div className="relative anim-fade-slide-up delay-200">
          <div className="absolute -top-[14px] left-[20px] z-30 bg-white px-2">
            <span 
              className="text-[#9E0000] text-[21px] font-bold leading-none"
              style={{ fontFamily: "var(--font-nunito, 'Nunito', sans-serif)" }}
            >
              Invite Message
            </span>
          </div>
          <div className="w-full h-[169px] border border-[#9E0000] rounded-[10.5px] bg-white px-[18px] py-[22px]">
            <textarea 
              value={inviteMessage}
              onChange={(e) => setInviteMessage(e.target.value)}
              className="w-full h-full bg-transparent outline-none resize-none text-[15px] text-[#9E0000]/70 leading-[1.5]"
              style={{ fontFamily: "var(--font-nunito, 'Nunito', sans-serif)", fontWeight: 400 }}
            />
          </div>
        </div>
      </div>

      {/* Send Button */}
      <button
        onClick={handleSend}
        disabled={isSending}
        className="absolute z-40 bg-[#9E0000] text-white rounded-[10.5px] flex items-center justify-center gap-4 anim-fade-slide-up delay-300 active:scale-95 transition-all"
        style={{
          left: "193px",
          top: "449px",
          width: "165.18px",
          height: "54px",
          boxShadow: `
            0px 8px 15px rgba(158, 0, 0, 0.3),
            inset 0px 4px 4px rgba(255, 255, 255, 0.3)
          `,
          fontFamily: "var(--font-nunito, 'Nunito', sans-serif)",
        }}
      >
        {isSending ? (
          <SpinnerIcon />
        ) : (
          <>
            <span className="text-[24px] font-bold">Send</span>
            <SendArrowIcon />
          </>
        )}
      </button>

      <style>{`
        input::placeholder,
        textarea::placeholder {
          color: rgba(158, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}
