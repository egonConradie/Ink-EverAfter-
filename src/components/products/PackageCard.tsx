import { Button } from "@/components/ui/Button";
import { PACKAGE_INCLUSIONS, PACKAGE_PRICING } from "@/constants/content";
import { cn } from "@/lib/utils";

/**
 * The Complete Ink & Ever After Package (Spec §5.3). Pricing and the refundable
 * deposit are shown clearly and honestly, before any enquiry (Spec §5.3).
 * Reused on the home page (as a featured summary) and the products page.
 */
export function PackageCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-card border border-champagne-deep bg-cream shadow-soft",
        className,
      )}
    >
      <div className="grid md:grid-cols-[1.2fr_1fr]">
        {/* Inclusions */}
        <div className="p-8 sm:p-10">
          <p className="text-eyebrow font-semibold uppercase text-gold-ink">
            The complete package
          </p>
          <h3 className="mt-3 font-display text-display-sm">
            Everything, styled as one
          </h3>
          <p className="mt-3 text-sm text-charcoal-soft">
            Our vintage pieces are rented only as a complete package, curated to
            work beautifully together.
          </p>

          <ul className="mt-7 space-y-3">
            {PACKAGE_INCLUSIONS.map((item) => (
              <li key={item.label} className="flex items-start gap-3 text-sm">
                <svg
                  className="mt-0.5 h-4 w-4 flex-none text-gold-ink"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5 6.5 12 13 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-charcoal">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing */}
        <div className="flex flex-col justify-center border-t border-champagne-deep bg-champagne p-8 sm:p-10 md:border-l md:border-t-0">
          <p className="text-eyebrow font-semibold uppercase text-gold-deep">
            Complete package
          </p>
          <p className="mt-2 font-display text-5xl text-charcoal">
            {PACKAGE_PRICING.price}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
            Plus a{" "}
            <span className="font-semibold text-charcoal">
              {PACKAGE_PRICING.deposit} refundable
            </span>{" "}
            damage &amp; safety deposit, payable upon booking.
          </p>
          <div className="mt-7">
            <Button href="/contact#booking" size="lg" className="w-full">
              Book Your Date
            </Button>
          </div>
          <p className="mt-3 text-center text-xs text-charcoal-soft">
            Delivery, setup &amp; collection included
          </p>
        </div>
      </div>
    </div>
  );
}
