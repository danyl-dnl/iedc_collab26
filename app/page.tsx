import InviteToProjectModal from "@/components/InviteToProjectModal";
import InviteToProjectMobile from "@/components/InviteToProjectMobile";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0d0d]">
      {/* Desktop view (Full screen) */}
      <div className="hidden lg:block">
        <InviteToProjectModal />
      </div>

      {/* Mobile preview view (Centered phone frame) */}
      <div className="lg:hidden min-h-screen flex items-center justify-center py-10">
        <InviteToProjectMobile />
      </div>
    </main>
  );
}
