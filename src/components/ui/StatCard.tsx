export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[16px] border border-[#e7f0f2] bg-[#f0f9fc] p-6 text-center sm:text-left">
      <p className="text-2xl font-bold text-[#37a1b2] sm:text-3xl">{value}</p>
      <p className="mt-1 text-sm font-medium text-[#55565d]">{label}</p>
    </div>
  );
}
