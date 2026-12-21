import { TextareaHTMLAttributes } from "react";

type Props = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "id"> & {
  label: string;
  name: string;
  description?: string;
  error?: string;
};

export function TextAreaField({
  label,
  name,
  description,
  error,
  required,
  rows = 4,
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
      <textarea
        id={name}
        name={name}
        rows={rows}
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={[descId, errorId].filter(Boolean).join(" ") || undefined}
        className={`mt-2 w-full rounded-[10px] border px-4 py-3 text-[16px] leading-relaxed text-[#55565d] outline-none transition-colors placeholder:text-[#a8adb0] focus:border-[#37a1b2] focus:ring-2 focus:ring-[#37a1b2]/25 ${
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
