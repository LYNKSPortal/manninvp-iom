import { Button } from "@/components/ui/Button";
import { LoaderCircle } from "lucide-react";

export function FormNav({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  onSubmit,
  submitting,
}: {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onSubmit?: () => void;
  submitting?: boolean;
}) {
  const isLast = currentStep === totalSteps - 1;

  return (
    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#eef4f6] pt-6 sm:flex-row sm:justify-between">
      <Button
        type="button"
        variant="ghost"
        onClick={onBack}
        disabled={currentStep === 0}
        fullWidthOnMobile
      >
        Back
      </Button>
      {isLast ? (
        <Button type="button" onClick={onSubmit} disabled={submitting} fullWidthOnMobile>
          {submitting && <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
          {submitting ? "Submitting…" : "Submit registration"}
        </Button>
      ) : (
        <Button type="button" onClick={onNext} fullWidthOnMobile>
          Continue
        </Button>
      )}
    </div>
  );
}
