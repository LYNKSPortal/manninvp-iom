type Option = { label: string; value: string };

export function RadioGroup({
  legend,
  name,
  options,
  value,
  onChange,
  description,
  required,
  error,
  inline = true,
}: {
  legend: string;
  name: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  description?: string;
  required?: boolean;
  error?: string;
  inline?: boolean;
}) {
  return (
    <fieldset>
      <legend className="text-[15px] font-semibold text-[#55565d]">
        {legend}
        {required && (
          <span className="ml-1 text-[#37a1b2]" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      {description && <p className="mt-1 text-sm text-[#808080]">{description}</p>}
      <div className={`mt-2.5 flex gap-3 ${inline ? "flex-row flex-wrap" : "flex-col"}`}>
        {options.map((option) => {
          const id = `${name}-${option.value}`;
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              htmlFor={id}
              className={`flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-4 text-[15px] font-medium transition-colors ${
                checked
                  ? "border-[#37a1b2] bg-[#f0f9fc] text-[#37a1b2]"
                  : "border-[#d7e6ea] text-[#55565d] hover:border-[#37a1b2]/50"
              }`}
            >
              <input
                type="radio"
                id={id}
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                required={required}
                className="h-5 w-5 accent-[#37a1b2]"
              />
              {option.label}
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </fieldset>
  );
}
