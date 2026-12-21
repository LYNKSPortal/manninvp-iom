import { z } from "zod";

/**
 * Shared server-side validation schemas for the site's registration and
 * referral forms. Keeping these centralised avoids validation drift
 * between the client-side UI and the API routes.
 */

const requiredString = z.string().trim().min(1, "This field is required.");
const optionalString = z.string().trim().optional().or(z.literal(""));

export const canineRegistrationSchema = z.object({
  ownerName: requiredString,
  ownerAddress: requiredString,
  ownerPostcode: requiredString,
  ownerPhone: requiredString,
  ownerEmail: z.string().trim().email("Enter a valid email address."),

  dogName: requiredString,
  dogBreed: requiredString,
  dogSex: z.enum(["male", "female"]),
  dogAge: requiredString,
  dogNeutered: z.enum(["yes", "no"]),

  dogInsured: z.enum(["yes", "no"]),
  insuranceCompany: optionalString,

  vetPractice: requiredString,
  vetSurgeon: optionalString,
  ailmentDescription: requiredString,
  fleaTickTreatment: requiredString,

  medicalConditions: z.array(z.string()).default([]),
  behaviouralNeeds: optionalString,

  mediaConsent: z.enum(["consent", "no-consent"]),
  termsAccepted: z.literal(true, "You must accept the terms to continue."),
});

export type CanineRegistrationInput = z.infer<typeof canineRegistrationSchema>;

export const equineRegistrationSchema = z.object({
  ownerName: requiredString,
  ownerAddress: requiredString,
  ownerPostcode: requiredString,
  ownerPhone: requiredString,
  ownerEmail: z.string().trim().email("Enter a valid email address."),

  horseName: requiredString,
  horseBreed: requiredString,
  horseSex: z.enum(["mare", "gelding", "stallion", "colt", "filly"]),
  horseAge: requiredString,

  yard: requiredString,

  mediaConsent: z.enum(["consent", "no-consent"]),
  termsAccepted: z.literal(true, "You must accept the terms to continue."),
});

export type EquineRegistrationInput = z.infer<typeof equineRegistrationSchema>;

export const veterinaryReferralSchema = z.object({
  ownerName: requiredString,
  ownerAddress: requiredString,
  ownerPostcode: requiredString,
  ownerEmail: z.string().trim().email("Enter a valid email address."),
  ownerPhone: requiredString,

  animalName: requiredString,
  species: requiredString,
  breed: requiredString,
  animalAge: requiredString,
  animalSex: requiredString,
  neutered: z.enum(["yes", "no"]),
  insured: z.enum(["yes", "no"]),

  fleaWormTreatment: optionalString,
  vaccinationStatus: optionalString,
  medicalConditions: z.array(z.string()).default([]),
  behaviouralRequirements: optionalString,

  practiceName: requiredString,
  vetSurgeon: requiredString,
  practiceAddress: requiredString,
  practicePhone: requiredString,
  practiceEmail: z.string().trim().email("Enter a valid email address."),

  patientWeight: optionalString,
  reasonForReferral: requiredString,
  dateSymptomsAppeared: optionalString,
  datePresentedToVet: optionalString,
  previousConditions: optionalString,
  diagnosticsPerformed: optionalString,
  diagnosticFindings: optionalString,
  surgeryPerformed: z.enum(["yes", "no"]),
  surgeryType: optionalString,
  surgeryDate: optionalString,
  medicationDosage: optionalString,
  followUpAppointments: optionalString,
  specialRequirements: optionalString,
  additionalNotes: optionalString,

  declarationAccepted: z.literal(true, "The referral declaration must be confirmed."),
  vetName: requiredString,
  declarationDate: requiredString,

  wantsReports: z.enum(["yes", "no"]),
  reportEmail: optionalString,
});

export type VeterinaryReferralInput = z.infer<typeof veterinaryReferralSchema>;
