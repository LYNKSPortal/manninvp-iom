export function NumberedSteps({ steps }: { steps: string[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {steps.map((step, index) => (
        <li
          key={step}
          className="flex items-start gap-3 rounded-[14px] border border-[#e7f0f2] bg-white p-4"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#37a1b2] text-sm font-bold text-white">
            {index + 1}
          </span>
          <span className="mt-1 text-[15px] font-medium text-[#55565d]">{step}</span>
        </li>
      ))}
    </ol>
  );
}
