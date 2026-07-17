import { cn } from "@/utils/cn";

interface SkeletonProps {
  className?: string;
}

/**
 * Komponen dasar skeleton — kotak abu-abu beranimasi pulse.
 */
export const Skeleton = ({ className }: SkeletonProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700", className)}
    />
  );
};

/**
 * Skeleton untuk satu baris teks.
 */
export const SkeletonText = ({ className }: SkeletonProps) => {
  return <Skeleton className={cn("h-4 w-full", className)} />;
};

/**
 * Skeleton untuk card profil / list item dengan avatar.
 */
export const SkeletonCard = ({ className }: SkeletonProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-3 p-4", className)}
    >
      {/* Avatar */}
      <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
      {/* Teks */}
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
};

/**
 * Skeleton untuk list beberapa item.
 */
export const SkeletonList = ({
  count = 4,
  className,
}: {
  count?: number;
  className?: string;
}) => {
  return (
    <div aria-label="Memuat data..." className={cn("space-y-1", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};
