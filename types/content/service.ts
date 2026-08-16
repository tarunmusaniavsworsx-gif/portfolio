/**
 * Source: cmsfiles/Services.xlsx — sheet "Services" (one row per service).
 *
 * Excel column          -> Application field
 * ----------------------   --------------------
 * id                    -> id
 * slug                  -> slug
 * name                  -> name
 * short_description     -> shortDescription
 * description           -> description
 * icon                  -> icon (icon name, e.g. a lucide-react icon key)
 * image_url             -> imageUrl
 * display_order         -> displayOrder
 * is_featured           -> isFeatured
 * is_active             -> isActive
 */
export interface Service {
  id: number;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  imageUrl: string;
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
}
