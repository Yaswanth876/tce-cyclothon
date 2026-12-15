import { cn } from "@/lib/cn";
import { getRegistration } from "@/lib/registration";

interface RegisterButtonProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "outline";
}

export function RegisterButton({
  className,
  size = "md",
  variant = "solid",
}: RegisterButtonProps) {
  const { label, href } = getRegistration();
  const sizeClasses = {
    sm: "ui-button--small",
    md: "",
    lg: "ui-button--large",
  };

  const variantClasses = {
    solid: "ui-button--primary",
    outline: "ui-button--secondary",
  };

  return (
    <a
      href={href}
      className={cn(
        "inline-flex ui-button",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {label}
    </a>
  );
}
