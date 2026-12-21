import { FileText } from "lucide-react";
import { Button } from "./Button";

export function DownloadCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <div className="flex flex-col rounded-[16px] border border-[#e7f0f2] bg-white p-6 sm:p-7">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#f0f9fc] text-[#37a1b2]">
        <FileText size={22} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#55565d]">{title}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#808080]">
        {description}
      </p>
      <Button
        href={href}
        variant="secondary"
        className="mt-5"
        fullWidthOnMobile
        target="_blank"
        rel="noopener noreferrer"
      >
        View / Download PDF
      </Button>
    </div>
  );
}
