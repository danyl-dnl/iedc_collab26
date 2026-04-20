"use client";

import { useState, useCallback } from "react";

/* ─────────────────────────────────────────────
   Primary brand colour (Figma: #9E0000)
   Used as Tailwind arbitrary values throughout.
───────────────────────────────────────────── */
const BRAND = "#9E0000";

/* ══════════════════════════════════════════════
   SVG icon sub-components
══════════════════════════════════════════════ */

/** Right-pointing filled arrow — from the Figma `send` icon path */
function SendArrowIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Normalized from Figma path at (957, 588): M959 609L980 600L959 591V598L974 600L959 602V609Z */}
      <path d="M2 21L23 12L2 3V10L17 12L2 14V21Z" fill="white" />
    </svg>
  );
}

/** × close icon — exact 40×40 polygon from the Figma `codicon:close` */
function CloseIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Normalized from Figma path at (1037, 28) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20 21.7675L29.12 30.885L30.89 29.1175L21.77 20L30.89 10.885L29.12 9.115L20 18.2325L10.89 9.115L9.12 10.885L18.23 20L9.12 29.115L10.89 30.885L20 21.7675Z"
        fill={BRAND}
      />
    </svg>
  );
}

/* ══════════════════════════════════════════════
   Floating-label field wrapper
   ─────────────────────────────────────────────
   Replicates the Figma "notched outline" pattern:
   • pt-[21px]  → reserves vertical space above the border
   • absolute label at top-0  → label centre sits exactly
     on the top border line of the inner box
   • white bg on label  → visually "cuts" the border
══════════════════════════════════════════════ */
interface FloatingLabelFieldProps {
  label: string;
  children: React.ReactNode;
  animationDelay?: string;
}

