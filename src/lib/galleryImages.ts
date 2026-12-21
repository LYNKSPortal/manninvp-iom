export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
};

const BASE_URL =
  "https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/02";

/**
 * Gallery source filenames, de-duplicated: the original asset set
 * contains "gi-010.jpg" listed twice — it is only included once here.
 * Numbers 023 and 025 are not present in the supplied asset set.
 */
const GALLERY_FILENAMES = [
  "gi-001.jpg",
  "gi-002.jpg",
  "gi-003.jpg",
  "gi-004.jpg",
  "gi-005.jpg",
  "gi-006.jpg",
  "gi-007.jpg",
  "gi-008.jpg",
  "gi-009.jpg",
  "gi-010.jpg",
  "gi-011.jpg",
  "gi-012.jpg",
  "gi-013.jpg",
  "gi-014.jpg",
  "gi-015.jpg",
  "gi-016.jpg",
  "gi-017.jpg",
  "gi-018.jpg",
  "gi-019.jpg",
  "gi-020.jpg",
  "gi-021.jpg",
  "gi-022.jpg",
  "gi-024.jpg",
  "gi-026.jpg",
  "gi-027.jpg",
  "gi-028.jpg",
  "gi-029.jpg",
  "gi-030.jpg",
  "gi-031.jpg",
];

export const galleryImages: GalleryImage[] = GALLERY_FILENAMES.map(
  (filename) => ({
    id: filename.replace(".jpg", ""),
    src: `${BASE_URL}/${filename}`,
    alt: "Mannin Veterinary Physiotherapy — treatment session photograph",
  })
);
