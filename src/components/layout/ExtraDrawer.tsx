"use client";

import Lenis from "lenis";
import { Check, Clock, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { defaultProjects, type ProjectItem } from "@/data/projects";
import { homeServices } from "@/data/services";
import {
  defaultStudioSettings,
  type StudioSettingsData,
} from "@/data/settings";

interface ExtraDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  settings?: StudioSettingsData;
}

const drawerServices = [
  ...homeServices.map((s) => ({
    title: s.title,
    href: `/services/${s.slug}`,
  })),
  {
    title: "Interior Cost Calculator",
    href: "/cost-calculator",
  },
  {
    title: "2026 Studio Lookbook PDF",
    href: "/brochure",
  },
];

export function ExtraDrawer({
  isOpen,
  onClose,
  settings = defaultStudioSettings,
}: ExtraDrawerProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<ProjectItem[]>(defaultProjects);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { projects?: ProjectItem[] } | null) => {
        if (active && data?.projects?.length) {
          setProjects(data.projects);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen]);

  const drawerProjects = projects.filter((p) => p.published).slice(0, 4);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const modalLenis = new Lenis({
      wrapper: el,
      content: el,
      autoRaf: true,
    });

    return () => {
      modalLenis.destroy();
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[1001] bg-black/40 transition-opacity"
          aria-hidden="true"
        />
      )}

      <aside
        id="extra-wrap"
        className={`fixed top-0 z-[1002] h-full w-full max-w-[500px] overflow-hidden bg-[rgba(52,36,28,0.85)] backdrop-blur-[10px] text-light transition-all duration-500 ${
          isOpen ? "right-0" : "-right-[500px]"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Close Button (#btn-close) */}
        <button
          id="btn-close"
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="absolute top-[50px] right-[50px] z-[1001] h-[26px] w-[26px] cursor-pointer bg-transparent border-0 p-0"
        >
          <span className="block absolute top-1/2 left-0 h-[2px] w-full bg-white rotate-45" />
          <span className="block absolute top-1/2 left-0 h-[2px] w-full bg-white -rotate-45" />
        </button>

        <div
          ref={contentRef}
          id="extra-content"
          className="absolute inset-0 overflow-y-auto p-[50px] pr-[60px]"
        >
          <Image
            src="/images/logo-white.webp"
            alt="Intrio"
            width={150}
            height={42}
            className="w-[150px] h-auto"
          />

          <div className="border-b border-white/30 my-[30px]" />

          <h4 className="mb-4">Latest Projects</h4>
          <div className="grid grid-cols-2 gap-4">
            {drawerProjects.map((project) => (
              <div key={project.id} className="hover relative overflow-hidden">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="block relative text-white overflow-hidden"
                >
                  <Image
                    src="/images/misc/up-right-arrow.webp"
                    alt=""
                    width={40}
                    height={40}
                    className="absolute top-0 right-0 z-[2] w-[40px] p-3 hover-op-1"
                  />
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={400}
                      height={260}
                      className="w-full h-auto hover-scale-1-2"
                    />
                  </div>
                  <div className="gradient-edge-top opacity-50 h-[70%]" />
                </Link>
              </div>
            ))}
          </div>

          <div className="border-b border-white/30 my-[30px]" />

          <h4 className="mb-4">Our Services</h4>
          <ul className="m-0 p-0 list-none space-y-2">
            {drawerServices.map((service) => (
              <li key={service.href} className="relative pl-7">
                <Check
                  className="absolute left-0 top-[6px] h-[16px] w-[16px] text-white"
                  strokeWidth={2.5}
                />
                <Link
                  href={service.href}
                  onClick={onClose}
                  className="text-white/85 hover:text-white no-underline transition-colors"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-b border-white/30 my-[30px]" />

          <h4 className="mb-3">Contact Us</h4>
          <div className="space-y-2 text-white/85">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[var(--primary-color)] shrink-0" />
              <span>{settings.hours}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--primary-color)] shrink-0" />
              <span>{settings.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[var(--primary-color)] shrink-0" />
              <span>{settings.email}</span>
            </div>
          </div>

          <div className="border-b border-white/30 my-[30px]" />

          <h4 className="mb-3">About Us</h4>
          <p className="text-white/80 mb-6">
            Transform your home, office, or commercial space with professional interior design
            services tailored to your vision and lifestyle. Our experienced designers create
            customized interiors, from concept development to final styling, ensuring every space
            reflects beauty, functionality, and attention to detail.
          </p>

          <SocialIcons social={settings.social} />
        </div>
      </aside>
    </>
  );
}
