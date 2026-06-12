/**
 * v3.2 Enhanced Status Badge
 */
export function Badge({ status }: { status: string }) {
  const normalizedStatus = status?.toUpperCase() || 'PENDING';
  
  const colors: Record<string, string> = {
    PENDING: "bg-slate-100 text-slate-500 border-slate-200",
    PROCESSING: "bg-amber-50 text-amber-600 border-amber-200 pulse-gold",
    PAID: "bg-blue-50 text-blue-600 border-blue-200",
    COMPLETED: "bg-emerald-50 text-emerald-600 border-emerald-200 shadow-sm shadow-emerald-100",
    CANCELLED: "bg-rose-50 text-rose-600 border-rose-200",
  };

  return (
    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black border uppercase tracking-[0.15em] transition-all duration-500 ${colors[normalizedStatus] || colors.PENDING}`}>
      {normalizedStatus}
    </span>
  );
}
