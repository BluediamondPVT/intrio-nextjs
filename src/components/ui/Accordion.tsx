"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { FaqItem } from "@/data/faq";

interface AccordionProps {
  items: FaqItem[];
  variant?: "default" | "s1";
}

export function Accordion({ items, variant = "default" }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={
              variant === "s1" ? "border border-[#dddddd] mb-[20px]" : ""
            }
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className={`flex w-full items-center justify-between text-left font-semibold text-[var(--heading-font-color)] cursor-pointer transition-colors ${
                variant === "s1"
                  ? "px-[25px] py-[15px] border-0 bg-transparent"
                  : "py-[15px] border-b border-[#dddddd] bg-transparent"
              }`}
            >
              <span className="pr-4">{item.question}</span>
              <ChevronDown
                className={`h-[16px] w-[16px] shrink-0 text-[var(--bg-dark-1)] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className={
                      variant === "s1"
                        ? "px-[25px] pb-[15px] pt-0"
                        : "pt-[15px] pb-[15px]"
                    }
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
