"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { FxButton } from "@/components/ui/FxButton";
import { Reveal } from "@/components/ui/Reveal";

const showcaseSlides = [
  "/images/slider/1.webp",
  "/images/slider-wide/2.webp",
  "/images/projects-wide/2.webp",
];

const DEMO_EMAIL = "admin@intrio.com";
const DEMO_PASSWORD = "Intrio@2026";

export function LoginView() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((res) => {
        if (active && res.ok) {
          router.replace("/admin");
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % showcaseSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError(null);
  };

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[var(--bg-default)]">
      {/* Left Architectural Showcase Panel */}
      <section className="lg:col-span-7 relative min-h-[340px] lg:min-h-screen bg-[var(--bg-dark-1)] text-light overflow-hidden flex flex-col justify-between p-8 md:p-12 lg:p-16">
        <AnimatePresence mode="wait">
          <motion.img
            key={showcaseSlides[slideIdx]}
            src={showcaseSlides[slideIdx]}
            alt="Eagle Interior Wala architectural interior"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        </AnimatePresence>

        <div className="sw-overlay opacity-70" />
        <div className="gradient-edge-bottom h-1/2" />

        {/* Top Brand Row */}
        <div className="relative z-[2] flex items-center justify-between gap-4">
          <Link href="/" className="inline-block">
            <Image
              src="/images/logo-white.webp"
              alt="Eagle Interior Wala"
              width={140}
              height={38}
              className="w-[140px] h-auto"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] uppercase tracking-wider text-white/80 hover:text-white no-underline transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Site</span>
          </Link>
        </div>

        {/* Center / Bottom Editorial Copy */}
        <div className="relative z-[2] mt-12 lg:mt-0">
          <Reveal variant="fadeInUp">
            <div className="subtitle text-white/90">Studio Management Portal</div>
          </Reveal>
          <Reveal variant="fadeInLeft" delay={0.15}>
            <h1 className="text-[40px] sm:text-[56px] xl:text-[72px] leading-[0.92] text-white mb-6">
              Curate Spaces
              <br />
              With Precision
            </h1>
          </Reveal>
          <Reveal variant="fadeInUp" delay={0.3}>
            <p className="max-w-lg text-white/80 mb-10">
              Manage Eagle Interior Wala&apos;s Thane &amp; Bhiwandi projects, services, showcase
              galleries, and SEO metadata directly in MongoDB.
            </p>
          </Reveal>

          {/* Architectural Specs Strip */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-6 max-w-xl">
            <div>
              <div className="text-[12px] uppercase tracking-wider text-white/55">
                Auth Layer
              </div>
              <div className="text-[15px] font-medium text-white">HTTP-Only JWT</div>
            </div>
            <div>
              <div className="text-[12px] uppercase tracking-wider text-white/55">
                Database
              </div>
              <div className="text-[15px] font-medium text-white">MongoDB + Mongoose</div>
            </div>
            <div>
              <div className="text-[12px] uppercase tracking-wider text-white/55">
                Image Storage
              </div>
              <div className="text-[15px] font-medium text-white">Local /uploads (R2 Ready)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Right Login Desk */}
      <section className="lg:col-span-5 flex items-center justify-center p-6 sm:p-10 md:p-14 lg:p-16 bg-[var(--bg-default)]">
        <div className="w-full max-w-[460px]">
          <Reveal variant="fadeInUp">
            <div className="subtitle">Authorized Access</div>
            <h2 className="mb-2">Admin Sign In</h2>
            <p className="mb-8 text-[15px]">
              Enter your studio credentials to open the Eagle Interior Wala portfolio manager.
            </p>
          </Reveal>

          <Reveal variant="fadeInUp" delay={0.15}>
            <div className="bg-[var(--bg-light)] border border-black/10 p-7 sm:p-9">
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-[13px] uppercase tracking-wider font-medium text-[var(--heading-font-color)] mb-2"
                  >
                    Studio Email
                  </label>
                  <div className="relative">
                    <Mail className="h-4 w-4 text-[var(--primary-color)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="admin-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@intrio.com"
                      autoComplete="email"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-[var(--bg-default)]/55 border border-black/15 text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-[13px] uppercase tracking-wider font-medium text-[var(--heading-font-color)] mb-2"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="h-4 w-4 text-[var(--primary-color)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••"
                      autoComplete="current-password"
                      required
                      className="w-full pl-10 pr-11 py-3 bg-[var(--bg-default)]/55 border border-black/15 text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)] focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--body-font-color)] hover:text-[var(--heading-font-color)] cursor-pointer bg-transparent border-0 p-1"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="px-4 py-3 bg-red-950/5 border-l-2 border-red-700 text-red-800 text-[14px] leading-snug"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <FxButton
                  type="submit"
                  label={submitting ? "Signing In..." : "Enter Studio"}
                  arrow
                  disabled={submitting}
                  className="w-full py-2.5"
                />
              </form>

              {/* Seeded Admin Credentials Box */}
              <div className="mt-7 pt-6 border-t border-black/10">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-wider font-semibold text-[var(--primary-color)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Seeded Studio Access
                  </span>
                  <button
                    type="button"
                    onClick={fillDemo}
                    className="text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)] hover:text-[var(--primary-color)] underline cursor-pointer bg-transparent border-0 p-0"
                  >
                    Auto-fill
                  </button>
                </div>
                <div className="text-[13px] leading-relaxed text-[var(--body-font-color)]">
                  <div>
                    Email:{" "}
                    <code className="text-[var(--heading-font-color)] font-semibold">
                      {DEMO_EMAIL}
                    </code>
                  </div>
                  <div>
                    Password:{" "}
                    <code className="text-[var(--heading-font-color)] font-semibold">
                      {DEMO_PASSWORD}
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
