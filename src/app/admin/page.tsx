import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthModal } from "@/components/auth/AuthModal";
import { ProfileModal } from "@/components/auth/ProfileModal";
import { RequestToolModal } from "@/components/tools/RequestToolModal";
import { CommandPalette } from "@/components/common/CommandPalette";

export const metadata: Metadata = {
  title: "Admin Control Panel | ToolsGrove",
  description: "ToolsGrove Administrator Dashboard and Management.",
};

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <AdminDashboard />
      </main>
      <Footer />
      <AuthModal />
      <ProfileModal />
      <RequestToolModal />
      <CommandPalette />
    </div>
  );
}
