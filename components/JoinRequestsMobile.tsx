"use client";

import { useState } from "react";

/* ══════════════════════════════════════════
   BRAND COLOUR  #9E0000
   SCREEN SIZE   375 × 812 px  (iPhone-standard)
   Simplified version of the desktop Card for Mobile
══════════════════════════════════════════ */

const MOCK_REQUESTS = [
  { id: "1", name: "Alex Johnson", role: "Frontend Developer", time: "2h" },
  { id: "2", name: "Sarah Chen", role: "Product Designer", time: "5h" },
  { id: "3", name: "Marcus Thorne", role: "Backend Engineer", time: "1d" },
];

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-[100] h-[44px] bg-white flex items-center justify-between px-[32px]">
      <span className="text-[15px] text-black">9:41</span>
      <div className="flex items-center gap-[6px]">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path d="M1 10H2V12H1V10ZM5.5 7H6.5V12H5.5V7ZM10 4H11V12H10V4ZM14.5 1V12H15.5V1H14.5Z" fill="black"/></svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M8.5 2C6.5 2 4.6 2.7 3.1 4L2 2.9C3.8 1.4 6 0.5 8.5 0.5C11 0.5 13.2 1.4 15 2.9L13.9 4C12.4 2.7 10.5 2 8.5 2ZM8.5 5.5C7.5 5.5 6.4 5.9 5.6 6.5L4.5 5.4C5.6 4.5 7 4 8.5 4C10 4 11.4 4.5 12.5 5.4L11.4 6.5C10.6 5.9 9.5 5.5 8.5 5.5ZM8.5 9C8 9 7.4 9.2 7 9.5L8.5 11L10 9.5C9.6 9.2 9 9 8.5 9Z" fill="black"/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="2.5" stroke="black" strokeOpacity="0.35"/><rect x="2" y="2" width="19" height="8" rx="1.5" fill="black"/></svg>
      </div>
    </div>
  );
}

export default function JoinRequestsMobile() {
  return (
    <div
      className="relative overflow-hidden shadow-2xl font-sans"
      style={{
        width: "375px",
        height: "812px",
        borderRadius: "30px",
        background: "#F1F4F5",
      }}
    >
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 opacity-20">
          <svg width="150" height="200" viewBox="0 0 150 200" fill="none">
             <path d="M56 90.5L-22.75 141.162L-22.75 39.8375L56 90.5Z" fill="#9E0000" />
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10">
          <svg width="250" height="350" viewBox="0 0 250 350" fill="none">
            <path d="M224 356L297 468L146 464L224 356Z" fill="#9E0000" transform="translate(-80, -180)"/>
          </svg>
        </div>
      </div>

      <StatusBar />

      {/* Header Container */}
      <div className="absolute top-[44px] left-0 w-full h-[120px] bg-white flex flex-col items-center justify-center border-b border-[#9E0000]/10">
        <h1 className="text-[#9E0000] font-bold text-[28px]">Join Requests</h1>
        <p className="text-[#9E0000]/40 text-[14px]">Pending Approval</p>
      </div>

      {/* Scrollable Requests Area */}
      <div className="absolute top-[164px] left-0 w-full h-[580px] overflow-y-auto px-5 py-4 flex flex-col gap-4">
        {MOCK_REQUESTS.map((req, i) => (
          <div 
            key={req.id}
            className="bg-white p-4 rounded-[15px] border border-[#9E0000]/20 shadow-sm animate-fade-in-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-[#9E0000] text-[18px]">{req.name}</h3>
                <p className="text-[#9E0000]/50 text-[13px]">{req.role} • {req.time}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#9E0000]/5 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                   <path d="M1 7L5 11L13 3" stroke="#9E0000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2 rounded-[8px] bg-[#9E0000]/5 text-[#9E0000] font-bold text-[14px]">Decline</button>
              <button className="flex-1 py-2 rounded-[8px] bg-[#9E0000] text-white font-bold text-[14px]">Accept</button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Dummy */}
      <div className="absolute bottom-0 left-0 w-full h-[68px] bg-white border-t border-[#9E0000]/10 flex items-center justify-around px-8">
        <div className="w-8 h-8 rounded-full bg-[#9E0000]/10" />
        <div className="w-8 h-8 rounded-full bg-[#9E0000]" />
        <div className="w-8 h-8 rounded-full bg-[#9E0000]/10" />
      </div>

    </div>
  );
}
