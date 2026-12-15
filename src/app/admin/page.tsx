import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Portfolio Admin | Intrio — Interior Design",
  description: "Manage Intrio interior design projects, galleries, and SEO metadata.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
