"use client";

import { useRef } from "react";
import { CloudUpload, FileText, X } from "lucide-react";

const ALLOWED_TYPES = [".pdf", ".jpg", ".jpeg", ".png", ".doc", ".docx"];
const MAX_SIZE_MB = 15;

export function FileUpload({
  label,
  description,
  files,
  onChange,
}: {
  label: string;
  description?: string;
  files: File[];
  onChange: (files: File[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(fileList: FileList | null) {
    if (!fileList) return;
    const accepted = Array.from(fileList).filter(
      (file) => file.size <= MAX_SIZE_MB * 1024 * 1024
    );
    onChange([...files, ...accepted]);
  }

  function removeFile(index: number) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div>
      <p className="text-[15px] font-semibold text-[#55565d]">{label}</p>
      {description && <p className="mt-1 text-sm text-[#808080]">{description}</p>}

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-2.5 flex w-full min-h-[96px] flex-col items-center justify-center gap-2 rounded-[12px] border-2 border-dashed border-[#d7e6ea] bg-[#f7fbfc] px-4 py-6 text-center transition-colors hover:border-[#37a1b2]"
      >
        <CloudUpload size={24} className="text-[#37a1b2]" aria-hidden="true" />
        <span className="text-[15px] font-medium text-[#55565d]">
          Tap to upload files
        </span>
        <span className="text-xs text-[#808080]">
          Accepted: {ALLOWED_TYPES.join(", ")} — max {MAX_SIZE_MB}MB per file
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ALLOWED_TYPES.join(",")}
        onChange={(e) => handleFiles(e.target.files)}
        className="sr-only"
        aria-label={label}
      />

      {files.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-3 rounded-[10px] border border-[#e7f0f2] bg-white px-3 py-2.5"
            >
              <span className="flex items-center gap-2 truncate text-sm text-[#55565d]">
                <FileText size={16} className="shrink-0 text-[#37a1b2]" aria-hidden="true" />
                <span className="truncate">{file.name}</span>
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                aria-label={`Remove ${file.name}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#808080] hover:bg-[#f0f9fc] hover:text-[#37a1b2]"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
