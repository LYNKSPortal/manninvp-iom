export function PricingSummary({
  rows,
}: {
  rows: { label: string; price?: string; note?: string }[];
}) {
  return (
    <div className="rounded-[20px] border border-[#e7f0f2] bg-white">
      <ul className="divide-y divide-[#eef4f6]">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
          >
            <div>
              <p className="font-semibold text-[#55565d]">{row.label}</p>
              {row.note && (
                <p className="mt-0.5 text-sm text-[#808080]">{row.note}</p>
              )}
            </div>
            {row.price && (
              <p className="shrink-0 text-lg font-bold text-[#37a1b2]">
                {row.price}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
