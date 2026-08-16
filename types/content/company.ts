/**
 * Source: cmsfiles/Company.xlsx — sheet "Company" (single row).
 *
 * Excel column      -> Application field
 * ------------------   --------------------
 * id                -> id
 * name              -> name
 * tagline           -> tagline
 * description       -> description
 * logo_url          -> logoUrl
 * favicon_url       -> faviconUrl
 * email             -> email
 * phone             -> phone
 * address           -> address
 * city              -> city
 * country           -> country
 * linkedin_url      -> linkedinUrl
 * facebook_url      -> facebookUrl
 * instagram_url     -> instagramUrl
 * twitter_url       -> twitterUrl
 */
export interface Company {
  id: number;
  name: string;
  tagline: string;
  description: string;
  logoUrl: string;
  faviconUrl: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  /** Social links are optional — a company may not maintain every channel. */
  linkedinUrl: string | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  twitterUrl: string | null;
}
