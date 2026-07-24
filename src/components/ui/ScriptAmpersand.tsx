import { cn } from "@/lib/utils";

/**
 * The delicate script ampersand called for in the logo direction (Spec §3.4).
 * Reused as a connective flourish so the brand's "&" stays recognisable.
 */
export function ScriptAmpersand({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-script text-gold leading-none", className)}
      aria-hidden="true"
    >
      &amp;
    </span>
  );
}
