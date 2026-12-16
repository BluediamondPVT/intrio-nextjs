import type { Metadata } from "next";
import { LoginView } from "@/components/admin/LoginView";

export const metadata: Metadata = {
  title: "Admin Login | Eagle Interior Wala",
  description:
    "Sign in to manage Eagle Interior Wala projects, services, blogs & leads.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginView />;
}
