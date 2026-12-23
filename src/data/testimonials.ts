export interface ClientTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Optional slug matching a project in PORTFOLIO_PROJECTS (links to /portfolio/[slug]) */
  projectSlug?: string;
  /** Display label for the project link (e.g. "Z COM Networks Website") */
  projectTitle?: string;
}

/**
 * Add verified client reviews here.
 * While this array is empty, the "Client Reviews" section stays completely hidden.
 *
 * Example:
 * {
 *   id: "zcom-networks-review",
 *   quote: "Hyvion delivered a fast, clear website on schedule and handled every update smoothly.",
 *   name: "Client Full Name",
 *   role: "Director",
 *   company: "Z COM Networks",
 *   projectSlug: "zcom-networks",
 *   projectTitle: "Z COM Networks",
 * }
 */
export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [];
