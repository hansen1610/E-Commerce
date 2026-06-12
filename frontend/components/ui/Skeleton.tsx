/**
 * v3.2 Premium Loading Skeleton
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-slate-200/60 rounded-2xl ${className || 'h-6 w-full'}`} />
  );
}
