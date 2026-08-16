/**
 * Source: cmsfiles/Contact.xlsx — sheet "Contact" (one row per office).
 *
 * Excel column         -> Application field
 * ---------------------   --------------------
 * id                   -> id
 * office_name          -> officeName
 * contact_person       -> contactPerson
 * email                -> email
 * phone                -> phone
 * alternate_phone      -> alternatePhone
 * address              -> address
 * city                 -> city
 * state                -> state
 * country              -> country
 * postal_code          -> postalCode
 * latitude             -> latitude
 * longitude            -> longitude
 * map_url              -> mapUrl
 * office_hours         -> officeHours
 * is_primary           -> isPrimary
 * is_active            -> isActive
 */
export interface ContactOffice {
  id: number;
  officeName: string;
  contactPerson: string;
  email: string;
  phone: string;
  alternatePhone: string | null;
  address: string;
  city: string;
  /** Not every country/office address has a meaningful state/province. */
  state: string | null;
  country: string;
  /**
   * Modeled as a string even though this sheet's postal codes are numeric
   * (Indian PIN codes) — postal codes elsewhere legitimately contain
   * letters, and leading zeros would otherwise be lost.
   */
  postalCode: string;
  latitude: number;
  longitude: number;
  mapUrl: string | null;
  officeHours: string;
  isPrimary: boolean;
  isActive: boolean;
}