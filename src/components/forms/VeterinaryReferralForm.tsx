"use client";

import { useState } from "react";
import { FormStepper } from "./FormStepper";
import { FormSection } from "./FormSection";
import { FormField } from "./FormField";
import { TextAreaField } from "./TextAreaField";
import { RadioGroup } from "./RadioGroup";
import { CheckboxGroup } from "./CheckboxGroup";
import { FileUpload } from "./FileUpload";
import { FormNav } from "./FormNav";
import { FormSuccess } from "./FormSuccess";
import { ShieldCheck } from "lucide-react";

const STEPS = [
  "Owner & Patient",
  "Veterinary Practice",
  "Clinical History",
  "Declaration & Reports",
  "Attachments & Submit",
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
];

type FormState = {
  ownerName: string;
  ownerAddress: string;
  ownerPostcode: string;
  ownerEmail: string;
  ownerPhone: string;
  animalName: string;
  species: string;
  breed: string;
  animalAge: string;
  animalSex: string;
  neutered: string;
  insured: string;
  fleaWormTreatment: string;
  vaccinationStatus: string;
  medicalConditions: string[];
  behaviouralRequirements: string;
  practiceName: string;
  vetSurgeon: string;
  practiceAddress: string;
  practicePhone: string;
  practiceEmail: string;
  patientWeight: string;
  reasonForReferral: string;
  dateSymptomsAppeared: string;
  datePresentedToVet: string;
  previousConditions: string;
  diagnosticsPerformed: string;
  diagnosticFindings: string;
  surgeryPerformed: string;
  surgeryType: string;
  surgeryDate: string;
  medicationDosage: string;
  followUpAppointments: string;
  specialRequirements: string;
  additionalNotes: string;
  declarationAccepted: boolean;
  vetName: string;
  declarationDate: string;
  wantsReports: string;
  reportEmail: string;
};

const initialState: FormState = {
  ownerName: "",
  ownerAddress: "",
  ownerPostcode: "",
  ownerEmail: "",
  ownerPhone: "",
  animalName: "",
  species: "",
  breed: "",
  animalAge: "",
  animalSex: "",
  neutered: "",
  insured: "",
  fleaWormTreatment: "",
  vaccinationStatus: "",
  medicalConditions: [],
  behaviouralRequirements: "",
  practiceName: "",
  vetSurgeon: "",
  practiceAddress: "",
  practicePhone: "",
  practiceEmail: "",
  patientWeight: "",
  reasonForReferral: "",
  dateSymptomsAppeared: "",
  datePresentedToVet: "",
  previousConditions: "",
  diagnosticsPerformed: "",
  diagnosticFindings: "",
  surgeryPerformed: "",
  surgeryType: "",
  surgeryDate: "",
  medicationDosage: "",
  followUpAppointments: "",
  specialRequirements: "",
  additionalNotes: "",
  declarationAccepted: false,
  vetName: "",
  declarationDate: "",
  wantsReports: "",
  reportEmail: "",
};

