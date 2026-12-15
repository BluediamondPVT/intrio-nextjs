"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { faqCategories } from "@/data/faq";

export function FaqTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = faqCategories[activeIndex];

  return (
    <div className="de-tab">
      <ul className="flex flex-col md:flex-row gap-2 m-0 p-0 list-none mb-6">
        {faqCategories.map((cat, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={cat.title}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full md:w-auto px-[20px] py-[8px] cursor-pointer text-left md:text-center transition-colors ${
                  isActive
                    ? "bg-[var(--primary-color)] text-white font-medium"
                    : "bg-transparent text-[var(--body-font-color)] hover:text-[var(--heading-font-color)]"
                }`}
              >
                {cat.title}
              </button>
            </li>
          );
        })}
      </ul>

      <motion.div
        key={current.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Accordion items={current.items} variant="s1" />
      </motion.div>
    </div>
  );
}
