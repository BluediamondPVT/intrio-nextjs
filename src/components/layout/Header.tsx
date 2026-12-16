"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FxButton } from "@/components/ui/FxButton";

interface NavChild {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Wooden & SPC Flooring", href: "/services/wooden-spc-flooring" },
      { label: "Epoxy 3D Flooring", href: "/services/epoxy-3d-flooring" },
      { label: "Stretch Ceilings", href: "/services/stretch-ceilings" },
      { label: "3D Custom Wallpapers", href: "/services/3d-custom-wallpapers" },
      { label: "Modular Kitchen & Wardrobe", href: "/services/modular-kitchen-wardrobes" },
      { label: "Turnkey Home Interiors", href: "/services/turnkey-home-interiors" },
      { label: "Cost Calculator", href: "/cost-calculator" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "All Projects", href: "/projects" },
      { label: "Thane 3 BHK & Wooden Floor", href: "/projects/hiranandani-thane-wooden-flooring-living" },
    ],
  },
  { label: "FAQ", href: "/faq" },
  {
    label: "Blog",
    href: "/blog",
    children: [
      { label: "All Posts", href: "/blog" },
      { label: "Thane Interior Cost Guide", href: "/blog/interior-design-cost-in-thane-bhiwandi-2026" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

interface HeaderProps {
  onOpenExtra: () => void;
}

export function Header({ onOpenExtra }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY >= 50);

      if (currentY > lastScrollY.current && currentY > 80) {
        setHiddenOnScroll(true);
      } else if (currentY < lastScrollY.current) {
        setHiddenOnScroll(false);
      }
      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (item: NavItem) => {
    if (pathname === item.href) return true;
    if (item.href === "/projects" && pathname.startsWith("/projects/")) return true;
    if (item.href === "/services" && pathname.startsWith("/services/")) return true;
    if (item.href === "/blog" && pathname.startsWith("/blog/")) return true;
    return item.children?.some((child) => child.href === pathname) ?? false;
  };

  return (
    <header
      className={`fixed left-0 top-0 z-[1001] w-full transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-dark-1)]/95 backdrop-blur-[10px]"
          : "bg-[var(--bg-dark-1)] lg:bg-transparent"
      } ${hiddenOnScroll && !mobileOpen ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="container-intrio">
        <div className="flex items-center justify-between py-[10px] lg:py-0">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="block" onClick={() => setMobileOpen(false)}>
              <Image
                src="/images/logo-white.webp"
                alt="Intrio"
                width={130}
                height={36}
                priority
                className="w-[130px] max-w-[130px] h-auto"
              />
            </Link>
          </div>

          {/* Desktop Main Menu */}
          <nav className="hidden lg:flex items-center">
            <ul className="flex items-center m-0 p-0 list-none">
              {navItems.map((item) => {
                const active = isActive(item);
                const hasChildren = Boolean(item.children?.length);
                return (
                  <li key={item.label} className="group relative mr-[30px] last:mr-0">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-[5px] py-[25px] text-[15px] font-normal uppercase tracking-normal no-underline transition-colors duration-300 ${
                        active
                          ? "text-[var(--primary-color)]"
                          : "text-white hover:text-white/80"
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown className="h-[11px] w-[11px] opacity-75" strokeWidth={2.5} />
                      )}
                    </Link>

                    {hasChildren && item.children && (
                      <ul className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute left-0 top-full w-[190px] bg-white border border-[#dddddd] rounded-[3px] p-0 m-0 list-none shadow-md transition-all duration-200 z-20">
                        {item.children.map((child, idx) => (
                          <li
                            key={child.href}
                            className={
                              idx < item.children!.length - 1
                                ? "border-b border-black/10"
                                : ""
                            }
                          >
                            <Link
                              href={child.href}
                              className={`block w-full px-[15px] py-[7px] text-[14px] leading-[24px] font-normal text-left no-underline transition-colors duration-200 ${
                                pathname === child.href
                                  ? "bg-[var(--primary-color)] text-white"
                                  : "text-[#606060] hover:bg-[var(--primary-color)] hover:text-white"
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center">
            <div className="hidden sm:block">
              <FxButton label="Free Consultation" href="/contact" />
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden ml-[20px] flex h-[32px] w-[32px] items-center justify-center text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-[22px] w-[22px]" /> : <Menu className="h-[22px] w-[22px]" />}
            </button>

            {/* Extra Drawer Trigger (#btn-extra) */}
            <button
              type="button"
              onClick={onOpenExtra}
              aria-label="Open studio info panel"
              className="hidden lg:block group relative ml-[20px] h-[12px] w-[24px] cursor-pointer bg-transparent border-0 p-0"
            >
              <span className="block absolute top-0 left-0 w-full group-hover:w-[70%] border-b-2 border-white transition-all duration-300" />
              <span className="block absolute bottom-0 right-0 w-full group-hover:w-[70%] border-b-2 border-white transition-all duration-300" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileOpen && (
          <div className="lg:hidden pb-5 pt-2 border-t border-white/10">
            <ul className="m-0 p-0 list-none divide-y divide-white/10">
              {navItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isDropdownOpen = openMobileDropdown === item.label;
                return (
                  <li key={item.label}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block py-[10px] text-[15px] uppercase no-underline ${
                          isActive(item) ? "text-[var(--primary-color)]" : "text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileDropdown(isDropdownOpen ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          className="p-2 text-white/80 cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isDropdownOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && isDropdownOpen && item.children && (
                      <ul className="m-0 pl-4 pb-2 list-none space-y-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-[6px] text-[14px] text-white/80 hover:text-white no-underline"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="pt-4 sm:hidden">
              <FxButton
                label="Free Consultation"
                href="/contact"
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
