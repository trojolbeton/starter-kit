import { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingStyles = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

export const Card = ({
  padding = "md",
  className,
  children,
  ...props
}: CardProps) => {
  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800",
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