export function VeterinaryReferralForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(initialState);
  const [files, setFiles] = useState<File[]>([]);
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
      const body = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => body.append(key, v));
        } else {
          body.append(key, String(value));
        }
      });
      files.forEach((file) => body.append("attachments", file));

      const res = await fetch("/api/forms/veterinary-referral", {
        method: "POST",
        body,
      });
      if (!res.ok) throw new Error("submission-failed");
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Sorry, something went wrong sending this referral. Please try again, or contact us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <FormSuccess
        title="Thank you — the referral has been received."
        body="We will review the case history provided and be in touch to arrange an assessment."
      />
    );
  }

  return (
    <div className="rounded-[20px] border border-[#e7f0f2] bg-white p-6 sm:p-10">
      <FormStepper steps={STEPS} currentStep={step} />

      <div className="mt-8">
        {step === 0 && (
          <FormSection title="Owner & Patient Details">
            <FormField label="Owner full name" name="ownerName" required value={data.ownerName} onChange={(e) => update("ownerName", e.target.value)} />
            <FormField label="Owner address" name="ownerAddress" required value={data.ownerAddress} onChange={(e) => update("ownerAddress", e.target.value)} />
            <FormField label="Postcode" name="ownerPostcode" required value={data.ownerPostcode} onChange={(e) => update("ownerPostcode", e.target.value)} />
            <FormField label="Owner email" name="ownerEmail" type="email" required value={data.ownerEmail} onChange={(e) => update("ownerEmail", e.target.value)} />
            <FormField label="Owner telephone" name="ownerPhone" type="tel" required value={data.ownerPhone} onChange={(e) => update("ownerPhone", e.target.value)} />
            <FormField label="Animal name" name="animalName" required value={data.animalName} onChange={(e) => update("animalName", e.target.value)} />
            <FormField label="Species" name="species" required value={data.species} onChange={(e) => update("species", e.target.value)} description="e.g. Canine, Equine" />
            <FormField label="Breed" name="breed" required value={data.breed} onChange={(e) => update("breed", e.target.value)} />
            <FormField label="Age" name="animalAge" required value={data.animalAge} onChange={(e) => update("animalAge", e.target.value)} />
            <FormField label="Sex" name="animalSex" required value={data.animalSex} onChange={(e) => update("animalSex", e.target.value)} />
            <RadioGroup legend="Neutered?" name="neutered" required options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} value={data.neutered} onChange={(v) => update("neutered", v)} />
            <RadioGroup legend="Insured?" name="insured" required options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} value={data.insured} onChange={(v) => update("insured", v)} />
            <FormField label="Flea / worm treatment" name="fleaWormTreatment" value={data.fleaWormTreatment} onChange={(e) => update("fleaWormTreatment", e.target.value)} />
            <FormField label="Vaccination status" name="vaccinationStatus" value={data.vaccinationStatus} onChange={(e) => update("vaccinationStatus", e.target.value)} />
            <CheckboxGroup legend="Medical conditions" name="medicalConditions" options={MEDICAL_CONDITIONS.map((c) => ({ label: c, value: c }))} values={data.medicalConditions} onChange={(v) => update("medicalConditions", v)} />
            <TextAreaField label="Behavioural requirements" name="behaviouralRequirements" value={data.behaviouralRequirements} onChange={(e) => update("behaviouralRequirements", e.target.value)} />
          </FormSection>
        )}

        {step === 1 && (
          <FormSection title="Veterinary Practice Details">
            <FormField label="Practice name" name="practiceName" required value={data.practiceName} onChange={(e) => update("practiceName", e.target.value)} />
            <FormField label="Veterinary surgeon" name="vetSurgeon" required value={data.vetSurgeon} onChange={(e) => update("vetSurgeon", e.target.value)} />
            <FormField label="Practice address" name="practiceAddress" required value={data.practiceAddress} onChange={(e) => update("practiceAddress", e.target.value)} />
            <FormField label="Practice telephone" name="practicePhone" type="tel" required value={data.practicePhone} onChange={(e) => update("practicePhone", e.target.value)} />
            <FormField label="Practice email" name="practiceEmail" type="email" required value={data.practiceEmail} onChange={(e) => update("practiceEmail", e.target.value)} />
            <FormField label="Patient weight" name="patientWeight" value={data.patientWeight} onChange={(e) => update("patientWeight", e.target.value)} />
          </FormSection>
        )}

        {step === 2 && (
          <FormSection title="Clinical History">
            <TextAreaField label="Reason for referral" name="reasonForReferral" required value={data.reasonForReferral} onChange={(e) => update("reasonForReferral", e.target.value)} />
            <FormField label="Date injury occurred / symptoms appeared" name="dateSymptomsAppeared" type="date" value={data.dateSymptomsAppeared} onChange={(e) => update("dateSymptomsAppeared", e.target.value)} />
            <FormField label="Date presented to vet" name="datePresentedToVet" type="date" value={data.datePresentedToVet} onChange={(e) => update("datePresentedToVet", e.target.value)} />
            <TextAreaField label="Previous conditions" name="previousConditions" value={data.previousConditions} onChange={(e) => update("previousConditions", e.target.value)} />
            <TextAreaField label="Diagnostics performed" name="diagnosticsPerformed" value={data.diagnosticsPerformed} onChange={(e) => update("diagnosticsPerformed", e.target.value)} />
            <TextAreaField label="Diagnostic findings" name="diagnosticFindings" value={data.diagnosticFindings} onChange={(e) => update("diagnosticFindings", e.target.value)} />
            <RadioGroup legend="Surgery performed?" name="surgeryPerformed" required options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} value={data.surgeryPerformed} onChange={(v) => update("surgeryPerformed", v)} />
            {data.surgeryPerformed === "yes" && (
              <>
                <FormField label="Surgery type" name="surgeryType" value={data.surgeryType} onChange={(e) => update("surgeryType", e.target.value)} />
                <FormField label="Date performed" name="surgeryDate" type="date" value={data.surgeryDate} onChange={(e) => update("surgeryDate", e.target.value)} />
              </>
            )}
            <TextAreaField label="Medication and dosage" name="medicationDosage" value={data.medicationDosage} onChange={(e) => update("medicationDosage", e.target.value)} />
            <FormField label="Follow-up appointments" name="followUpAppointments" value={data.followUpAppointments} onChange={(e) => update("followUpAppointments", e.target.value)} />
            <TextAreaField label="Special requirements for physiotherapy" name="specialRequirements" value={data.specialRequirements} onChange={(e) => update("specialRequirements", e.target.value)} />
            <TextAreaField label="Additional notes" name="additionalNotes" value={data.additionalNotes} onChange={(e) => update("additionalNotes", e.target.value)} />
          </FormSection>
        )}

        {step === 3 && (
          <FormSection title="Declaration & Reports">
            <div className="rounded-[12px] border border-[#d7e6ea] bg-[#f7fbfc] p-4 text-[15px] leading-relaxed text-[#55565d]">
              This animal is a patient under my care and has received an
              appropriate examination and health check prior to referral. In
              my opinion, this animal is suitable to receive physiotherapy
              treatment and/or remedial exercise therapy, and I authorise
              Mannin Veterinary Physiotherapy to provide physiotherapy and/or
              remedial exercise as clinically appropriate.
            </div>
            <label className="flex items-start gap-3 rounded-[12px] border border-[#d7e6ea] p-4">
              <input
                type="checkbox"
                checked={data.declarationAccepted}
                onChange={(e) => update("declarationAccepted", e.target.checked)}
                required
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#37a1b2]"
              />
              <span className="text-[15px] font-medium text-[#55565d]">
                I confirm the above declaration. *
              </span>
            </label>
            <FormField label="Veterinary name" name="vetName" required value={data.vetName} onChange={(e) => update("vetName", e.target.value)} />
            <FormField label="Date" name="declarationDate" type="date" required value={data.declarationDate} onChange={(e) => update("declarationDate", e.target.value)} />
            <RadioGroup legend="Would you like to receive physiotherapy reports?" name="wantsReports" required options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} value={data.wantsReports} onChange={(v) => update("wantsReports", v)} />
            {data.wantsReports === "yes" && (
              <FormField label="Report email address" name="reportEmail" type="email" value={data.reportEmail} onChange={(e) => update("reportEmail", e.target.value)} />
            )}
          </FormSection>
        )}

        {step === 4 && (
          <FormSection title="Attachments & Submit" description="Optionally attach case history, diagnostic reports or other relevant documents.">
            <FileUpload
              label="Supporting documents (optional)"
              description="Accepted file types: PDF, JPG, PNG, DOC, DOCX"
              files={files}
              onChange={setFiles}
            />
            <div className="flex items-start gap-3 rounded-[12px] bg-[#f0f9fc] p-4 text-sm leading-relaxed text-[#55565d]">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#37a1b2]" aria-hidden="true" />
              <p>
                All information and documents submitted are treated as
                confidential clinical information and used only to assess
                and provide physiotherapy treatment for this patient.
              </p>
            </div>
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
