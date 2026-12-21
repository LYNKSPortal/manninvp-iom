type Option = { label: string; value: string };

export function CheckboxGroup({
  legend,
  name,
  options,
  values,
  onChange,
  description,
  columns = 2,
}: {
  legend: string;
  name: string;
  options: Option[];
  values: string[];
  onChange: (values: string[]) => void;
  description?: string;
  columns?: 1 | 2;
}) {
  function toggle(value: string) {
    if (values.includes(value)) {
      onChange(values.filter((v) => v !== value));
    } else {
      onChange([...values, value]);
    }
  }

  return (
    <fieldset>
      <legend className="text-[15px] font-semibold text-[#55565d]">{legend}</legend>
      {description && <p className="mt-1 text-sm text-[#808080]">{description}</p>}
      <div
        className={`mt-2.5 grid gap-2.5 ${
          columns === 2 ? "sm:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {options.map((option) => {
          const id = `${name}-${option.value}`;
          const checked = values.includes(option.value);
          return (
            <label
              key={option.value}
              htmlFor={id}
              className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[10px] border px-4 text-[15px] font-medium transition-colors ${
                checked
                  ? "border-[#37a1b2] bg-[#f0f9fc] text-[#37a1b2]"
                  : "border-[#d7e6ea] text-[#55565d] hover:border-[#37a1b2]/50"
              }`}
            >
              <input
                type="checkbox"
                id={id}
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => toggle(option.value)}
                className="h-5 w-5 shrink-0 accent-[#37a1b2]"
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
