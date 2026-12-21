"use client";

import { useState } from "react";
import { FormStepper } from "./FormStepper";
import { FormSection } from "./FormSection";
import { FormField } from "./FormField";
import { TextAreaField } from "./TextAreaField";
import { RadioGroup } from "./RadioGroup";
import { CheckboxGroup } from "./CheckboxGroup";
import { FormNav } from "./FormNav";
import { FormSuccess } from "./FormSuccess";
import { ShieldCheck } from "lucide-react";

const STEPS = [
  "Owner Details",
  "Dog Details",
  "Veterinary Details",
  "Medical & Behavioural",
  "Insurance",
  "Media Consent",
  "Terms & Submission",
];

const MEDICAL_CONDITIONS = [
  "Heart condition",
  "Skin condition",
  "Incontinence",
  "Epilepsy",
  "Neurological condition",
  "Paralysis",
  "Blindness",
  "Deafness",
  "Anxiety",
  "None applicable",
];

type FormState = {
  ownerName: string;
  ownerAddress: string;
  ownerPostcode: string;
  ownerPhone: string;
  ownerEmail: string;
  dogName: string;
  dogBreed: string;
  dogSex: string;
  dogAge: string;
  dogNeutered: string;
  dogInsured: string;
  insuranceCompany: string;
  vetPractice: string;
  vetSurgeon: string;
  ailmentDescription: string;
  fleaTickTreatment: string;
  medicalConditions: string[];
  behaviouralNeeds: string;
  mediaConsent: string;
  termsAccepted: boolean;
};

const initialState: FormState = {
  ownerName: "",
  ownerAddress: "",
  ownerPostcode: "",
  ownerPhone: "",
  ownerEmail: "",
  dogName: "",
  dogBreed: "",
  dogSex: "",
  dogAge: "",
  dogNeutered: "",
  dogInsured: "",
  insuranceCompany: "",
  vetPractice: "",
  vetSurgeon: "",
  ailmentDescription: "",
  fleaTickTreatment: "",
  medicalConditions: [],
  behaviouralNeeds: "",
  mediaConsent: "",
  termsAccepted: false,
};

export function CanineRegistrationForm() {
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
      const res = await fetch("/api/forms/canine-registration", {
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
          <FormSection title="Dog Details">
            <FormField label="Dog's name" name="dogName" required value={data.dogName} onChange={(e) => update("dogName", e.target.value)} />
            <FormField label="Breed" name="dogBreed" required value={data.dogBreed} onChange={(e) => update("dogBreed", e.target.value)} />
            <RadioGroup legend="Sex" name="dogSex" required options={[{ label: "Male", value: "male" }, { label: "Female", value: "female" }]} value={data.dogSex} onChange={(v) => update("dogSex", v)} />
            <FormField label="Age" name="dogAge" required value={data.dogAge} onChange={(e) => update("dogAge", e.target.value)} description="e.g. 4 years, or date of birth" />
            <RadioGroup legend="Neutered / spayed?" name="dogNeutered" required options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} value={data.dogNeutered} onChange={(v) => update("dogNeutered", v)} />
          </FormSection>
        )}

        {step === 2 && (
          <FormSection title="Veterinary Details" description="We contact your veterinary practice where required before treatment begins.">
            <FormField label="Veterinary practice" name="vetPractice" required value={data.vetPractice} onChange={(e) => update("vetPractice", e.target.value)} />
            <FormField label="Preferred veterinary surgeon" name="vetSurgeon" value={data.vetSurgeon} onChange={(e) => update("vetSurgeon", e.target.value)} />
            <TextAreaField label="Brief description of ailment / surgery, including dates" name="ailmentDescription" required value={data.ailmentDescription} onChange={(e) => update("ailmentDescription", e.target.value)} />
            <FormField label="Regular flea / tick treatment" name="fleaTickTreatment" required value={data.fleaTickTreatment} onChange={(e) => update("fleaTickTreatment", e.target.value)} description="Product name and how often it's given" />
          </FormSection>
        )}

        {step === 3 && (
          <FormSection title="Medical & Behavioural Information">
            <CheckboxGroup legend="Does your dog have any of the following?" name="medicalConditions" options={MEDICAL_CONDITIONS.map((c) => ({ label: c, value: c }))} values={data.medicalConditions} onChange={(v) => update("medicalConditions", v)} />
            <TextAreaField label="Behavioural needs" name="behaviouralNeeds" description="Anything we should know about your dog's temperament or behaviour" value={data.behaviouralNeeds} onChange={(e) => update("behaviouralNeeds", e.target.value)} />
          </FormSection>
        )}

        {step === 4 && (
          <FormSection title="Insurance">
            <RadioGroup legend="Is your dog insured?" name="dogInsured" required options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} value={data.dogInsured} onChange={(v) => update("dogInsured", v)} />
            {data.dogInsured === "yes" && (
              <FormField label="Insurance company" name="insuranceCompany" value={data.insuranceCompany} onChange={(e) => update("insuranceCompany", e.target.value)} />
            )}
          </FormSection>
        )}

        {step === 5 && (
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

        {step === 6 && (
          <FormSection title="Terms & Submission">
            <div className="flex items-start gap-3 rounded-[12px] bg-[#f0f9fc] p-4 text-sm leading-relaxed text-[#55565d]">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#37a1b2]" aria-hidden="true" />
              <p>
                All information you provide is kept confidential and used only
                to arrange and deliver physiotherapy treatment for your dog,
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
                <a href="/canine-terms" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#37a1b2] underline">
                  Canine Terms &amp; Pricing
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
