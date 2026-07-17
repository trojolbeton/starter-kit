import { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface MobileContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Container utama untuk semua halaman.
 * Membatasi lebar ke 430px dan memusatkannya secara horizontal.
 */
export const MobileContainer = ({
  children,
  className,
  ...props
}: MobileContainerProps) => {
  return (
    <div
      className={cn(
        "mx-auto max-w-[430px] min-h-screen bg-white dark:bg-gray-900",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