function FloatingLabelField({
  label,
  children,
  animationDelay = "0ms",
}: FloatingLabelFieldProps) {
  return (
    <div
      className="relative pt-[21px] animate-fade-in-up"
      style={{ animationDelay }}
    >
      {/* Label — floats in the notch above the border */}
      <div className="absolute top-0 left-5 bg-white z-10 px-3 select-none">
        <span className="text-[#9E0000] font-bold text-[31px] leading-[42px] tracking-tight">
          {label}
        </span>
      </div>

      {/* Bordered container — matches Figma "Rectangle 15 / 19" */}
      <div
        className="border border-[#9E0000] rounded-[10px] transition-shadow duration-200
                   focus-within:shadow-[0_0_0_3px_rgba(158,0,0,0.12)]"
      >
        {children}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   Main modal component
══════════════════════════════════════════════ */
export default function InviteToProjectModal() {
  const [projectName, setProjectName] = useState("");
  const [inviteMessage, setInviteMessage] = useState(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac urna posuere nam volutpat justo feugiat. Dolor quis dictum risus, aliquam accumsan, justo, egestas."
  );
  const [isSending, setIsSending] = useState(false);

  const handleSend = useCallback(async () => {
    if (isSending) return;
    setIsSending(true);
    // Simulate async action — replace with real API call
    await new Promise((res) => setTimeout(res, 1200));
    setIsSending(false);
    console.log("Invite sent:", { projectName, inviteMessage });
  }, [isSending, projectName, inviteMessage]);

  const handleClose = useCallback(() => {
    console.log("Modal closed");
  }, []);

  return (
    /*
     * Container: 1113 × 676 px — exact Figma canvas size.
     * overflow-hidden clips the decorative polygons that extend
     * beyond the canvas boundary.
     */
    <div className="relative w-full min-h-screen bg-white overflow-hidden">

      {/* ══ Decorative background polygons ══════════════════════
          Four translucent triangles:  2 × top-left, 2 × bottom-right.
          Paths are taken verbatim from the Figma SVG export.
      ══════════════════════════════════════════════════════════ */}
      {/* ══ Decorative background polygons ══════════════════════
          Separated into two SVGs to ensure they stay pinned to corners
          on any screen size.
      ══════════════════════════════════════════════════════════ */}
      
      {/* Top-left corner */}
      <svg
        className="absolute top-0 left-0 w-[300px] h-[300px] pointer-events-none animate-fade-in"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          opacity="0.5"
          d="M141.359 91.899L-12.6604 191.404L-12.6604 -7.60646L141.359 91.899Z"
          fill="#940202"
          fillOpacity="0.3"
        />
        <path
          opacity="0.5"
          d="M59.4224 -10.6411L187.093 -40.2613L143.06 90.2642L59.4224 -10.6411Z"
          fill="#940202"
          fillOpacity="0.2"
        />
      </svg>

      {/* Bottom-right corner */}
      <svg
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none animate-fade-in"
        viewBox="0 0 500 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          opacity="0.5"
          d="M568.81 161.689L782.94 484.753L338.159 473.168L568.81 161.689Z"
          fill={BRAND}
          fillOpacity="0.2"
        />
        <path
          opacity="0.5"
          d="M501.35 193.829L655.93 427.063L334.826 418.699L501.35 193.829Z"
          fill="#940202"
          fillOpacity="0.2"
        />
      </svg>

      {/* ══ Close (×) button ═══════════════════════════════════
          Figma position: left: 1037px, top: 28px (40 × 40 icon).
          → right: 1113 - 1037 - 40 = 36px  →  right-9 (2.25 rem = 36 px)
      ══════════════════════════════════════════════════════════ */}
      {/* Close (×) button — anchored to the far top-right of the screen */}
      <button
        onClick={handleClose}
        aria-label="Close modal"
        className="absolute top-[28px] right-9 z-20
                   hover:opacity-60 active:scale-90
                   transition-all duration-150
                   animate-fade-in delay-200"
      >
        <CloseIcon />
      </button>

      {/* ══ Content Wrapper — Centers the design while maintaining original sizes ══ */}
      <div className="absolute inset-0 mx-auto max-w-[1113px] h-full pointer-events-none">
        <div className="relative w-full h-full pointer-events-auto">
          
          {/* Title */}
          <h1
            className="absolute top-[68px] inset-x-0 text-center
                       font-bold text-[45px] leading-[61px] text-[#9E0000]
                       tracking-tight
                       animate-fade-in-up delay-100"
          >
            Invite To Project
          </h1>

          {/* Form fields */}
          <div className="absolute top-[183px] left-[104px] right-[104px] flex flex-col gap-8">
            <FloatingLabelField label="Project Name" animationDelay="200ms">
              <div className="h-[76px] flex items-center px-8">
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Enter Project title"
                  className="w-full bg-transparent outline-none
                             font-light text-[25px] leading-[34px]
                             text-[#9E0000]/70
                             placeholder:text-[#9E0000]/70
                             caret-[#9E0000]
                             transition-colors duration-150"
                  aria-label="Project name"
                />
              </div>
            </FloatingLabelField>

            <FloatingLabelField label="Invite Message" animationDelay="320ms">
              <div className="h-[177px] px-8 py-5">
                <textarea
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  className="w-full h-full bg-transparent outline-none
                             font-light text-[25px] leading-[34px]
                             text-[#9E0000]/70
                             resize-none
                             caret-[#9E0000]
                             transition-colors duration-150"
                  aria-label="Invite message"
                />
              </div>
            </FloatingLabelField>
          </div>

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={isSending}
            aria-label="Send invite"
            className="absolute bottom-12 right-[104px]
                       w-[177px] h-[54px]
                       flex items-center justify-center gap-3
                       bg-[#9E0000] border-2 border-[#9E0000] rounded-[10px]
                       text-white font-bold text-[23px] leading-[31px]
                       select-none
                       hover:bg-[#800000] hover:border-[#800000]
                       active:scale-[0.97]
                       disabled:opacity-70 disabled:cursor-not-allowed
                       transition-all duration-200
                       animate-slide-in-right delay-400"
            style={{ boxShadow: "inset 0px 4px 4px #EE9292" }}
          >
            {isSending ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
                  <path d="M10 2a8 8 0 0 1 8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                Sending…
              </span>
            ) : (
              <>
                Send
                <SendArrowIcon />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
