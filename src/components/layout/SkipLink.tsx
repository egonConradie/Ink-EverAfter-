/**
 * Keyboard skip link (Spec §12). Hidden until focused, it lets keyboard and
 * screen-reader users jump straight to the main content.
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only-focusable fixed left-4 top-4 z-[60] rounded-card bg-charcoal px-4 py-2 text-sm text-ivory focus:outline focus:outline-2 focus:outline-gold"
    >
      Skip to content
    </a>
  );
}
