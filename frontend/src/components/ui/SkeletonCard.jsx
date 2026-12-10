export default function SkeletonCard({ className = '' }) {
  return (
    <div
      className={`h-[148px] animate-shimmer rounded-2xl bg-[linear-gradient(90deg,#0A1428,#0F1D3A,#0A1428)] bg-[length:200%_100%] ${className}`}
    />
  );
}
