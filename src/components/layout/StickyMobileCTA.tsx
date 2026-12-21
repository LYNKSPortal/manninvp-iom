import { BookingChoice } from "./BookingChoice";

export function StickyMobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e7f0f2] bg-white/95 px-4 py-3 backdrop-blur lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <BookingChoice
        triggerClassName="flex min-h-[48px] w-full items-center justify-center rounded-[12px] bg-[#37a1b2] text-[16px] font-semibold text-white"
        label="Book a Session"
        align="right"
        direction="up"
      />
    </div>
  );
}
