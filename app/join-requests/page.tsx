"use client";

import JoinRequestCard from "@/components/JoinRequestCard";
import JoinRequestsMobile from "@/components/JoinRequestsMobile";

export default function JoinRequestsPage() {
  return (
    <main className="min-h-screen">
      {/* Desktop view */}
      <div className="hidden lg:block">
        <JoinRequestCard />
      </div>

      {/* Mobile view */}
      <div className="lg:hidden min-h-screen flex items-center justify-center py-10 bg-[#0d0d0d]">
        <JoinRequestsMobile />
      </div>
    </main>
  );
}
