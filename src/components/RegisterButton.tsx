"use client";

import { cn } from "@/lib/cn";
import { eventConfig } from "@/data/eventConfig";

interface RegisterButtonProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "outline";
  label?: string;
}

export function RegisterButton({
  className,
  size = "md",
  variant = "solid",
  label = "Register now",
}: RegisterButtonProps) {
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
      href={eventConfig.event.registrationUrl}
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
