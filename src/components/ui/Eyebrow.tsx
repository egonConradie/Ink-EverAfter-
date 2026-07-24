import { cn } from "@/lib/utils";

/**
 * Small uppercase label that sits above headings. Encodes a real section
 * label, not decoration — used consistently for structural rhythm (Spec §9).
 */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span" | "h2";
}) {
  return (
    <Tag
      className={cn(
        "text-eyebrow font-body font-semibold uppercase text-gold-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
