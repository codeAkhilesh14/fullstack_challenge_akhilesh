export const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse rounded-lg bg-white/10 ${className}`} />
);

export const ListSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 6 }).map((_, index) => (
      <Skeleton key={index} className="h-24" />
    ))}
  </div>
);
