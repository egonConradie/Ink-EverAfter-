"use client";

import { useId, useState } from "react";
import type { Faq } from "@/types";
import { cn } from "@/lib/utils";

/**
 * FAQ accordion (Spec §5.5, §12). Each item is a native <button> controlling a
 * region via aria-controls/aria-expanded, so it is fully keyboard-accessible
 * and announced correctly by screen readers. Multiple items may be open at
 * once. Content is also marked up as FAQPage structured data on the page.
 */
export function FaqAccordion({ faqs }: { faqs: readonly Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-champagne-deep border-y border-champagne-deep">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;

        return (
          <div key={faq.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
              >
                <span className="font-display text-lg text-charcoal sm:text-xl">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-8 w-8 flex-none items-center justify-center rounded-full border border-gold text-gold-ink transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <line x1="8" y1="3" x2="8" y2="13" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="3" y1="8" x2="13" y2="8" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pr-14"
            >
              <p className="text-charcoal-soft">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
