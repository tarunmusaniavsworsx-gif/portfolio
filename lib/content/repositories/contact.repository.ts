import type { ContactOffice } from "@/types/content/contact";
import { readSheetRows } from "../excel-reader";
import { asBoolean, asNullableString, asNumber, asString } from "../coerce";

const FILE = "Contact.xlsx";
const SHEET = "Contact";

/** Reads all office rows from cmsfiles/Contact.xlsx :: Contact. */
export function readContactOffices(): ContactOffice[] {
  const rows = readSheetRows(FILE, SHEET);

  return rows.map((row) => ({
    id: asNumber(row.id, "id", FILE, SHEET),
    officeName: asString(row.office_name, "office_name", FILE, SHEET),
    contactPerson: asString(row.contact_person, "contact_person", FILE, SHEET),
    email: asString(row.email, "email", FILE, SHEET),
    phone: asString(row.phone, "phone", FILE, SHEET),
    alternatePhone: asNullableString(row.alternate_phone),
    address: asString(row.address, "address", FILE, SHEET),
    city: asString(row.city, "city", FILE, SHEET),
    state: asNullableString(row.state),
    country: asString(row.country, "country", FILE, SHEET),
    postalCode: asString(row.postal_code, "postal_code", FILE, SHEET),
    latitude: asNumber(row.latitude, "latitude", FILE, SHEET),
    longitude: asNumber(row.longitude, "longitude", FILE, SHEET),
    mapUrl: asNullableString(row.map_url),
    officeHours: asString(row.office_hours, "office_hours", FILE, SHEET),
    isPrimary: asBoolean(row.is_primary, "is_primary", FILE, SHEET),
    isActive: asBoolean(row.is_active, "is_active", FILE, SHEET),
  }));
}
