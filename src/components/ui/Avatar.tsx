import Image from "next/image";
import { cn } from "@/utils/cn";

type AvatarSize = "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  className?: string;
}

const sizeStyles: Record<AvatarSize, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-xl",
};

const sizeValues: Record<AvatarSize, number> = {
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
};

/**
 * Ambil inisial dari nama.
 * Contoh: "Budi Santoso" → "BS"
 */
const getInitials = (name: string): string => {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

export const Avatar = ({
  src,
  alt = "Avatar",
  name,
  size = "md",
  className,
}: AvatarProps) => {
  const px = sizeValues[size];

  if (src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-full bg-gray-200",
          sizeStyles[size],
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={px}
          height={px}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-primary-100 font-semibold text-primary-700",
        sizeStyles[size],
        className
      )}
      aria-label={alt}
    >
      {name ? getInitials(name) : "?"}
    </div>
  );
};
