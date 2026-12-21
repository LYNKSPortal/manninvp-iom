import { AlertTriangle } from "lucide-react";

export function PillList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 rounded-[12px] border border-[#e7f0f2] bg-white px-4 py-3.5 text-[15px] text-[#55565d]"
        >
          <AlertTriangle
            size={17}
            className="mt-0.5 shrink-0 text-[#37a1b2]"
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
