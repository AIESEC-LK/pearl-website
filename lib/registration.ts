/** Form options, types and validation. Safe to import in the browser and on the server. */

export const roles = [
  "Member Committee President",
  "Member Committee Vice President",
  "Local Committee President",
  "Local Committee Vice President",
  "Team leader or member",
  "Facilitator or faculty",
  "Alumni or partner",
  "Other",
] as const;

export const dietaryOptions = ["No restrictions", "Vegetarian", "Vegan", "Halal", "Other"] as const;

export const textFields = [
  "fullName",
  "email",
  "phone",
  "country",
  "entity",
  "role",
  "dietary",
  "dietaryNotes",
  "accessNotes",
  "emergencyName",
  "emergencyPhone",
] as const;

export type TextField = (typeof textFields)[number];
export type FieldName = TextField | "needsInvitation" | "consent";

export type RegistrationValues = Record<TextField, string> & {
  needsInvitation: boolean;
  consent: boolean;
};

export type RegistrationState = {
  errors: Partial<Record<FieldName, string>>;
  /** A problem that does not belong to one field */
  message: string | null;
};

export const initialState: RegistrationState = { errors: {}, message: null };

export const maxLength: Record<TextField, number> = {
  fullName: 100,
  email: 254,
  phone: 20,
  country: 60,
  entity: 100,
  role: 60,
  dietary: 30,
  dietaryNotes: 300,
  accessNotes: 500,
  emergencyName: 100,
  emergencyPhone: 20,
};

const required: Partial<Record<TextField, string>> = {
  fullName: "Enter your full name",
  email: "Enter your email address",
  phone: "Enter your phone number",
  country: "Enter your country or territory",
  entity: "Enter your AIESEC entity",
  role: "Choose your role",
  dietary: "Choose a dietary preference",
  emergencyName: "Enter an emergency contact name",
  emergencyPhone: "Enter an emergency contact number",
};

const isPhone = (v: string) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 7;

export function parseRegistration(form: FormData) {
  const values = {
    needsInvitation: form.get("needsInvitation") === "on",
    consent: form.get("consent") === "on",
  } as RegistrationValues;

  for (const field of textFields) {
    const raw = form.get(field);
    values[field] = typeof raw === "string" ? raw.trim() : "";
  }
  values.email = values.email.toLowerCase();

  const errors: RegistrationState["errors"] = {};
  for (const field of textFields) {
    if (!values[field] && required[field]) errors[field] = required[field];
    else if (values[field].length > maxLength[field]) errors[field] = `Use ${maxLength[field]} characters or fewer`;
  }

  if (values.email && !errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = "Enter an email address like name@example.com";
  }
  for (const field of ["phone", "emergencyPhone"] as const) {
    if (values[field] && !errors[field] && !isPhone(values[field])) {
      errors[field] = "Enter a phone number with country code, like +94 77 123 4567";
    }
  }
  if (values.role && !(roles as readonly string[]).includes(values.role)) errors.role = "Choose your role";
  if (values.dietary && !(dietaryOptions as readonly string[]).includes(values.dietary)) {
    errors.dietary = "Choose a dietary preference";
  }
  if (!values.consent) errors.consent = "Agree to the use of your details to register";

  return { values, errors };
}

export function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency }).format(amountCents / 100);
}
