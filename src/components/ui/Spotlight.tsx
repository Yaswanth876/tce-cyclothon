import { cn } from "@/lib/cn";

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function Spotlight({
  className,
  fill = "var(--brand-primary)",
}: SpotlightProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("aceternity-spotlight", className)}
      style={{
        background: `radial-gradient(circle, color-mix(in srgb, ${fill} 28%, transparent) 0%, color-mix(in srgb, ${fill} 16%, transparent) 40%, transparent 72%)`,
      }}
    />
  );
}
