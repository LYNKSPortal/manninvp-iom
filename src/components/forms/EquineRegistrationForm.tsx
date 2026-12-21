"use client";

import { useState } from "react";
import { FormStepper } from "./FormStepper";
import { FormSection } from "./FormSection";
import { FormField } from "./FormField";
import { RadioGroup } from "./RadioGroup";
import { FormNav } from "./FormNav";
import { FormSuccess } from "./FormSuccess";
import { ShieldCheck } from "lucide-react";

const STEPS = ["Owner Details", "Horse Details", "Yard Details", "Media Consent", "Terms & Submission"];

type FormState = {
  ownerName: string;
  ownerAddress: string;
  ownerPostcode: string;
  ownerPhone: string;
  ownerEmail: string;
  horseName: string;
  horseBreed: string;
  horseSex: string;
  horseAge: string;
  yard: string;
  mediaConsent: string;
  termsAccepted: boolean;
};

const initialState: FormState = {
  ownerName: "",
  ownerAddress: "",
  ownerPostcode: "",
  ownerPhone: "",
  ownerEmail: "",
  horseName: "",
  horseBreed: "",
  horseSex: "",
  horseAge: "",
  yard: "",
  mediaConsent: "",
  termsAccepted: false,
};

export function EquineRegistrationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit() {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/forms/equine-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("submission-failed");
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Sorry, something went wrong sending your registration. Please try again, or contact us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) return <FormSuccess />;

  return (
    <div className="rounded-[20px] border border-[#e7f0f2] bg-white p-6 sm:p-10">
      <FormStepper steps={STEPS} currentStep={step} />

      <div className="mt-8">
        {step === 0 && (
          <FormSection title="Owner Details">
            <FormField label="Full name" name="ownerName" required value={data.ownerName} onChange={(e) => update("ownerName", e.target.value)} autoComplete="name" />
            <FormField label="Address" name="ownerAddress" required value={data.ownerAddress} onChange={(e) => update("ownerAddress", e.target.value)} autoComplete="street-address" />
            <FormField label="Postcode" name="ownerPostcode" required value={data.ownerPostcode} onChange={(e) => update("ownerPostcode", e.target.value)} autoComplete="postal-code" />
            <FormField label="Telephone" name="ownerPhone" type="tel" required value={data.ownerPhone} onChange={(e) => update("ownerPhone", e.target.value)} autoComplete="tel" />
            <FormField label="Email" name="ownerEmail" type="email" required value={data.ownerEmail} onChange={(e) => update("ownerEmail", e.target.value)} autoComplete="email" />
          </FormSection>
        )}

        {step === 1 && (
          <FormSection title="Horse Details">
            <FormField label="Horse's name" name="horseName" required value={data.horseName} onChange={(e) => update("horseName", e.target.value)} />
            <FormField label="Breed" name="horseBreed" required value={data.horseBreed} onChange={(e) => update("horseBreed", e.target.value)} />
            <RadioGroup
              legend="Sex"
              name="horseSex"
              required
              options={[
                { label: "Mare", value: "mare" },
                { label: "Gelding", value: "gelding" },
                { label: "Stallion", value: "stallion" },
                { label: "Colt", value: "colt" },
                { label: "Filly", value: "filly" },
              ]}
              value={data.horseSex}
              onChange={(v) => update("horseSex", v)}
            />
            <FormField label="Age" name="horseAge" required value={data.horseAge} onChange={(e) => update("horseAge", e.target.value)} />
          </FormSection>
        )}

        {step === 2 && (
          <FormSection title="Yard Details" description="Treatment for horses is provided at their stable or yard.">
            <FormField label="Yard where the horse is kept" name="yard" required value={data.yard} onChange={(e) => update("yard", e.target.value)} description="Yard name and address" />
          </FormSection>
        )}

        {step === 3 && (
          <FormSection title="Media Consent" description="During treatment, photographs or videos may be taken.">
            <RadioGroup
              legend="Photography / video consent"
              name="mediaConsent"
              required
              inline={false}
              options={[
                { label: "I consent to photography / video for website and social media.", value: "consent" },
                { label: "I do not consent to photography / video for website and social media.", value: "no-consent" },
              ]}
              value={data.mediaConsent}
              onChange={(v) => update("mediaConsent", v)}
            />
          </FormSection>
        )}

        {step === 4 && (
          <FormSection title="Terms & Submission">
            <div className="flex items-start gap-3 rounded-[12px] bg-[#f0f9fc] p-4 text-sm leading-relaxed text-[#55565d]">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#37a1b2]" aria-hidden="true" />
              <p>
                All information you provide is kept confidential and used only
                to arrange and deliver physiotherapy treatment for your horse,
                including liaison with your veterinary practice where
                required.
              </p>
            </div>
            <label className="flex items-start gap-3 rounded-[12px] border border-[#d7e6ea] p-4">
              <input
                type="checkbox"
                checked={data.termsAccepted}
                onChange={(e) => update("termsAccepted", e.target.checked)}
                required
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#37a1b2]"
              />
              <span className="text-[15px] text-[#55565d]">
                I have read and accept the{" "}
                <a href="/equine-terms" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#37a1b2] underline">
                  Equine Terms &amp; Pricing
                </a>
                . *
              </span>
            </label>
            {submitError && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {submitError}
              </p>
            )}
          </FormSection>
        )}
      </div>

      <FormNav
        currentStep={step}
        totalSteps={STEPS.length}
        onBack={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
        onSubmit={handleSubmit}
        submitting={submitting}
      />
    </div>
  );
}
