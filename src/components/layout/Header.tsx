"use client";

import { cn } from "@/utils/cn";

interface HeaderProps {
  title: string;
  subtitle?: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  className?: string;
}

export const Header = ({
  title,
  subtitle,
  leftAction,
  rightAction,
  className,
}: HeaderProps) => {
  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {leftAction && <div>{leftAction}</div>}
        <div>
          <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      {rightAction && <div>{rightAction}</div>}
    </header>
  );
};
