/**
 * Source: cmsfiles/Team.xlsx — sheet "Team" (one row per team member).
 *
 * Excel column       -> Application field
 * -------------------   --------------------
 * id                 -> id
 * name               -> name
 * designation        -> designation
 * department         -> department
 * bio                -> bio
 * photo_url          -> photoUrl
 * linkedin_url       -> linkedinUrl
 * email              -> email
 * display_order      -> displayOrder
 * is_featured        -> isFeatured
 * is_active          -> isActive
 */
export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  /** Not every team member is assigned to a department. */
  department: string | null;
  bio: string;
  photoUrl: string;
  linkedinUrl: string | null;
  email: string;
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
}
