export function FormStepper({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-[#808080]">
        Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
      </p>
      <div className="mt-3 flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={currentStep + 1}>
        {steps.map((step, index) => (
          <div
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              index <= currentStep ? "bg-[#37a1b2]" : "bg-[#e7f0f2]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
