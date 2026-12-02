import { type ReactNode, type CSSProperties } from "react";

type GlassVariant = "standard" | "strong" | "subtle";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
  radius?: number;
  style?: CSSProperties;
}

const variantConfig: Record<
  GlassVariant,
  { background: string; border: string }
> = {
  standard: {
    background: "rgba(255, 255, 255, 0.035)",
    border: "1px solid rgba(255, 255, 255, 0.13)",
  },
  strong: {
    background: "rgba(255, 255, 255, 0.065)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
  },
  subtle: {
    background: "rgba(255, 255, 255, 0.020)",
    border: "1px solid rgba(255, 255, 255, 0.09)",
  },
};

const GlassCard = ({
  children,
  className = "",
  variant = "standard",
  radius = 20,
  style,
}: GlassCardProps) => {
  const config = variantConfig[variant];

  return (
    <div
      className={className}
      style={{
        background: config.background,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: config.border,
        borderRadius: `${radius}px`,
        boxShadow:
          "0 12px 40px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default GlassCard;
