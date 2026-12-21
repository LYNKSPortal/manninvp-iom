import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function FormSuccess({
  title = "Thank you — your registration has been received.",
  body = "We'll review your information and contact your veterinary practice where required before arranging treatment.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-[20px] border border-[#e7f0f2] bg-[#f0f9fc] px-6 py-14 text-center sm:px-12">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#37a1b2] text-white">
        <CircleCheck size={28} aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-xl font-bold text-[#55565d] sm:text-2xl">{title}</h2>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#808080]">{body}</p>
      <Button href="/" variant="secondary" className="mt-7">
        Return to homepage
      </Button>
    </div>
  );
}
