"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SPRING } from "@/lib/motion";
import { collapse } from "@/lib/motion-variants";
import { faqItems } from "@/lib/faq";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <div className="faq-list">
      {faqItems.map(([question, answer], index) => {
        const expanded = open === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-trigger-${index}`;

        return (
          <div className={`faq-item ${expanded ? "is-open" : ""}`} key={question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span className="faq-item__row">
                <span className="faq-item__index tabular-nums" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="faq-item__question">{question}</span>
              </span>
              <motion.span
                className="faq-item__icon"
                aria-hidden="true"
                animate={{ rotate: expanded ? 45 : 0 }}
                transition={reduced ? { duration: 0 } : SPRING.snappy}
              >
                <Plus size={20} strokeWidth={1.85} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-answer"
                  variants={reduced ? undefined : collapse}
                  initial={reduced ? false : "hidden"}
                  animate="visible"
                  exit="exit"
                >
                  <p>{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
