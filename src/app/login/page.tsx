import type { Metadata } from "next";
import { LoginView } from "@/components/admin/LoginView";

export const metadata: Metadata = {
  title: "Admin Login | Intrio — Interior Design",
  description: "Sign in to manage Intrio Studio interior design projects.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginView />;
}
