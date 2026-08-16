/**
 * Source: cmsfiles/About.xlsx — sheet "About" (single row).
 *
 * Excel column   -> Application field
 * ---------------   --------------------
 * id             -> id
 * page_title     -> pageTitle
 * headline       -> headline
 * description    -> description
 * mission        -> mission
 * vision         -> vision
 * image_url      -> imageUrl
 * is_active      -> isActive
 */
export interface About {
  id: number;
  pageTitle: string;
  headline: string;
  description: string;
  mission: string;
  vision: string;
  imageUrl: string;
  isActive: boolean;
}

/**
 * Source: cmsfiles/About.xlsx — sheet "Values" (one row per company value).
 *
 * Excel column    -> Application field
 * ----------------   --------------------
 * id              -> id
 * title           -> title
 * description     -> description
 * icon            -> icon (icon name, e.g. a lucide-react icon key)
 * display_order   -> displayOrder
 * is_active       -> isActive
 */
export interface CompanyValue {
  id: number;
  title: string;
  description: string;
  icon: string;
  displayOrder: number;
  isActive: boolean;
}
