/**
 * Central site configuration for Mannin Veterinary Physiotherapy.
 *
 * IMPORTANT: Several values below are placeholders pending final
 * confirmation from the business owner. Search this file (and
 * `content-review.md` in the project root) for "TODO" before launch.
 */

export const siteConfig = {
  businessName: "Mannin Veterinary Physiotherapy",
  shortName: "Mannin VP",
  tagline: "Helping animals move better, recover stronger and live more comfortably",
  url: "https://www.manninvp.com",

  phone: "07624 315127",
  phoneIntl: "+44 7624 315127",
  phoneHref: "tel:+447624315127",
  email: "vetphysioiom@gmail.com",
  emailHref: "mailto:vetphysioiom@gmail.com",

  location: {
    name: "Crosby, Isle of Man",
    description:
      "Serving clients across the Isle of Man, with home visits for small animals and yard/stable visits for horses.",
  },

  socialLinks: {
    facebook: "https://www.facebook.com/ManninVeterinaryPhysiotherapy",
  },

  /**
   * TODO (content review): historical source material refers to the
   * practitioner as both "Gemma Giles" and "Gemma Harland", and lists
   * several different qualification strings:
   *   - RVN PgD A.Phys
   *   - RVN Dip A.phys MIAAT IRVAP
   *   - RVN PgD A.Phys MIAAT
   * Defaulting temporarily to "Gemma Harland" / "RVN PgD A.Phys MIAAT".
   * Verify practitioner name, qualifications and professional
   * memberships with the business owner before launch.
   */
  practitioner: {
    name: "Gemma Harland",
    qualifications: "RVN PgD A.Phys MIAAT",
    yearsExperience: 21,
    registrations: [
      "Registered Veterinary Nurse (RVN)",
      "Royal College of Veterinary Surgeons (RCVS) registered",
    ],
    memberships: [
      "Member of the Institute of Animal Physiotherapists (MIAAT)",
    ],
    bio: [
      "Gemma is a qualified Veterinary Physiotherapist with postgraduate physiotherapy qualifications and more than 21 years of experience across the veterinary sector.",
      "Her background spans veterinary emergency hospitals, hydrotherapy clinics, orthopaedic referral centres and equine hospitals, including time spent at Olympic and championship-level stud farms and horse racing yards.",
      "Gemma has worked across the UK, Scotland and the Isle of Man, and now provides canine and equine physiotherapy across the Island, treating small animals at home and horses at their stable or yard.",
    ],
    experienceHighlights: [
      "Veterinary emergency hospitals",
      "Hydrotherapy clinics",
      "Orthopaedic referral centres",
      "Equine hospitals",
      "Olympic and championship stud farms",
      "Horse racing yards",
    ],
    photo: "/images/practitioner/gemma.jpg",
  },

  openingHours: [
    { day: "Monday", hours: "9:00 AM – 5:00 PM" },
    { day: "Tuesday", hours: "Closed" },
    { day: "Wednesday", hours: "9:00 AM – 3:00 PM" },
    { day: "Thursday", hours: "Closed" },
    { day: "Friday", hours: "9:00 AM – 6:00 PM" },
    { day: "Saturday", hours: "10:00 AM – 4:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  manxHolidaysNote: "Manx Holidays: please check social media for updates.",

  /**
   * TODO (content review): source documentation contains conflicting
   * cancellation wording (a fixed £30 fee vs. a 50% charge for less
   * than 48 hours' notice). Do not resolve this silently — confirm the
   * final wording with the business owner before launch.
   */
  caninePricing: {
    initial: { label: "Initial consultation and physiotherapy treatment", price: "£70", note: "Up to 2 hours" },
    followUp: { label: "Follow-up / routine physiotherapy treatment", price: "£60" },
    cancellation: {
      label: "Cancellation",
      note: "TODO — content review required: source material references both a £30 fixed cancellation fee and a 50% charge where less than 48 hours' notice is given. Cancellation policy wording requires final client confirmation before production launch.",
    },
    noShow: { label: "No-show", price: "£60" },
  },

  /**
   * TODO (content review): as above, equine cancellation wording is
   * ambiguous between a fixed £40 fee and a 50% charge under 48 hours.
   */
  equinePricing: {
    initial: { label: "Initial visit and physiotherapy treatment", price: "£80", note: "Up to 2 hours" },
    followUp: { label: "Follow-up / routine treatment", price: "£70" },
    cancellation: {
      label: "Cancellation fee",
      price: "£40",
      note: "TODO — content review required: source material references both a fixed £40 cancellation fee and a 50% charge where less than 48 hours' notice is given. Cancellation policy wording requires final client confirmation before production launch.",
    },
    noShow: { label: "No-show", price: "£60" },
    multiHorseNote: "Discounted pricing may be available when two or more horses are booked for the same date.",
  },

  paymentOptions: ["Cash", "Card", "Contactless", "BACS in advance"],

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Downloads", href: "/downloads" },
    { label: "Contact", href: "/contact" },
  ],

  /**
   * Secondary navigation, shown as a split bar beneath the primary header
   * navigation so canine and equine services are equally prominent and
   * clearly separated, alongside veterinary referral.
   */
  serviceNavigation: [
    { label: "Canine Physiotherapy", shortLabel: "Canine", href: "/canine-physiotherapy", species: "canine" },
    { label: "Equine Physiotherapy", shortLabel: "Equine", href: "/equine-physiotherapy", species: "equine" },
    { label: "Veterinary Referral", shortLabel: "Referral", href: "/veterinary-referral", species: "referral" },
  ] as const,

  footerLinks: {
    services: [
      { label: "Canine Physiotherapy", href: "/canine-physiotherapy" },
      { label: "Equine Physiotherapy", href: "/equine-physiotherapy" },
      { label: "Veterinary Referral", href: "/veterinary-referral" },
    ],
    information: [
      { label: "About", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Downloads", href: "/downloads" },
      { label: "Canine Terms & Pricing", href: "/canine-terms" },
      { label: "Equine Terms & Pricing", href: "/equine-terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
