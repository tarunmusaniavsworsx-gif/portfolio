/**
 * Source: cmsfiles/Testimonials.xlsx — sheet "Testimonials" (one row per
 * testimonial).
 *
 * Excel column        -> Application field
 * --------------------   --------------------
 * id                  -> id
 * client_name         -> clientName
 * designation         -> designation
 * company             -> company
 * testimonial         -> testimonial
 * photo_url           -> photoUrl
 * rating              -> rating
 * display_order       -> displayOrder
 * is_featured         -> isFeatured
 * is_active           -> isActive
 */
export interface Testimonial {
  id: number;
  clientName: string;
  designation: string;
  company: string;
  testimonial: string;
  photoUrl: string;
  /** Whole-number rating, e.g. 1–5. */
  rating: number;
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
}
