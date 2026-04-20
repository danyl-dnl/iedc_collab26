"use client";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#9E0000] text-white px-8 py-4 flex items-center justify-between shadow-lg sticky top-0 z-[100]">
      <div className="flex items-center gap-4">
        <button className="text-2xl hover:opacity-70 transition-opacity">☰</button>
        <h1 className="text-2xl font-bold tracking-tight">IEDC COLLAB</h1>
      </div>
      <div className="flex gap-6 items-center">
        <span className="hidden md:inline font-medium opacity-80 hover:opacity-100 cursor-pointer">Projects</span>
        <span className="hidden md:inline font-medium opacity-80 hover:opacity-100 cursor-pointer">Centers</span>
        <div className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center font-bold">
          JD
        </div>
      </div>
    </nav>
  );
}
