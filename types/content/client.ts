/**
 * Source: cmsfiles/Clients.xlsx — sheet "Clients" (one row per client).
 *
 * Excel column      -> Application field
 * ------------------   --------------------
 * id                -> id
 * name              -> name
 * logo_url          -> logoUrl
 * website_url       -> websiteUrl
 * industry          -> industry
 * display_order     -> displayOrder
 * is_featured       -> isFeatured
 * is_active         -> isActive
 */
export interface Client {
  id: number;
  name: string;
  logoUrl: string;
  /** A client logo may be listed without a linked website. */
  websiteUrl: string | null;
  industry: string;
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
}
