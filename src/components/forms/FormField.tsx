import { InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "id"> & {
  label: string;
  name: string;
  description?: string;
  error?: string;
};

export function FormField({
  label,
  name,
  description,
  error,
  required,
  ...rest
}: Props) {
  const descId = description ? `${name}-description` : undefined;
  const errorId = error ? `${name}-error` : undefined;

  return (
    <div>
      <label htmlFor={name} className="block text-[15px] font-semibold text-[#55565d]">
        {label}
        {required && (
          <span className="ml-1 text-[#37a1b2]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {description && (
        <p id={descId} className="mt-1 text-sm text-[#808080]">
          {description}
        </p>
      )}
      <input
        id={name}
        name={name}
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={[descId, errorId].filter(Boolean).join(" ") || undefined}
        className={`mt-2 min-h-[48px] w-full rounded-[10px] border px-4 text-[16px] text-[#55565d] outline-none transition-colors placeholder:text-[#a8adb0] focus:border-[#37a1b2] focus:ring-2 focus:ring-[#37a1b2]/25 ${
          error ? "border-red-400" : "border-[#d7e6ea]"
        }`}
        {...rest}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
