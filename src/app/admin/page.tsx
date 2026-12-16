import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Studio Admin | Eagle Interior Wala",
  description:
    "Manage Eagle Interior Wala projects, services, blogs, leads & SEO settings in MongoDB.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
